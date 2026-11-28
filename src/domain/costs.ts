import { z } from "zod";
import { electricityRates, type ElectricityRegion } from "../data/costPresets";
import type { Calculation } from "./model";
import { oilById, oils } from "../data/oils";

const materialPriceKeys = new Set([
  ...oils.map((oil) => `oil:${oil.id}`),
  "lye",
  "citric",
  "salt",
  "sodiumGluconate",
  "kaolin",
  "oatmeal",
  "glycerol",
  "sorbitol",
  "sodiumCitrate:anhydrous",
  "sodiumCitrate:dihydrate",
  "lactate",
  "fragrance",
]);

const amount = z.number().finite().min(0).max(1e9).nullable();
export const heatingSetupSchema = z.object({
  id: z.string().min(1).max(100),
  name: z.string().min(1).max(100),
  source: z.enum(["electric", "gas", "induction"]),
  arrangement: z.enum(["direct", "water bath", "double boiler"]),
  vessel: z.string().max(200),
  bathLitres: amount.default(null),
  lid: z.enum(["open", "partial", "covered"]),
  conditions: z.string().max(2000),
  basis: z.enum(["metered", "rated"]),
  energy: amount,
  energyUnit: z.enum(["kWh", "therm"]),
  watts: amount,
  minutes: amount,
  duty: z.number().finite().min(0).max(100).nullable(),
  dutyMode: z.enum(["average", "cycle"]).default("average"),
  cycleMinutes: z.number().finite().min(0.1).max(240).nullable().default(null),
  cycleStartsOn: z.boolean().default(true),
});
export type HeatingSetup = z.infer<typeof heatingSetupSchema>;
export const newHeatingSetup = (
  source: HeatingSetup["source"],
  id: string,
): HeatingSetup => ({
  id,
  name:
    source === "electric"
      ? "Steel pot · electric burner"
      : source === "gas"
        ? "Steel pot · gas"
        : "Compatible steel pot · induction",
  source,
  arrangement: "direct",
  vessel: "Steel pot",
  bathLitres: null,
  lid: "open",
  conditions: "",
  basis: source === "gas" ? "metered" : "rated",
  energy: null,
  energyUnit: source === "gas" ? "therm" : "kWh",
  watts: source === "electric" ? 1500 : source === "induction" ? 1800 : null,
  minutes: null,
  duty: null,
  dutyMode: "average",
  cycleMinutes: null,
  cycleStartsOn: true,
});
export const costSettingsSchema = z.object({
  electricityRegion: z
    .custom<ElectricityRegion>(
      (value) =>
        typeof value === "string" && Object.hasOwn(electricityRates, value),
    )
    .default("US"),
  electricityPreset: z
    .enum([
      "custom",
      "commercial",
      "residential",
      "mo-commercial-2026-ytd",
      "mo-residential-2026-ytd",
    ])
    .transform((preset) =>
      preset === "commercial" || preset === "residential" ? preset : "custom",
    )
    .default("custom"),
  currency: z.string().min(1).max(12),
  prices: z
    .record(z.string().max(100), amount)
    .refine(
      (r) =>
        Object.keys(r).filter((key) => !materialPriceKeys.has(key)).length <=
        100,
      "Too many unrecognized price entries",
    ),
  waterRate: amount,
  cleaningLitres: amount,
  bathLitres: amount,
  electricityRate: amount,
  gasRate: amount,
  setups: z
    .array(heatingSetupSchema)
    .max(12)
    .refine(
      (rows) => new Set(rows.map((r) => r.id)).size === rows.length,
      "Duplicate heating setup IDs",
    ),
});
export type CostSettings = z.infer<typeof costSettingsSchema>;
export function changeCostCurrency(settings: CostSettings, label: string) {
  const currency = label.trim();
  if (!currency || currency === settings.currency) return settings;
  const usingPreset =
    settings.currency === "USD" &&
    settings.electricityPreset !== "custom" &&
    settings.electricityRate ===
      electricityRates[settings.electricityRegion][settings.electricityPreset];
  return {
    ...settings,
    currency,
    electricityPreset: "custom" as const,
    electricityRate: usingPreset ? null : settings.electricityRate,
  };
}
export function updateMaterialPrice(
  prices: CostSettings["prices"],
  key: string,
  price: number | null,
) {
  const next = { ...prices };
  if (price === null) delete next[key];
  else next[key] = price;
  return next;
}
export const defaultCostSettings = (): CostSettings => ({
  currency: "USD",
  electricityRegion: "US",
  electricityPreset: "commercial",
  prices: {},
  waterRate: null,
  cleaningLitres: null,
  bathLitres: null,
  electricityRate: electricityRates.US.commercial,
  gasRate: null,
  setups: [newHeatingSetup("electric", "electric")],
});
// EIA rounded energy-equivalence factors: 100,000 Btu/therm; 3,412 Btu/kWh.
export const KWH_PER_THERM = 100000 / 3412;
const validCycle = (duration: number, period: number, onPercent: number) =>
  Number.isFinite(duration) &&
  duration >= 0 &&
  Number.isFinite(period) &&
  period > 0 &&
  Number.isFinite(onPercent) &&
  onPercent >= 0 &&
  onPercent <= 100;
// Rectangular input-power schedule only. This does not estimate heat delivered to a batch.
export function cycleOnMinutes(
  duration: number,
  period: number,
  onPercent: number,
  startsOn: boolean,
) {
  if (!validCycle(duration, period, onPercent))
    throw new RangeError(
      "Enter a finite nonnegative duration, positive cycle length and 0–100% on-fraction.",
    );
  const on = (period * onPercent) / 100;
  const complete = Math.floor(duration / period);
  const remainder = duration - complete * period;
  return (
    complete * on +
    (startsOn
      ? Math.min(remainder, on)
      : Math.max(0, remainder - (period - on)))
  );
}
export function cyclePreview(setup: HeatingSetup) {
  if (
    setup.minutes === null ||
    setup.cycleMinutes === null ||
    setup.duty === null ||
    !validCycle(setup.minutes, setup.cycleMinutes, setup.duty)
  )
    return [];
  const period = setup.cycleMinutes;
  const on = (period * setup.duty) / 100;
  const limit = Math.min(setup.minutes, period * 3);
  const segments: { on: boolean; minutes: number }[] = [];
  let elapsed = 0;
  for (let cycle = 0; cycle < 3 && elapsed < limit - 1e-9; cycle++) {
    for (const [powered, span] of setup.cycleStartsOn
      ? [
          [true, on],
          [false, period - on],
        ]
      : [
          [false, period - on],
          [true, on],
        ]) {
      const minutes = Math.min(Number(span), limit - elapsed);
      if (minutes > 1e-9) segments.push({ on: Boolean(powered), minutes });
      elapsed += Math.max(0, minutes);
    }
  }
  return segments;
}
export function heatingEnergy(setup: HeatingSetup) {
  if (setup.basis === "metered")
    return setup.energy === null
      ? null
      : setup.energy * (setup.energyUnit === "therm" ? KWH_PER_THERM : 1);
  if (setup.watts === null || setup.minutes === null || setup.duty === null)
    return null;
  if (
    setup.dutyMode === "cycle" &&
    (setup.cycleMinutes === null || setup.cycleMinutes <= 0)
  )
    return null;
  const onMinutes =
    setup.dutyMode === "cycle"
      ? cycleOnMinutes(
          setup.minutes,
          setup.cycleMinutes!,
          setup.duty,
          setup.cycleStartsOn,
        )
      : (setup.minutes * setup.duty) / 100;
  return ((setup.watts / 1000) * onMinutes) / 60;
}
export function costInventory(calc: Calculation, settings: CostSettings) {
  const grouped = new Map<string, { name: string; kg: number }>();
  for (const oil of calc.r.oils) {
    const key = "oil:" + oil.id;
    grouped.set(key, {
      name: oilById(oil.id).name,
      kg: (grouped.get(key)?.kg ?? 0) + oil.grams / 1000,
    });
  }
  const materials = [...grouped].map(([key, row]) => ({ key, ...row }));
  materials.push(
    { key: "lye", name: "NaOH reagent (as purchased)", kg: calc.lye / 1000 },
    { key: "citric", name: "Citric acid", kg: calc.r.citric / 1000 },
    { key: "salt", name: "Salt", kg: calc.r.salt / 1000 },
    {
      key: "sodiumGluconate",
      name: "Sodium gluconate · dry",
      kg: calc.r.sodiumGluconate / 1000,
    },
    { key: "kaolin", name: "Kaolin powder", kg: calc.r.kaolin / 1000 },
    {
      key: "oatmeal",
      name: "Colloidal oatmeal powder",
      kg: calc.r.oatmeal / 1000,
    },
    {
      key: "glycerol",
      name: "Glycerol solution (as purchased)",
      kg: calc.r.glycerol / 1000,
    },
    {
      key: "sorbitol",
      name: "Sorbitol / water material (as purchased)",
      kg: calc.r.sorbitol / 1000,
    },
    {
      key: "sodiumCitrate:" + calc.r.citrateForm,
      name: "Trisodium citrate · " + calc.r.citrateForm,
      kg: calc.r.sodiumCitrate / 1000,
    },
    {
      key: "lactate",
      name: "Sodium lactate solution",
      kg: calc.r.lactate / 1000,
    },
    { key: "fragrance", name: "Neutral additive", kg: calc.r.fragrance / 1000 },
  );
  const rows = materials
    .filter((r) => r.kg > 0)
    .map((r) => ({
      ...r,
      price: settings.prices[r.key] ?? null,
      cost:
        settings.prices[r.key] == null ? null : r.kg * settings.prices[r.key]!,
    }));
  const addedLyeWaterLitres = calc.water / 1000; // Budget approximation, 1 kg/L; not a chemical volume prediction.
  const litres =
    settings.cleaningLitres === null || settings.bathLitres === null
      ? null
      : addedLyeWaterLitres + settings.cleaningLitres + settings.bathLitres;
  const waterCost =
    litres === null || settings.waterRate === null
      ? null
      : litres * settings.waterRate;
  const subtotal =
    rows.reduce((s, r) => s + (r.cost ?? 0), 0) + (waterCost ?? 0);
  const missing = rows.filter((r) => r.cost === null).map((r) => r.name);
  if (waterCost === null) missing.push("Water rate / cleaning / bath volumes");
  return { rows, addedLyeWaterLitres, litres, waterCost, subtotal, missing };
}
export function heatingCost(setup: HeatingSetup, settings: CostSettings) {
  const energyKWh = heatingEnergy(setup);
  const rate =
    setup.source === "gas" ? settings.gasRate : settings.electricityRate;
  return {
    energyKWh,
    cost:
      energyKWh === null || rate === null
        ? null
        : (energyKWh * rate) / (setup.source === "gas" ? KWH_PER_THERM : 1),
  };
}

export function setupBudget(
  calc: Calculation,
  settings: CostSettings,
  setup: HeatingSetup,
) {
  const materials = costInventory(calc, {
    ...settings,
    bathLitres: setup.bathLitres ?? settings.bathLitres,
  });
  const heating = heatingCost(setup, settings);
  return {
    ...heating,
    materials,
    total:
      materials.missing.length || heating.cost === null
        ? null
        : materials.subtotal + heating.cost,
  };
}

export function costStudy(
  calculation: Calculation,
  settings: CostSettings,
  recordedAt = new Date().toISOString(),
) {
  return {
    recordedAt,
    recipe: calculation.r,
    settings,
    materials: costInventory(calculation, settings),
    heating: settings.setups.map((setup) => ({
      setup,
      ...setupBudget(calculation, settings, setup),
    })),
    scope:
      "Purchased inputs and heating; excludes labour, packaging, capital, rejects and overhead.",
  };
}
