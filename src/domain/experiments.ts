import type { TemperatureEntry } from "./preferences";
import { formatTemperature, temperatureUnits } from "./preferences";
import { z } from "zod";
import { calculate, MODEL_VERSION } from "./model";
import { oils } from "../data/oils";
import { recipeSchema, experimentSchema } from "./schema";
import type { Recipe, Experiment } from "./schema";
import { factorEvidence } from "../data/evidence";
import { research } from "../data/research";
import { csvCell } from "./csv";
export const factors = {
  discount: {
    label: "Lye discount",
    unit: "%",
    min: 0,
    max: 30,
    levels: [3, 5, 7],
  },
  concentration: {
    label: "Lye concentration",
    unit: "%",
    min: 15,
    max: 50,
    levels: [28, 33, 38],
  },
  temperature: {
    label: "Process temperature",
    unit: "K",
    min: 288.15,
    max: 368.15,
    levels: [303.15, 313.15, 323.15],
  },
  replacement: {
    label: "Oil substitution",
    unit: "% of total oils",
    min: 0,
    max: 100,
    levels: [0, 5, 10],
  },
  salt: {
    label: "Salt (NaCl) dose",
    unit: "% of total oils",
    min: 0,
    max: 5,
    levels: [0, 0.5, 1],
  },
  citric: {
    label: "Citric acid → citrate",
    unit: "% of total oils",
    min: 0,
    max: 3,
    levels: [0, 0.5, 1],
  },
  sodiumCitrate: {
    label: "Pre-made trisodium citrate dose",
    unit: "% of total oils",
    min: 0,
    max: 3,
    levels: [0, 0.5, 1],
  },
  sodiumGluconate: {
    label: "Dry sodium gluconate dose",
    unit: "% of total oils",
    min: 0,
    max: 3,
    levels: [0, 0.25, 0.5],
  },
  sorbitol: {
    label: "Sorbitol material dose",
    unit: "% of total oils",
    min: 0,
    max: 5,
    levels: [0, 0.5, 1],
  },
} as const;
export type Factor = keyof typeof factors;
export function isDoseFactor(
  factor: Factor,
): factor is
  | "salt"
  | "citric"
  | "sodiumCitrate"
  | "sodiumGluconate"
  | "sorbitol" {
  return [
    "salt",
    "citric",
    "sodiumCitrate",
    "sodiumGluconate",
    "sorbitol",
  ].includes(factor);
}
export type Design = {
  factor: Factor;
  levels: number[];
  temperatureEntries?: (TemperatureEntry | undefined)[];
  oilMass: number;
  blocks: number;
  seed: number;
  donor: string;
  recipient: string;
};

// Session JSON represents a cleared numeric input as null. A cleared
// temperature has no original entry to preserve, but remains blank in levels.
const draftNumber = z
  .number()
  .nullable()
  .transform((value) => value ?? NaN);
const draftTemperatureEntry = z
  .object({ value: z.number().nullable(), unit: z.enum(temperatureUnits) })
  .nullish()
  .transform((entry) =>
    !entry || entry.value === null
      ? undefined
      : { value: entry.value, unit: entry.unit },
  );
export const plannerDesignDraftSchema = z.object({
  factor: z.enum(Object.keys(factors) as Factor[]),
  levels: z.array(draftNumber).min(2).max(5),
  temperatureEntries: z.array(draftTemperatureEntry).max(5).optional(),
  oilMass: draftNumber,
  blocks: draftNumber,
  seed: draftNumber,
  donor: z.enum(oils.map((oil) => oil.id)),
  recipient: z.enum(oils.map((oil) => oil.id)),
});

export type PlannedRun = {
  order: number;
  block: number;
  level: number;
  recipe: Recipe;
};
export function makePlan(source: Recipe, d: Design): PlannedRun[] {
  const base = recipeSchema.parse(source);
  if (base.lyeMode !== "calculated")
    throw new Error(
      "Select calculated alkali in the workbench before planning. Each variant needs its own alkali calculation.",
    );
  if (!Object.hasOwn(factors, d.factor))
    throw new Error("Choose a supported factor.");
  if (d.factor === "citric" && !base.compensate)
    throw new Error(
      "Enable citric-acid alkali compensation in the workbench, then refresh the planning snapshot. This design keeps the oil lye discount fixed.",
    );
  const spec = factors[d.factor];
  if (
    d.levels.length < 2 ||
    d.levels.length > 5 ||
    new Set(d.levels).size !== d.levels.length ||
    d.levels.some((x) => !Number.isFinite(x) || x < spec.min || x > spec.max)
  )
    throw new Error(
      `Enter 2–5 distinct levels within ${spec.min}–${spec.max} ${spec.unit}.`,
    );
  if (!Number.isFinite(d.oilMass) || d.oilMass < 100 || d.oilMass > 10000)
    throw new Error("Use 100–10,000 g of oils per independent batch.");
  if (!Number.isInteger(d.blocks) || d.blocks < 1 || d.blocks > 6)
    throw new Error("Use 1–6 blocks of independent batches.");
  if (!Number.isInteger(d.seed) || d.seed < 0 || d.seed > 4294967295)
    throw new Error("Seed must be an integer from 0 to 4,294,967,295.");
  if (
    d.factor === "replacement" &&
    (d.donor === d.recipient ||
      !base.oils.some((o) => o.id === d.donor && o.grams > 0) ||
      !oils.some((o) => o.id === d.recipient))
  )
    throw new Error(
      "Choose an oil in the recipe to replace and a different receiving oil.",
    );
  const ratio = d.oilMass / base.oils.reduce((s, o) => s + o.grams, 0);
  const scaled: Recipe = {
    ...base,
    oils: base.oils.map((o) => ({ ...o, grams: o.grams * ratio })),
    citric: base.citric * ratio,
    salt: base.salt * ratio,
    lactate: base.lactate * ratio,
    glycerol: base.glycerol * ratio,
    sorbitol: base.sorbitol * ratio,
    sodiumCitrate: base.sodiumCitrate * ratio,
    sodiumGluconate: base.sodiumGluconate * ratio,
    kaolin: base.kaolin * ratio,
    oatmeal: base.oatmeal * ratio,
    fragrance: base.fragrance * ratio,
  };
  const variants = d.levels.map((level, index) => {
    const r = structuredClone(scaled);
    if (d.factor === "replacement") {
      const available = r.oils
        .filter((o) => o.id === d.donor)
        .reduce((s, o) => s + o.grams, 0);
      const transfer = (d.oilMass * level) / 100;
      if (transfer > available + 1e-8)
        throw new Error(
          `The source oil contains only ${((100 * available) / d.oilMass).toFixed(2)}% of the blend. Reduce substitution levels.`,
        );
      r.oils = r.oils
        .map((o) =>
          o.id === d.donor
            ? { ...o, grams: Math.max(0, o.grams * (1 - transfer / available)) }
            : o,
        )
        .filter((o) => o.grams > 0);
      if (transfer > 0) {
        const recipient = r.oils.find(
          (o) => o.id === d.recipient && o.sap === null,
        );
        if (recipient) recipient.grams += transfer;
        else r.oils.push({ id: d.recipient, grams: transfer, sap: null });
      }
    } else if (isDoseFactor(d.factor)) {
      // Dose is based on total oils, not batch mass or solution concentration.
      r[d.factor] = (d.oilMass * level) / 100;
    } else if (d.factor === "temperature") {
      r.temperatureK = level;
      r.temperatureEntry = d.temperatureEntries?.[index] ?? {
        value: level,
        unit: "K",
      };
    } else r[d.factor] = level;
    calculate(r); // Reject invalid scaled recipes and unsupported chemistry before saving any run.
    return { level, recipe: r };
  });
  // Mulberry32, fixed seed, Fisher–Yates within each block. Not statistical inference.
  let seed = d.seed >>> 0;
  const random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const runs: PlannedRun[] = [];
  for (let block = 1; block <= d.blocks; block++) {
    const ordered = [...variants];
    for (let i = ordered.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
    }
    for (const variant of ordered)
      runs.push({
        order: runs.length + 1,
        block,
        level: variant.level,
        recipe: structuredClone(variant.recipe),
      });
  }
  return runs;
}

function planEvidence(factor: Factor) {
  const guidance = factorEvidence[factor];
  const sources = guidance.sources.map((id) =>
    research.find((s) => s.id === id)!,
  );
  return {
    ...guidance,
    links: sources.map((s) => s.url).join(" "),
    scope: sources
      .map((s) => `${s.id} (${s.status}, checked ${s.reviewed})`)
      .join(" · "),
  };
}

export function planExperiments(
  runs: PlannedRun[],
  d: Design,
  studyName: string,
  notes: string,
  projectId: string | null = null,
): Experiment[] {
  const studyId = crypto.randomUUID(),
    created = new Date().toISOString();
  const evidence = planEvidence(d.factor);
  const levelLabel = (run: PlannedRun) =>
    d.factor === "temperature"
      ? formatTemperature(
          run.level,
          [run.recipe.temperatureEntry?.unit ?? "C"],
          run.recipe.temperatureEntry,
        )
      : `${run.level}${factors[d.factor].unit}`;
  const runName = (run: PlannedRun) => {
    const suffix = ` · B${run.block} · ${levelLabel(run)}`;
    return `${(studyName.trim() || "Trial").slice(0, 100 - suffix.length).trimEnd()}${suffix}`;
  };
  return runs.map((run) =>
    experimentSchema.parse({
      id: crypto.randomUUID(),
      projectId,
      created,
      modelVersion: MODEL_VERSION,
      recipe: {
        ...run.recipe,
        name: runName(run),
      },
      design: {
        studyId,
        order: run.order,
        block: run.block,
        factor: factors[d.factor].label,
        level: run.level,
        unit: factors[d.factor].unit,
        seed: d.seed,
      },
      notes: [
        `Created as a planned batch. Run ${run.order}; block ${run.block}; seed ${d.seed}.`,
        d.factor === "replacement"
          ? `Substitution: ${d.donor} → ${d.recipient}; ${run.level}% of total oil mass.`
          : `${factors[d.factor].label}: ${levelLabel(run)}.`,
        "Record actual masses, oil/alkali lots, mixing, temperature history, humidity, airflow, geometry, and unmolding time. Keep wash-test water hardness and method constant. Different bars from this batch are subsamples, not independent batches.",
        `${evidence.rationale}\nEvidence-informed controls: ${evidence.controls}\nSuggested observations: ${evidence.measurements}\nModel use: ${evidence.scope}\nSources: ${evidence.links}`,
        notes,
      ].join("\n\n"),
      measurements: [],
      quality: [],
    }),
  );
}
export function planCSV(
  runs: PlannedRun[],
  d: Design,
  studyName = "",
  notes = "",
) {
  const evidence = planEvidence(d.factor);
  return [
    [
      "model_version",
      "run",
      "block",
      "factor",
      "level",
      "unit",
      "seed",
      "oil_g",
      "NaOH_reagent_g",
      "added_water_g",
      "recipe_json",
      "study",
      "controls_and_hypothesis",
      "donor_oil",
      "recipient_oil",
      "suggested_controls",
      "suggested_observations",
      "research_sources",
      "study_rationale",
      "source_model_use",
      "active_NaOH_g",
      "acid_NaOH_demand_g",
      "NaOH_available_for_oils_g",
      "total_water_g",
    ],
    ...runs.map((run) => {
      const c = calculate(run.recipe);
      return [
        MODEL_VERSION,
        run.order,
        run.block,
        factors[d.factor].label,
        run.level,
        factors[d.factor].unit,
        d.seed,
        c.totalOil,
        c.lye,
        c.water,
        JSON.stringify(run.recipe),
        studyName,
        notes,
        d.factor === "replacement" ? d.donor : "",
        d.factor === "replacement" ? d.recipient : "",
        evidence.controls,
        evidence.measurements,
        evidence.links,
        evidence.rationale,
        evidence.scope,
        c.activeLye,
        c.acidDemand,
        c.available,
        c.totalWater,
      ];
    }),
  ]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
}
