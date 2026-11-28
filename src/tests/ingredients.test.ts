import { describe, it, expect } from "vitest";
import { calculate, inventory, MW } from "../domain/model";
import {
  defaultRecipe,
  freshWorkspace,
  experimentSchema,
} from "../domain/schema";
import { parseBackup, serializeBackup } from "../domain/storage";
import { costInventory, defaultCostSettings } from "../domain/costs";
import { CODEX_OILS, CODEX_OILS_2015, oils } from "../data/oils";
import { browseIngredients, browseOils } from "../domain/ingredientBrowse";
import {
  otherIngredients,
  oilProvenance,
  processLabels,
} from "../data/ingredients";

describe("ingredient identity and mass accounting", () => {
  it("tracks named powders as nominal retained mass through calculations, plans, costs and backups", async () => {
    const { makePlan } = await import("../domain/experiments");
    const base = calculate(defaultRecipe);
    const r = { ...defaultRecipe, kaolin: 10, oatmeal: 20 };
    const added = calculate(r);
    expect(added.lye).toBe(base.lye);
    expect(added.totalWater).toBe(base.totalWater);
    for (const h of [0, 24, 672]) {
      expect(inventory(added, h).mass - inventory(base, h).mass).toBeCloseTo(
        30,
        8,
      );
      expect(
        inventory(added, h).mass + inventory(added, h).evaporated,
      ).toBeCloseTo(added.initialMass, 8);
    }
    const settings = defaultCostSettings();
    settings.prices.kaolin = 5;
    settings.prices.oatmeal = 10;
    const rows = costInventory(added, settings).rows;
    expect(rows.find((row) => row.key === "kaolin")?.cost).toBeCloseTo(0.05);
    expect(rows.find((row) => row.key === "oatmeal")?.cost).toBeCloseTo(0.2);
    const runs = makePlan(r, {
      factor: "discount",
      levels: [3, 5],
      oilMass: 500,
      blocks: 1,
      seed: 1,
      donor: "olive",
      recipient: "shea",
    });
    expect(
      runs.every((run) => run.recipe.kaolin === 5 && run.recipe.oatmeal === 10),
    ).toBe(true);
    const ws = freshWorkspace();
    ws.recipe = r;
    expect(parseBackup(serializeBackup(ws)).recipe).toEqual(r);
    const old = JSON.parse(serializeBackup(ws));
    delete old.recipe.kaolin;
    delete old.recipe.oatmeal;
    expect(parseBackup(JSON.stringify(old)).recipe).toMatchObject({
      kaolin: 0,
      oatmeal: 0,
    });
    for (const field of ["kaolin", "oatmeal"]) {
      expect(() => calculate({ ...r, [field]: -1 })).toThrow();
    }
  });
  it("retains dry gluconate without changing alkali, water or reaction inventories", () => {
    const base = calculate(defaultRecipe);
    const added = calculate({ ...defaultRecipe, sodiumGluconate: 7.5 });
    expect(added.lye).toBe(base.lye);
    expect(added.acidDemand).toBe(base.acidDemand);
    expect(added.totalWater).toBe(base.totalWater);
    expect(added.initialMass - base.initialMass).toBeCloseTo(7.5, 10);
    for (const hours of [0, 24, 672, 1344]) {
      const a = inventory(added, hours),
        b = inventory(base, hours);
      expect(a.soap).toBe(b.soap);
      expect(a.glycerol).toBe(b.glycerol);
      expect(a.mass - b.mass).toBeCloseTo(7.5, 10);
      expect(a.mass + a.evaporated).toBeCloseTo(added.initialMass, 9);
    }
  });
  it("adds solution glycerol without stealing reaction glycerol or changing oil/alkali balance", () => {
    const base = calculate(defaultRecipe);
    const added = calculate({
      ...defaultRecipe,
      glycerol: 40,
      glycerolConcentration: 95,
    });
    expect(added.lye).toBe(base.lye);
    expect(added.totalWater - base.totalWater).toBeCloseTo(2, 10);
    expect(added.addedGlycerol).toBe(38);
    expect(added.initialMass - base.initialMass).toBe(40);
    for (const h of [0, 24, 672, 1344]) {
      const a = inventory(added, h),
        b = inventory(base, h);
      expect(a.soap).toBe(b.soap);
      expect(a.reactionGlycerol).toBe(b.glycerol);
      expect(a.glycerol - b.glycerol).toBeCloseTo(38, 10);
      expect(a.mass + a.evaporated).toBeCloseTo(added.initialMass, 9);
    }
  });
  it("separates citrate hydrate water and adds no acid-compensation demand", () => {
    const anhydrous = calculate({
      ...defaultRecipe,
      sodiumCitrate: MW.citrate,
      citrateForm: "anhydrous",
    });
    const hydrated = calculate({
      ...defaultRecipe,
      sodiumCitrate: MW.citrate + 2 * MW.water,
      citrateForm: "dihydrate",
    });
    expect(anhydrous.citrate).toBeCloseTo(hydrated.citrate, 10);
    expect(hydrated.citrateWater).toBeCloseTo(36.03, 10);
    expect(hydrated.totalWater - anhydrous.totalWater).toBeCloseTo(36.03, 10);
    expect(hydrated.lye).toBe(calculate(defaultRecipe).lye);
    expect(hydrated.acidDemand).toBe(0);
    const mixed = calculate({
      ...defaultRecipe,
      citric: 10,
      glycerol: 15,
      sodiumCitrate: 25,
    });
    for (const h of [0, 24, 672, 1344]) {
      const p = inventory(mixed, h);
      expect(p.mass + p.evaporated).toBeCloseTo(mixed.initialMass, 9);
    }
  });
  it("keeps all saved recipe locations readable with zero added mass for earlier records", () => {
    const earlier: Record<string, unknown> = {
      ...defaultRecipe,
      name: "Existing user recipe",
    };
    for (const field of [
      "glycerol",
      "glycerolConcentration",
      "sodiumCitrate",
      "citrateForm",
      "sodiumGluconate",
    ])
      delete earlier[field];
    const prior = {
      ...freshWorkspace(),
      recipe: earlier,
      baseline: earlier,
      recipes: [
        {
          id: "existing-saved-recipe",
          created: "2026-09-27T12:00:00.000Z",
          updated: "2026-09-28T12:00:00.000Z",
          recipe: earlier,
          notes: "Keep supplier notes",
          favorite: true,
          archived: false,
          modelVersion: "0.4.0",
        },
      ],
      experiments: [
        {
          id: "existing-batch",
          created: "2026-09-27",
          recipe: earlier,
          notes: "Keep exact observations",
          measurements: [{ id: "m1", day: 7, mass: 930, note: "Original" }],
          quality: [],
        },
      ],
    };
    const restored = parseBackup(JSON.stringify(prior));
    expect(restored.recipe.glycerol).toBe(0);
    expect(restored.recipe.sodiumGluconate).toBe(0);
    expect(restored.baseline!.sodiumGluconate).toBe(0);
    expect(restored.recipes[0].recipe.sodiumGluconate).toBe(0);
    expect(restored.experiments[0].recipe.sodiumGluconate).toBe(0);
    expect(restored.baseline!.sodiumCitrate).toBe(0);
    expect(restored.recipes[0]).toMatchObject({
      notes: "Keep supplier notes",
      favorite: true,
      modelVersion: "0.4.0",
      recipe: {
        glycerol: 0,
        sodiumCitrate: 0,
        glycerolConcentration: 99.5,
        citrateForm: "dihydrate",
      },
    });
    expect(restored.experiments[0].notes).toBe("Keep exact observations");
    expect(restored.experiments[0].measurements).toEqual(
      prior.experiments[0].measurements,
    );
    expect(calculate(restored.recipe).initialMass).toBe(
      calculate(defaultRecipe).initialMass,
    );
    const current = {
      ...restored,
      recipe: {
        ...restored.recipe,
        glycerol: 17,
        glycerolConcentration: 97,
        sodiumCitrate: 9,
        sodiumGluconate: 4.5,
        citrateForm: "anhydrous" as const,
      },
    };
    expect(parseBackup(serializeBackup(current)).recipe).toEqual(
      current.recipe,
    );
    expect(
      experimentSchema.safeParse({
        ...prior.experiments[0],
        recipe: { ...defaultRecipe, glycerol: -1 },
      }).success,
    ).toBe(false);
    expect(
      experimentSchema.safeParse({
        ...prior.experiments[0],
        recipe: { ...defaultRecipe, sodiumGluconate: -1 },
      }).success,
    ).toBe(false);
    expect(
      experimentSchema.safeParse({
        ...prior.experiments[0],
        recipe: { ...defaultRecipe, citrateForm: "pentahemihydrate" },
      }).success,
    ).toBe(false);
  });
  it("prices purchased solution and hydrate masses, keeping citrate grades separate", () => {
    const calc = calculate({
      ...defaultRecipe,
      glycerol: 40,
      glycerolConcentration: 95,
      sodiumCitrate: 30,
      sodiumGluconate: 5,
      citrateForm: "dihydrate",
    });
    const settings = defaultCostSettings();
    settings.prices.glycerol = 10;
    settings.prices.sodiumGluconate = 12;
    settings.prices["sodiumCitrate:dihydrate"] = 20;
    const rows = costInventory(calc, settings).rows;
    expect(rows.find((r) => r.key === "sodiumGluconate")).toMatchObject({
      kg: 0.005,
      cost: 0.06,
    });
    expect(rows.find((r) => r.key === "glycerol")).toMatchObject({
      kg: 0.04,
      cost: 0.4,
    });
    expect(rows.find((r) => r.key === "sodiumCitrate:dihydrate")).toMatchObject(
      { kg: 0.03, cost: 0.6 },
    );
    const other = costInventory(
      calculate({ ...calc.r, citrateForm: "anhydrous" }),
      settings,
    );
    expect(
      other.rows.find((r) => r.key === "sodiumCitrate:anhydrous")?.cost,
    ).toBeNull();
  });
  it("uses the new source intervals and rejects synthetic references in oil slots", () => {
    const expected = {
      soybean: [189, 195],
      sesame: [186, 195],
      grapeseed: [188, 194],
      cocoa: [188, 200],
      peanut: [187, 196],
      maize: [187, 195],
    };
    for (const [id, sap] of Object.entries(expected)) {
      const oil = oils.find((o) => o.id === id)!;
      expect(oil.sap).toEqual(sap);
      expect(oil.profile.reduce((a, b) => a + b, 0)).toBeCloseTo(100, 10);
      const c = calculate({
        ...defaultRecipe,
        oils: [{ id, grams: 1000, sap: null }],
      });
      expect(c.demand).toBeCloseTo(
        (((sap[0] + sap[1]) / 2) * MW.naoh) / MW.koh,
        10,
      );
    }
    for (const id of ["sls", "sci", "edta"]) {
      expect(() =>
        calculate({ ...defaultRecipe, oils: [{ id, grams: 1000, sap: null }] }),
      ).toThrow("Unknown oil");
      expect(otherIngredients.find((i) => i.id === id)?.support).toBe(
        "Reference only",
      );
    }
    for (const data of [
      ...oils.map((o) => oilProvenance(o.id)),
      ...otherIngredients,
    ]) {
      expect(data.processing[0]).toBeLessThanOrEqual(data.processing[1]);
      expect(processLabels[data.processing[1]]).toBeDefined();
      expect(data.uncertainty.length).toBeGreaterThan(30);
      for (const ref of data.references)
        expect(new URL(ref.url).protocol).toBe("https:");
    }
    expect(otherIngredients.find((i) => i.id === "glycerol")?.origin).toBe(
      "variable",
    );
  });
  it("keeps all Codex oil SAP intervals matched to the current Table A2 rows", () => {
    const expected = {
      peanut: [187, 196],
      maize: [187, 195],
      soybean: [189, 195],
      sesame: [186, 195],
      grapeseed: [188, 194],
      coconut: [248, 265],
      palm: [190, 209],
      sunflower: [187, 194],
      canola: [182, 193],
      rice: [180, 199],
      avocado: [170, 202],
      "sunflower-ho": [182, 194],
      babassu: [245, 256],
      almond: [183, 207],
      "palm-kernel": [230, 254],
      flaxseed: [185, 197],
    };
    const codexRows = oils
      .filter((oil) => [CODEX_OILS, CODEX_OILS_2015].includes(oil.source))
      .map((oil) => oil.id)
      .sort();
    expect(codexRows).toEqual(Object.keys(expected).sort());
    for (const [id, sap] of Object.entries(expected)) {
      expect(oils.find((oil) => oil.id === id)?.sap, id).toEqual(sap);
    }
  });
  it("intersects ingredient search, origin and support without reclassifying ingredients", () => {
    expect(
      browseIngredients(otherIngredients, {
        query: "chelator",
        origin: "derived",
        support: "Formulation",
      }).map((i) => i.id),
    ).toEqual(["citric-acid", "sodium-gluconate", "sodium-citrate"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "mineral",
        origin: "synthetic",
        support: "Formulation",
      }).map((i) => i.id),
    ).toEqual(["naoh"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "EDTA",
        origin: "all",
        support: "Formulation",
      }),
    ).toEqual([]);
    expect(browseOils(oils, "  CORN   germ ").map((o) => o.id)).toEqual([
      "maize",
    ]);
    expect(browseOils(oils, "high oleic").map((o) => o.id)).toContain(
      "sunflower-ho",
    );
    expect(browseOils(oils, "unmatched ingredient")).toEqual([]);
  });
});
