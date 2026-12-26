import { describe, expect, it } from "vitest";
import {
  calculate,
  endpoint,
  inventory,
  sapToNaOH,
  exposureAt,
  fitDrying,
  temperatureAt,
  timeline,
  exportCSV,
  MW,
} from "../domain/model";
import { defaultRecipe, freshWorkspace, recipeSchema } from "../domain/schema";
import { parseBackup } from "../domain/storage";
import { oils, acids } from "../data/oils";
import type { Recipe } from "../domain/schema";
const recipe = (p: Partial<Recipe> = {}): Recipe => ({
  ...structuredClone(defaultRecipe),
  ...p,
});
describe("chemical bookkeeping", () => {
  it("converts KOH SAP to NaOH rather than confusing the two", () =>
    expect(sapToNaOH(190)).toBeCloseTo(0.13545, 4));
  it("matches one mole of triolein under a complete triglyceride reaction", () => {
    const c = calculate(
      recipe({
        oils: [
          {
            id: "olive",
            grams: 885.453,
            sap: ((3 * 56.1056) / 885.453) * 1000,
          },
        ],
        purity: 100,
        discount: 0,
      }),
    );
    const p = endpoint(c);
    expect(c.lye).toBeCloseTo(119.991, 6);
    expect(p.glycerol).toBeCloseTo(92.094, 6);
    expect(p.soap).toBeCloseTo(913.35, 6);
    expect(p.residualOil).toBeCloseTo(0, 6);
  });
  it("corrects weighed reagent for purity", () => {
    const pure = calculate(recipe({ purity: 100 })),
      dilute = calculate(recipe({ purity: 80 }));
    expect(dilute.lye / pure.lye).toBeCloseTo(1.25);
    expect(dilute.activeLye).toBeCloseTo(pure.activeLye);
    expect(dilute.impurities).toBeCloseTo(dilute.lye * 0.2);
  });
  it("sets solution concentration from active NaOH and added water", () => {
    const pure = calculate(recipe({ purity: 100, concentration: 33 }));
    const impure = calculate(recipe({ purity: 90, concentration: 33 }));
    expect(impure.activeLye).toBeCloseTo(pure.activeLye);
    expect(impure.water).toBeCloseTo(pure.water);
    expect(impure.activeLye / (impure.activeLye + impure.water)).toBeCloseTo(
      0.33,
    );
    const manual = calculate(
      recipe({
        lyeMode: "manual",
        manualLye: 100,
        purity: 80,
        concentration: 33,
      }),
    );
    expect(manual.water).toBeCloseTo((80 * 67) / 33);
  });
  it("limits reaction by alkali and leaves oil equivalents", () => {
    const p = endpoint(calculate(recipe({ discount: 8 })));
    expect(p.residualOil).toBeCloseTo(80);
    expect(p.freeNaoh).toBeCloseTo(0);
    expect(p.conversion).toBeCloseTo(92);
  });
  it("reports stoichiometric excess NaOH at the modeled reaction limit", () => {
    const c = calculate(recipe({ discount: -10 })),
      p = endpoint(c);
    expect(p.residualOil).toBeCloseTo(0);
    expect(p.freeNaoh).toBeCloseTo(c.demand * 0.1);
    expect(Math.max(...c.range.map((item) => item.freeNaoh))).toBeCloseTo(
      Math.max(0, c.available - c.lowDemand),
    );
  });
  it("uses manual alkali even when a different target discount is shown", () => {
    const c = calculate(
      recipe({ lyeMode: "manual", manualLye: 10, purity: 100, discount: 0 }),
    );
    expect(c.lye).toBe(10);
    expect(endpoint(c).freeNaoh).toBeCloseTo(0);
    expect(endpoint(c).glycerol).toBeCloseTo((10 * 92.094) / 119.991);
  });
  it("allows a zero-alkali scenario with zero reaction", () => {
    const c = calculate(recipe({ lyeMode: "manual", manualLye: 0 }));
    expect(endpoint(c).conversion).toBe(0);
    expect(endpoint(c).soap).toBe(0);
    expect(endpoint(c).residualOil).toBe(1000);
  });
  it("neutralizes anhydrous citric acid using three equivalents, preserving oil discount", () => {
    const c = calculate(recipe({ citric: 192.124 }));
    expect(c.acidDemand).toBeCloseTo(119.991);
    expect(c.citrate).toBeCloseTo(258.07);
    expect(endpoint(c).residualOil).toBeCloseTo(50);
  });
  it("accounts for monohydrate crystal water", () => {
    const a = calculate(recipe({ citric: 192.124 })),
      b = calculate(recipe({ citric: 210.139, acidForm: "monohydrate" }));
    expect(a.acidDemand).toBeCloseTo(b.acidDemand);
    expect(a.citrate).toBeCloseTo(b.citrate);
    expect(b.totalWater - a.totalWater).toBeCloseTo(18.015);
  });
  it("uncompensated acid increases residual oil", () => {
    const a = endpoint(calculate(recipe({ citric: 10, compensate: false })));
    expect(a.residualOil).toBeGreaterThan(50);
  });
  it("rejects unsupported partial acid neutralization", () => {
    expect(() =>
      calculate(recipe({ citric: 100, lyeMode: "manual", manualLye: 1 })),
    ).toThrow("insufficient");
  });
  it("rejects even small absolute acid shortfalls and conserves mass at the boundary", () => {
    const citric = 1e-9;
    const demand = (citric / MW.citric) * 3 * MW.naoh;
    const base = recipe({ citric, lyeMode: "manual", purity: 100 });
    expect(() => calculate({ ...base, manualLye: 0 })).toThrow("insufficient");
    const c = calculate({ ...base, manualLye: demand });
    expect(c.available).toBe(0);
    expect(inventory(c, 0).mass).toBeCloseTo(c.initialMass, 10);
  });
  it("does not reject compensated reagent due to rounding at the acid boundary", () => {
    const c = calculate(
      recipe({
        oils: [{ id: "olive", grams: 1e-12, sap: 190 }],
        citric: 3593.2548138506595,
        purity: 84.75649079028479,
        compensate: true,
      }),
    );
    expect(c.activeLye).toBeGreaterThanOrEqual(c.acidDemand);
    expect(inventory(c, 0).mass).toBeCloseTo(c.initialMass, 8);
  });
  it("separates sodium lactate carrier water and retained solute", () => {
    const c = calculate(recipe({ lactate: 10 }));
    expect(c.totalWater - c.water).toBeCloseTo(4);
    expect(c.additives).toBeCloseTo(6);
  });
  it("narrows SAP sensitivity when measured overrides are supplied", () => {
    const c = calculate(
      recipe({ oils: [{ id: "olive", grams: 1000, sap: 190 }] }),
    );
    expect(c.lowDemand).toBe(c.highDemand);
  });
  it("holds entered alkali fixed across SAP uncertainty endpoints", () => {
    const c = calculate(recipe({ discount: 0 }));
    expect(c.range[0].freeNaoh).toBeGreaterThan(0);
    expect(c.range[1].residualOil).toBeGreaterThan(0);
  });
  it("conserves mass with nonnegative components over diverse processes", () => {
    for (let i = 0; i < 40; i++) {
      const c = calculate(
        recipe({
          discount: -5 + (i % 30),
          purity: 80 + (i % 20),
          concentration: 20 + (i % 30),
          citric: i / 2,
          salt: i,
          lactate: 2 * i,
          fragrance: i / 3,
          acidForm: i % 2 ? "anhydrous" : "monohydrate",
          method: i % 2 ? "hot" : "cold",
          oils: [
            { id: oils[i % oils.length].id, grams: 100 + i * 31, sap: null },
          ],
        }),
      );
      for (const hours of [0, 0.5, 8, 24, 96, 672, 1344]) {
        const p = inventory(c, hours);
        expect(p.mass + p.evaporated).toBeCloseTo(c.initialMass, 7);
        for (const component of p.components)
          expect(component.mass).toBeGreaterThanOrEqual(-1e-9);
      }
    }
  });
});
describe("scenario behavior", () => {
  it("applies hot hold and then cooling", () => {
    const r = recipe({
      method: "hot",
      temperatureK: 343.15,
      holdHours: 2,
      ambientK: 293.15,
      coolingHours: 6,
    });
    expect(temperatureAt(r, 1)).toBe(343.15);
    expect(temperatureAt(r, 8)).toBeCloseTo(293.15 + 50 / Math.E);
  });
  it("reaches 95% of attainable reaction at t95 under constant 40°C", () => {
    const c = calculate(recipe({ temperatureK: 313.15, ambientK: 313.15 }));
    expect(inventory(c, 12).conversion).toBeCloseTo(c.limit * 95, 6);
  });
  it("accelerates a matched higher-temperature scenario", () => {
    const cool = recipe({ temperatureK: 293.15, ambientK: 293.15 }),
      warm = recipe({ temperatureK: 313.15, ambientK: 313.15 });
    expect(exposureAt(warm, 4)).toBeGreaterThan(exposureAt(cool, 4));
  });
  it("does not dry before unmolding, then halves removable water", () => {
    const c = calculate(recipe());
    expect(inventory(c, 12).water).toBe(c.totalWater);
    const floor = c.totalWater * 0.1;
    expect(inventory(c, 24 + 14 * 24).water - floor).toBeCloseTo(
      (c.totalWater - floor) / 2,
    );
  });
  it("uses higher concentration to reduce water, leaving alkali unchanged", () => {
    const a = calculate(recipe({ concentration: 25 })),
      b = calculate(recipe({ concentration: 40 }));
    expect(a.lye).toBe(b.lye);
    expect(a.water).toBeGreaterThan(b.water);
  });
  it("produces monotonic bounded making and curing curves and scenarios", () => {
    const c = calculate(recipe());
    for (const mode of ["making", "curing"] as const) {
      const points = timeline(c, mode);
      for (let i = 1; i < points.length; i++) {
        expect(points[i].conversion).toBeGreaterThanOrEqual(
          points[i - 1].conversion,
        );
        expect(points[i].mass).toBeLessThanOrEqual(points[i - 1].mass + 1e-8);
        expect(points[i].slow.conversion).toBeLessThanOrEqual(
          points[i].fast.conversion,
        );
      }
    }
  });
  it("recovers a known drying half-life from independent synthetic masses", () => {
    const r = recipe(),
      c = calculate(r),
      floor = c.totalWater * 0.1,
      dry = c.initialMass - c.totalWater;
    const ms = [3, 7, 14, 21, 42].map((day) => ({
      id: String(day),
      day,
      mass: dry + floor + (c.totalWater - floor) * 2 ** (-(day - 1) / 9),
      note: "",
    }));
    expect(fitDrying(r, ms).halfLife).toBeCloseTo(9, 1);
  });
  it("accepts a late mass at the fixed floor while rejecting masses below it", () => {
    const r = recipe({ halfLife: 0.5 });
    const c = calculate(r);
    const floor = (c.totalWater * r.waterFloor) / 100;
    const dry = c.initialMass - c.totalWater;
    const ms = [3, 7, 56].map((day) => ({
      id: String(day),
      day,
      mass:
        dry +
        floor +
        (c.totalWater - floor) * 2 ** (-(day - r.unmoldHours / 24) / 0.5),
      note: "Independent synthetic drying masses",
    }));
    expect(ms[2].mass).toBe(dry + floor);
    expect(inventory(c, 56 * 24).mass).toBeCloseTo(ms[2].mass, 10);
    const fit = fitDrying(r, ms);
    expect(fit.halfLife).toBe(0.5);
    expect(fit.boundary).toBe(true);
    expect(fit.n).toBe(3);
    expect(fit.rmse).toBeCloseTo(0, 10);
    expect(() =>
      fitDrying(
        r,
        ms.map((m, i) => (i === 2 ? { ...m, mass: m.mass - 0.001 } : m)),
      ),
    ).toThrow("whole-batch mass range");
  });
  it("rejects non-identifiable or out-of-domain measurement sets", () => {
    const ms = [1, 1, 1].map((day, i) => ({
      id: String(i),
      day,
      mass: 100,
      note: "",
    }));
    expect(() => fitDrying(recipe(), ms)).toThrow();
    expect(() =>
      fitDrying(
        recipe(),
        ms.map((m, i) => ({ ...m, day: i + 3 })),
      ),
    ).toThrow("whole-batch");
  });
  it("fits inventory readings even when the summed components round below the water floor", () => {
    for (const oil of oils) {
      const r = recipe({
        oils: [{ id: oil.id, grams: 1000, sap: null }],
        waterFloor: 0,
        halfLife: 0.5,
      });
      const c = calculate(r);
      const rows = [1, 3, 7, 180].map((day) => ({
        id: String(day),
        day,
        mass: inventory(c, day * 24).mass,
        note: "",
      }));
      expect(fitDrying(r, rows).halfLife, oil.id).toBe(0.5);
      rows[3].mass -= 0.000001;
      expect(() => fitDrying(r, rows), oil.id).toThrow(
        "whole-batch mass range",
      );
    }
  });
  it.each([
    [0.09, 2.16, 2.09],
    [0.15, 3.6, 2.15],
    [0.01, 0.24, 2.01],
  ])(
    "accepts day %s at unmolding and an exact two-day span",
    (first, unmoldHours, last) => {
      const r = recipe({ unmoldHours });
      const c = calculate(r);
      const rows = [first, 1, last].map((day) => ({
        id: String(day),
        day,
        mass: inventory(c, day * 24).mass,
        note: "",
      }));
      expect(fitDrying(r, rows).n).toBe(3);
      expect(() =>
        fitDrying(r, [{ ...rows[0], day: first - 1e-6 }, ...rows.slice(1)]),
      ).toThrow("distinct times");
      rows[2].day -= 1e-6;
      expect(() => fitDrying(r, rows)).toThrow("span at least two days");
    },
  );
  it("does not fit a half-life when modeled water is below mass precision", () => {
    const r = recipe({
      lyeMode: "manual",
      manualLye: 0,
      glycerol: 1e-20,
      glycerolConcentration: 0,
    });
    const c = calculate(r);
    expect(c.totalWater).toBeGreaterThan(0);
    const readings = [2, 5, 10].map((day) => ({
      id: String(day),
      day,
      mass: c.initialMass,
      note: "",
    }));
    expect(() => fitDrying(r, readings)).toThrow("numerical precision");
  });
});
describe("data contracts", () => {
  it("has complete illustrative profiles", () => {
    for (const o of oils) {
      expect(o.profile).toHaveLength(acids.length);
      expect(o.profile.every((v) => Number.isFinite(v) && v >= 0)).toBe(true);
      expect(o.profile.reduce((a, b) => a + b, 0)).toBeCloseTo(100);
    }
  });
  it("rejects negative, nonfinite, unsupported and empty recipes", () => {
    for (const patch of [
      { purity: 0 },
      { temperatureK: NaN },
      { halfLife: 0 },
      { oils: [] },
      { oils: [{ id: "unknown", grams: 100, sap: null }] },
      { oils: [{ id: "olive", grams: -1, sap: null }] },
    ])
      expect(recipeSchema.safeParse(recipe(patch)).success).toBe(false);
  });
  it("round trips a portable workspace and rejects malformed backups", () => {
    expect(parseBackup(JSON.stringify(freshWorkspace()))).toEqual(
      freshWorkspace(),
    );
    for (const input of [
      "{}",
      "not json",
      '{"version":2}',
      JSON.stringify({
        ...freshWorkspace(),
        recipe: { ...defaultRecipe, purity: 0 },
      }),
    ])
      expect(() => parseBackup(input)).toThrow();
  });
  it("exports consistent columns and identifies hypothetical output", () => {
    const lines = exportCSV(calculate(recipe())).split("\n");
    expect(lines).toHaveLength(114);
    for (const line of lines) expect(line.split(",")).toHaveLength(21);
    expect(lines[0].split(",")).toContain("modeled_unreacted_NaOH_g");
    expect(lines[0].split(",")).not.toContain("free_NaOH_g");
    expect(lines[1]).toContain("true");
    expect(
      inventory(calculate(recipe()), 24).components.map(
        (component) => component.name,
      ),
    ).toContain("Modeled unreacted NaOH");
  });
  it("exports a complete retained inventory and temperature for each scenario", () => {
    const current = calculate(
      recipe({
        name: "Current",
        citric: 4,
        sodiumCitrate: 5,
        lactate: 10,
        salt: 8,
        sorbitol: 6,
        sorbitolConcentration: 70,
        purity: 93,
        temperatureK: 321,
      }),
    );
    const baseline = calculate(recipe({ name: "Baseline", purity: 100 }));
    const [header, ...rows] = exportCSV(current, "curing", baseline).split(
      "\n",
    );
    const columns = header.split(",");
    for (const row of rows) {
      const fields = row.split(",");
      const number = (name: string) => Number(fields[columns.indexOf(name)]);
      const c =
        fields[columns.indexOf("scenario")] === "current" ? current : baseline;
      const sum = [
        "soap_g",
        "water_g",
        "glycerol_g",
        "sorbitol_g",
        "residual_oil_equivalents_g",
        "modeled_unreacted_NaOH_g",
        "sodium_citrate_g",
        "retained_additives_g",
        "reagent_impurities_g",
      ].reduce((n, key) => n + number(key), 0);
      expect(sum).toBeCloseTo(number("batch_mass_g"), 9);
      expect(number("sodium_citrate_g")).toBe(c.citrate);
      expect(number("retained_additives_g")).toBe(c.additives);
      expect(number("reagent_impurities_g")).toBe(c.impurities);
      expect(number("initial_mass_g")).toBe(c.initialMass);
      expect(sum + number("evaporated_water_g")).toBeCloseTo(c.initialMass, 9);
      expect(number("temperature_K")).toBe(temperatureAt(c.r, number("hour")));
    }
  });
  it("exports the displayed making time grid in explicit hours and days", () => {
    const c = calculate(recipe());
    const [header, ...lines] = exportCSV(c, "making").split("\n");
    const columns = header.split(",");
    const points = lines.map((line) =>
      Object.fromEntries(
        line.split(",").map((value, i) => [columns[i], value]),
      ),
    );
    expect(points).toHaveLength(145);
    expect(points[1].mode).toBe("making");
    expect(Number(points[1].hour)).toBe(0.5);
    expect(Number(points[1].day)).toBe(0.5 / 24);
    expect(Number(points[1].conversion_pct)).toBe(inventory(c, 0.5).conversion);
    expect(Number(points.at(-1)!.hour)).toBe(72);
  });
  it("exports both comparison recipes and their inventories on the same elapsed-time grid", () => {
    const current = calculate(recipe({ name: "Current", discount: 3 }));
    const baseline = calculate(
      recipe({ name: "Baseline", discount: 8, halfLife: 7 }),
    );
    const [header, ...lines] = exportCSV(current, "curing", baseline).split(
      "\n",
    );
    const columns = header.split(",");
    const points = lines.map((line) =>
      Object.fromEntries(
        line.split(",").map((value, i) => [columns[i], value]),
      ),
    );
    expect(points).toHaveLength(226);
    const selected = points.filter((p) => Number(p.day) === 28);
    expect(selected.map((p) => [p.scenario, p.recipe_name])).toEqual([
      ["current", '"Current"'],
      ["baseline", '"Baseline"'],
    ]);
    expect(Number(selected[0].batch_mass_g)).toBe(
      inventory(current, 28 * 24).mass,
    );
    expect(Number(selected[1].batch_mass_g)).toBe(
      inventory(baseline, 28 * 24).mass,
    );
    expect(selected.every((p) => p.scenario_not_validated === "true")).toBe(
      true,
    );
  });
  it("quotes recipe names and keeps spreadsheet formulas literal", () => {
    const c = calculate(recipe({ name: '=SUM(1,2) "trial"\nsecond line' }));
    expect(exportCSV(c, "making")).toContain(
      '"\'=SUM(1,2) ""trial""\nsecond line"',
    );
  });
});
