import { describe, expect, it } from "vitest";
import { calculate, inventory, exportCSV, MW } from "../domain/model";
import { defaultRecipe, recipeSchema, freshWorkspace } from "../domain/schema";
import { parseBackup, serializeBackup } from "../domain/storage";
import { costInventory, defaultCostSettings } from "../domain/costs";
import { makePlan, planExperiments, planCSV } from "../domain/experiments";
import { createSavedRecipe } from "../domain/recipes";
import { browseIngredients } from "../domain/ingredientBrowse";
import { otherIngredients } from "../data/ingredients";
import { oilById } from "../data/oils";
import { ingredientExpansion } from "../data/ingredientExpansion";
import { sourceRights } from "../data/sourceRights";

describe("sorbitol accounting and experimental comparisons", () => {
  it.each([0, 70, 100])(
    "conserves %s%% material independently of oil reaction and added glycerol",
    (concentration) => {
      const original = {
        ...defaultRecipe,
        citric: 7,
        glycerol: 30,
        glycerolConcentration: 90,
        sodiumCitrate: 12,
        sodiumGluconate: 3,
      };
      const base = calculate(original);
      const added = calculate({
        ...original,
        sorbitol: 40,
        sorbitolConcentration: concentration,
      });
      const retained = (40 * concentration) / 100;
      expect(added.initialMass - base.initialMass).toBeCloseTo(40, 9);
      expect(added.totalWater - base.totalWater).toBeCloseTo(40 - retained, 9);
      expect(added.lye).toBe(base.lye);
      expect(added.available).toBe(base.available);
      expect(added.limit).toBe(base.limit);
      for (const hours of [0, 24, 672, 1344]) {
        const p = inventory(added, hours),
          b = inventory(base, hours);
        expect(p.soap).toBe(b.soap);
        expect(p.glycerol).toBe(b.glycerol);
        expect(p.reactionGlycerol).toBe(b.reactionGlycerol);
        expect(p.freeNaoh).toBe(b.freeNaoh);
        expect(p.sorbitol).toBe(retained);
        expect(p.mass + p.evaporated).toBeCloseTo(added.initialMass, 9);
      }
      const rows = exportCSV(added)
        .split("\n")
        .map((row) => row.split(","));
      const column = rows[0].indexOf("sorbitol_g");
      expect(column).toBeGreaterThan(0);
      expect(
        rows
          .slice(1)
          .every(
            (row) =>
              row.length === rows[0].length && Number(row[column]) === retained,
          ),
      ).toBe(true);
    },
  );

  it("preserves all existing workspace records and defaults only absent new fields", () => {
    const earlier: Record<string, unknown> = { ...defaultRecipe };
    delete earlier.sorbitol;
    delete earlier.sorbitolConcentration;
    const saved = createSavedRecipe(defaultRecipe, "Supplier note");
    const before = {
      ...freshWorkspace(),
      recipe: earlier,
      baseline: earlier,
      recipes: [{ ...saved, recipe: earlier }],
      experiments: [
        {
          id: "prior-batch",
          created: "2026-10-01",
          recipe: earlier,
          notes: "Keep batch",
          measurements: [
            { id: "m", day: 1, mass: 1400, note: "Original reading" },
          ],
          quality: [],
          modelVersion: "0.6.0",
        },
      ],
    };
    const read = parseBackup(JSON.stringify(before));
    for (const recipe of [
      read.recipe,
      read.baseline!,
      read.recipes[0].recipe,
      read.experiments[0].recipe,
    ]) {
      expect(recipe.sorbitol).toBe(0);
      expect(recipe.sorbitolConcentration).toBe(100);
      expect(calculate(recipe).initialMass).toBe(
        calculate(defaultRecipe).initialMass,
      );
    }
    expect(read.recipes[0].notes).toBe("Supplier note");
    expect(read.experiments[0].measurements).toEqual(
      before.experiments[0].measurements,
    );
    expect(read.experiments[0].modelVersion).toBe("0.6.0");
    const next = {
      ...read,
      recipe: { ...read.recipe, sorbitol: 25, sorbitolConcentration: 70 },
    };
    expect(parseBackup(serializeBackup(next))).toEqual(next);
    for (const patch of [
      { sorbitol: -1 },
      { sorbitol: Infinity },
      { sorbitolConcentration: 101 },
      { sorbitolConcentration: -1 },
    ])
      expect(
        recipeSchema.safeParse({ ...defaultRecipe, ...patch }).success,
      ).toBe(false);
  });

  it("uses purchased material mass in costs and scales it in all planner factors", () => {
    const source = {
      ...defaultRecipe,
      sorbitol: 25,
      sorbitolConcentration: 70,
      glycerol: 16,
    };
    const settings = defaultCostSettings();
    settings.prices.sorbitol = 20;
    expect(
      costInventory(calculate(source), settings).rows.find(
        (row) => row.key === "sorbitol",
      ),
    ).toMatchObject({ kg: 0.025, cost: 0.5 });
    const design = {
      factor: "salt" as const,
      levels: [0, 0.5, 1],
      oilMass: 500,
      blocks: 2,
      seed: 12,
      donor: "olive",
      recipient: "mango",
    };
    for (const run of makePlan(source, design)) {
      expect(run.recipe.sorbitol).toBe(12.5);
      expect(run.recipe.sorbitolConcentration).toBe(70);
    }
    const sorbitolDesign = { ...design, factor: "sorbitol" as const };
    const runs = makePlan(source, sorbitolDesign);
    const control = calculate(runs.find((run) => run.level === 0)!.recipe);
    for (const run of runs) {
      const c = calculate(run.recipe);
      expect(run.recipe.sorbitol).toBe(run.level * 5);
      expect(c.addedSorbitol).toBeCloseTo(run.level * 3.5, 10);
      expect(c.totalWater - control.totalWater).toBeCloseTo(
        run.level * 1.5,
        10,
      );
      expect(c.lye).toBe(control.lye);
      expect(run.recipe.glycerol).toBe(8);
      expect(run.recipe.sorbitolConcentration).toBe(70);
    }
    const records = planExperiments(
      runs,
      sorbitolDesign,
      "Polyol trial",
      "Grade A, stage B",
    );
    expect(
      records.every(
        (record) =>
          record.notes.includes("Carrier water") &&
          record.notes.includes("Grade A, stage B"),
      ),
    ).toBe(true);
    expect(planCSV(runs, sorbitolDesign)).toContain("sorbitolConcentration");
    expect(source.sorbitol).toBe(25);
  });
});

describe("ingredient pathway distinctions", () => {
  it("uses the named mango SAP interval while retaining lot overrides", () => {
    expect(oilById("mango").sap).toEqual([183, 198]);
    const recipe = {
      ...defaultRecipe,
      oils: [{ id: "mango", grams: 1000, sap: null }],
    };
    const c = calculate(recipe);
    expect(c.demand).toBeCloseTo((190.5 * MW.naoh) / MW.koh, 10);
    const override = calculate({
      ...recipe,
      oils: [{ id: "mango", grams: 1000, sap: 193 }],
    });
    expect(override.lowDemand).toBe(override.highDemand);
    for (const hours of [0, 24, 1344]) {
      const p = inventory(c, hours);
      expect(p.mass + p.evaporated).toBeCloseTo(c.initialMass, 9);
    }
  });
  it("keeps nontriglyceride comparators out of oil slots and intersects family filters", () => {
    for (const id of [
      "stearic-acid",
      "lauric-acid",
      "beeswax",
      "candelilla-wax",
      "jojoba-wax",
      "sodium-phytate",
      "mixed-tocopherols",
      "bht",
    ]) {
      expect(otherIngredients.find((item) => item.id === id)?.support).toBe(
        "Reference only",
      );
      expect(
        recipeSchema.safeParse({
          ...defaultRecipe,
          oils: [{ id, grams: 1000, sap: null }],
        }).success,
      ).toBe(false);
    }
    for (const id of ["kaolin", "colloidal-oatmeal"]) {
      expect(otherIngredients.find((item) => item.id === id)?.support).toBe(
        "Formulation",
      );
      expect(
        recipeSchema.safeParse({
          ...defaultRecipe,
          oils: [{ id, grams: 1000, sap: null }],
        }).success,
      ).toBe(false);
    }
    expect(
      browseIngredients(otherIngredients, {
        query: "",
        origin: "natural",
        support: "Reference only",
        family: "waxes",
      }).map((item) => item.id),
    ).toEqual(["beeswax", "candelilla-wax", "jojoba-wax"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "",
        origin: "synthetic",
        support: "Reference only",
        family: "antioxidants",
      }).map((item) => item.id),
    ).toEqual(["bht"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "sorbitol",
        origin: "derived",
        support: "Formulation",
        family: "polyols",
      }).map((item) => item.id),
    ).toEqual(["sorbitol"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "",
        origin: "all",
        support: "Formulation",
        family: "waxes",
      }),
    ).toEqual([]);
    for (const source of ingredientExpansion)
      expect(sourceRights(source.id).reviewed).toBe("2026-10-08");
    expect(sourceRights("iso456").reviewed).toBe("2026-09-28");
  });
});
