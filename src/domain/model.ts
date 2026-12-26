import { acids, oilById } from "../data/oils";
import { recipeSchema, measurementSchema } from "./schema";
import type { Recipe, Measurement } from "./schema";
import { csvCell } from "./csv";
export const MODEL_VERSION = "0.8.2";
export const MW = {
  naoh: 39.997,
  koh: 56.1056,
  glycerol: 92.094,
  water: 18.015,
  citric: 192.124,
  citricHydrate: 210.139,
  citrate: 258.07,
};
export const sapToNaOH = (sap: number) => (sap * MW.naoh) / MW.koh / 1000;
const formatters = new Map<number, Intl.NumberFormat>();
export function fmt(n: number, decimals = 1) {
  let formatter = formatters.get(decimals);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: decimals,
      minimumFractionDigits: decimals,
    });
    formatters.set(decimals, formatter);
  }
  return formatter.format(n);
}
export function calculate(raw: Recipe) {
  const r = recipeSchema.parse(raw);
  const totalOil = r.oils.reduce((s, o) => s + o.grams, 0);
  const demandAt = (side: 0 | 1 | "mid") =>
    r.oils.reduce((s, o) => {
      const range = oilById(o.id).sap;
      return (
        s +
        o.grams *
          sapToNaOH(
            o.sap ?? (side === "mid" ? (range[0] + range[1]) / 2 : range[side]),
          )
      );
    }, 0);
  const demand = demandAt("mid"),
    lowDemand = demandAt(0),
    highDemand = demandAt(1);
  if (lowDemand <= 0)
    throw new Error(
      "Oil masses are too small for a calculation. Increase the oil mass.",
    );
  const acidMoles =
    r.citric / (r.acidForm === "anhydrous" ? MW.citric : MW.citricHydrate);
  const acidDemand = acidMoles * 3 * MW.naoh;
  let lye =
    r.lyeMode === "manual"
      ? r.manualLye
      : (demand * (1 - r.discount / 100) + (r.compensate ? acidDemand : 0)) /
        (r.purity / 100);
  let activeLye = (lye * r.purity) / 100;
  // When the calculated, compensated amount rounds down at the acid boundary,
  // round the reagent up by one relative machine epsilon. Manual amounts must
  // never be adjusted: they represent the quantity the user entered.
  if (r.lyeMode === "calculated" && r.compensate && activeLye < acidDemand) {
    lye = (acidDemand / (r.purity / 100)) * (1 + Number.EPSILON);
    activeLye = (lye * r.purity) / 100;
  }
  if (activeLye < acidDemand)
    throw new Error(
      "There is insufficient NaOH to fully neutralize the citric acid. Partial citrate speciation is outside this model. Reduce acid or increase alkali.",
    );
  const available = Math.max(0, activeLye - acidDemand);
  // Concentration is active NaOH mass / (active NaOH + added water), by mass.
  // Inert reagent impurities are retained in the batch but do not count as NaOH.
  const water = (activeLye * (100 - r.concentration)) / r.concentration;
  const neutralWater =
    acidMoles * MW.water * (r.acidForm === "monohydrate" ? 4 : 3);
  const citrateWater =
    r.citrateForm === "dihydrate"
      ? (r.sodiumCitrate * 2 * MW.water) / (MW.citrate + 2 * MW.water)
      : 0;
  const citrate =
    r.citric + acidDemand - neutralWater + r.sodiumCitrate - citrateWater;
  const addedGlycerol = (r.glycerol * r.glycerolConcentration) / 100;
  const glycerolWater = r.glycerol - addedGlycerol;
  const addedSorbitol = (r.sorbitol * r.sorbitolConcentration) / 100;
  const sorbitolWater = r.sorbitol - addedSorbitol;
  const totalWater =
    water +
    neutralWater +
    r.lactate * 0.4 +
    glycerolWater +
    sorbitolWater +
    citrateWater;
  const additives =
    r.salt +
    r.lactate * 0.6 +
    r.fragrance +
    r.sodiumGluconate +
    r.kaolin +
    r.oatmeal;
  const impurities = lye - activeLye;
  const initialMass =
    totalOil +
    lye +
    water +
    r.citric +
    r.salt +
    r.lactate +
    r.fragrance +
    r.glycerol +
    r.sodiumCitrate +
    r.sodiumGluconate +
    r.kaolin +
    r.oatmeal +
    r.sorbitol;
  const limit = Math.min(1, available / demand);
  const range = [lowDemand, highDemand].map((d) => ({
    residualOil: totalOil * (1 - Math.min(1, available / d)),
    freeNaoh: Math.max(0, available - d),
    conversion: Math.min(1, available / d) * 100,
  }));
  const profile = acids.map((name, i) => ({
    name,
    percent:
      r.oils.reduce((s, o) => s + o.grams * oilById(o.id).profile[i], 0) /
      totalOil,
  }));
  return {
    r,
    totalOil,
    demand,
    lowDemand,
    highDemand,
    acidDemand,
    lye,
    activeLye,
    available,
    water,
    totalWater,
    citrate,
    citrateWater,
    addedGlycerol,
    glycerolWater,
    addedSorbitol,
    sorbitolWater,
    additives,
    impurities,
    initialMass,
    limit,
    range,
    profile,
  };
}
export type Calculation = ReturnType<typeof calculate>;
export function temperatureAt(r: Recipe, hours: number) {
  const hold = r.method === "hot" ? r.holdHours : 0;
  return (
    r.ambientK +
    (r.temperatureK - r.ambientK) *
      Math.exp(-Math.max(0, hours - hold) / r.coolingHours)
  );
}
// Adaptive Simpson integration; split exactly at the prescribed hot hold.
// A fixed 0.1 h step under-resolved rapid cooling at high activation energies.
function integrate(f: (x: number) => number, a: number, b: number) {
  if (a === b) return 0;
  const mid = (a + b) / 2,
    fa = f(a),
    fm = f(mid),
    fb = f(b);
  const whole = ((b - a) * (fa + 4 * fm + fb)) / 6;
  const refine = (
    left: number,
    right: number,
    fl: number,
    fc: number,
    fr: number,
    estimate: number,
    tolerance: number,
    depth: number,
  ): number => {
    const center = (left + right) / 2,
      q1 = f((left + center) / 2),
      q3 = f((center + right) / 2);
    const lo = ((center - left) * (fl + 4 * q1 + fc)) / 6,
      hi = ((right - center) * (fc + 4 * q3 + fr)) / 6;
    const delta = lo + hi - estimate;
    if (Math.abs(delta) <= 15 * tolerance) return lo + hi + delta / 15;
    if (depth === 0)
      throw new Error("Temperature integration did not converge.");
    return (
      refine(left, center, fl, q1, fc, lo, tolerance / 2, depth - 1) +
      refine(center, right, fc, q3, fr, hi, tolerance / 2, depth - 1)
    );
  };
  return refine(a, b, fa, fm, fb, whole, 1e-9, 24);
}
function requireNonnegative(value: number, name: string) {
  if (!Number.isFinite(value) || value < 0)
    throw new Error(`${name} must be finite and nonnegative.`);
}
export function exposureAt(r: Recipe, hours: number) {
  requireNonnegative(hours, "Time");
  const rate = (kelvin: number) =>
    (Math.log(20) / r.t95) *
    Math.exp(
      ((-r.activation * 1000) / 8.314462618) * (1 / kelvin - 1 / 313.15),
    );
  const hold = r.method === "hot" ? Math.min(hours, r.holdHours) : 0;
  const cooling = Math.max(0, hours - hold),
    end = Math.min(cooling, 40 * r.coolingHours);
  // After 40 time constants the temperature excess is below floating precision.
  return (
    rate(r.temperatureK) * hold +
    integrate(
      (t) =>
        rate(
          r.ambientK +
            (r.temperatureK - r.ambientK) * Math.exp(-t / r.coolingHours),
        ),
      0,
      end,
    ) +
    rate(r.ambientK) * (cooling - end)
  );
}
export function inventory(
  c: Calculation,
  hours: number,
  speed = 1,
  exposure = exposureAt(c.r, hours),
) {
  requireNonnegative(hours, "Time");
  requireNonnegative(speed, "Scenario speed");
  requireNonnegative(exposure, "Reaction exposure");
  const conversion = c.limit * -Math.expm1(-exposure * speed);
  const oilReacted = c.totalOil * conversion,
    naohReacted = c.demand * conversion;
  const reactionGlycerol = (naohReacted / (3 * MW.naoh)) * MW.glycerol;
  const glycerol = reactionGlycerol + c.addedGlycerol;
  const soap = oilReacted + naohReacted - reactionGlycerol;
  const cureDays = Math.max(0, (hours - c.r.unmoldHours) / 24);
  const floor = (c.totalWater * c.r.waterFloor) / 100;
  const water =
    cureDays === 0
      ? c.totalWater
      : Math.min(
          c.totalWater,
          floor +
            (c.totalWater - floor) *
              Math.exp((-Math.LN2 / c.r.halfLife) * cureDays * speed),
        );
  const evaporated = c.totalWater - water;
  const residualOil = c.totalOil - oilReacted,
    freeNaoh = Math.max(0, c.available - naohReacted);
  const components = [
    { name: "Soap salts", mass: soap, color: "#416b58" },
    { name: "Water", mass: water, color: "#87aab3" },
    { name: "Glycerol", mass: glycerol, color: "#d0b476" },
    { name: "Added sorbitol", mass: c.addedSorbitol, color: "#c19f75" },
    { name: "Residual oil equivalents", mass: residualOil, color: "#ba8567" },
    { name: "Modeled unreacted NaOH", mass: freeNaoh, color: "#b65e50" },
    { name: "Sodium citrate", mass: c.citrate, color: "#a09dbb" },
    { name: "Retained additives", mass: c.additives, color: "#9b9a80" },
    { name: "Reagent impurities", mass: c.impurities, color: "#b8b8ac" },
  ];
  const mass = components.reduce((s, a) => s + a.mass, 0);
  return {
    hours,
    conversion: conversion * 100,
    soap,
    water,
    glycerol,
    reactionGlycerol,
    sorbitol: c.addedSorbitol,
    residualOil,
    freeNaoh,
    evaporated,
    mass,
    components,
    temperatureK: temperatureAt(c.r, hours),
    waterPercent: mass ? (water / mass) * 100 : 0,
  };
}
export type Point = ReturnType<typeof inventory>;
export function timeline(c: Calculation, mode: "making" | "curing") {
  const count = mode === "making" ? 144 : 112,
    end = mode === "making" ? 72 : 56 * 24;
  return Array.from({ length: count + 1 }, (_, i) => {
    const h = (end * i) / count,
      dose = exposureAt(c.r, h);
    return {
      ...inventory(c, h, 1, dose),
      slow: inventory(c, h, 0.5, dose),
      fast: inventory(c, h, 2, dose),
    };
  });
}
export function endpoint(c: Calculation) {
  return inventory(c, 1e6, 1, 1e6);
}
export function fitDrying(recipe: Recipe, measurements: Measurement[]) {
  measurements = measurementSchema.array().max(500).parse(measurements);
  if (measurements.length < 3)
    throw new Error(
      "Add at least three whole-batch measurements to fit drying.",
    );
  const c = calculate(recipe),
    unmoldDay = recipe.unmoldHours / 24;
  // Hours and fractional days can represent the same age one rounding step apart.
  const points = measurements.filter(
    (p) => p.day >= unmoldDay - Number.EPSILON * unmoldDay,
  );
  if (c.totalWater <= 0)
    throw new Error("There is no modeled water to fit a drying rate.");
  if (points.length < 3 || new Set(points.map((p) => p.day)).size < 3)
    throw new Error("Use at least three distinct times at or after unmolding.");
  const floor = (c.totalWater * recipe.waterFloor) / 100,
    dry = c.initialMass - c.totalWater;
  if (dry + floor === dry + c.totalWater)
    throw new Error(
      "Modeled water is too small relative to batch mass to fit a drying rate at numerical precision.",
    );
  // Inventory sums nine retained components. Subtracting water from the
  // independently summed input mass can put the same floor a few ulps higher.
  const roundoff = 16 * Number.EPSILON * c.initialMass;
  if (
    points.some(
      (p) => p.mass < dry + floor - roundoff || p.mass > c.initialMass * 1.001,
    )
  )
    throw new Error(
      "These masses fall outside the model’s whole-batch mass range. Use the whole batch, account for material losses, and check the water floor.",
    );
  const days = points.map((p) => p.day);
  const last = Math.max(...days);
  if (last - Math.min(...days) < 2 - Number.EPSILON * last)
    throw new Error("Measurements must span at least two days.");
  let best = 14,
    score = Infinity;
  for (let i = 0; i <= 1500; i++) {
    const half = 0.5 * Math.pow(200, i / 1500);
    const error = points.reduce(
      (s, p) =>
        s +
        Math.pow(
          dry +
            floor +
            (c.totalWater - floor) *
              Math.exp((-Math.LN2 / half) * Math.max(0, p.day - unmoldDay)) -
            p.mass,
          2,
        ),
      0,
    );
    if (error < score) {
      score = error;
      best = half;
    }
  }
  return {
    halfLife: best,
    rmse: Math.sqrt(score / points.length),
    n: points.length,
    boundary: best < 0.51 || best > 99,
  };
}
export function exportCSV(
  c: Calculation,
  mode: "making" | "curing" = "curing",
  baseline: Calculation | null = null,
) {
  const scenarios = [{ role: "current", calculation: c }];
  if (baseline) scenarios.push({ role: "baseline", calculation: baseline });
  return [
    "model_version,scenario,recipe_name,mode,hour,day,conversion_pct,soap_g,water_g,glycerol_g,sorbitol_g,residual_oil_equivalents_g,modeled_unreacted_NaOH_g,batch_mass_g,evaporated_water_g,scenario_not_validated,sodium_citrate_g,retained_additives_g,reagent_impurities_g,initial_mass_g,temperature_K",
    ...scenarios.flatMap(({ role, calculation }) =>
      timeline(calculation, mode).map((p) =>
        [
          MODEL_VERSION,
          role,
          csvCell(calculation.r.name),
          mode,
          p.hours,
          p.hours / 24,
          p.conversion,
          p.soap,
          p.water,
          p.glycerol,
          p.sorbitol,
          p.residualOil,
          p.freeNaoh,
          p.mass,
          p.evaporated,
          "true",
          calculation.citrate,
          calculation.additives,
          calculation.impurities,
          calculation.initialMass,
          p.temperatureK,
        ].join(","),
      ),
    ),
  ].join("\n");
}
