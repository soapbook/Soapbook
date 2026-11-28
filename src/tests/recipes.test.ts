import { describe, expect, it } from "vitest";
import {
  createSavedRecipe,
  browseRecipes,
  replaceWorkbenchRecipe,
  sameOilInputs,
} from "../domain/recipes";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import RecipeDetails from "../pages/recipes/RecipeDetails";
import {
  defaultRecipe,
  freshWorkspace,
  workspaceSchema,
} from "../domain/schema";
import { parseBackup, serializeBackup } from "../domain/storage";
import { exampleRecipes } from "../data/exampleRecipes";
import { calculate } from "../domain/model";

describe("recipe library persistence", () => {
  it("replaces optional temperature entries when loading and preserves other records", () => {
    const workspace = freshWorkspace();
    workspace.recipe = {
      ...workspace.recipe,
      temperatureK: 323.15,
      temperatureEntry: { value: 50, unit: "C" },
      ambientK: 298.15,
      ambientEntry: { value: 25, unit: "C" },
    };
    workspace.recipes = [createSavedRecipe(workspace.recipe, "Keep this note")];
    workspace.baseline = structuredClone(workspace.recipe);
    const source = structuredClone(defaultRecipe);
    const loaded = replaceWorkbenchRecipe(workspace, source);
    expect(loaded.recipe).toEqual(defaultRecipe);
    expect(parseBackup(serializeBackup(loaded))).toEqual(loaded);
    expect(loaded.recipes).toEqual(workspace.recipes);
    expect(loaded.baseline).toEqual(workspace.baseline);
    source.oils[0].grams = 1;
    expect(loaded.recipe.oils[0].grams).toBe(400);
    expect(workspace.recipe.temperatureEntry?.value).toBe(50);
  });
  it("opens legacy backups without a library and preserves their workbench and notebook", () => {
    const { recipes: _, projects: _projects, ...legacy } = freshWorkspace();
    expect(parseBackup(JSON.stringify(legacy))).toEqual({
      ...legacy,
      recipes: [],
      projects: [],
    });
  });
  it("round-trips notes, archived favorites, custom SAP, and process settings", () => {
    const entry = createSavedRecipe(
      {
        ...defaultRecipe,
        method: "hot",
        holdHours: 3,
        oils: [{ id: "olive", grams: 700, sap: 190 }],
      },
      "Try a longer hold\nObservation: slower drying.",
    );
    entry.favorite = true;
    entry.archived = true;
    const ws = { ...freshWorkspace(), recipes: [entry] };
    expect(parseBackup(serializeBackup(ws))).toEqual(ws);
  });
  it("creates independent snapshots and rejects recipes outside the model domain", () => {
    const recipe = structuredClone(defaultRecipe);
    const saved = createSavedRecipe(recipe);
    recipe.oils[0].grams = 100;
    expect(saved.recipe.oils[0].grams).toBe(400);
    expect(createSavedRecipe(recipe).id).not.toBe(saved.id);
    expect(() =>
      createSavedRecipe({
        ...recipe,
        lyeMode: "manual",
        manualLye: 0,
        citric: 100,
      }),
    ).toThrow();
  });
  it("rejects duplicate IDs, oversized notes, invalid dates, and library overflow", () => {
    const entry = createSavedRecipe(defaultRecipe);
    for (const recipes of [
      [entry, entry],
      [{ ...entry, notes: "x".repeat(10001) }],
      [{ ...entry, updated: "not a date" }],
      Array.from({ length: 201 }, (_, i) => ({ ...entry, id: String(i) })),
    ]) {
      expect(
        workspaceSchema.safeParse({ ...freshWorkspace(), recipes }).success,
      ).toBe(false);
    }
  });
});
describe("formulation comparison", () => {
  it("does not highlight unchanged decimal oil masses after reordering", () => {
    const recipe = {
      ...defaultRecipe,
      oils: [
        { id: "olive", grams: 400.1, sap: null },
        { id: "lard", grams: 300.2, sap: null },
        { id: "coconut", grams: 200.3, sap: null },
        { id: "tallow", grams: 99.4, sap: null },
      ],
    };
    const compare = { ...recipe, oils: [...recipe.oils].reverse() };
    for (const oil of recipe.oils)
      expect(sameOilInputs(recipe, compare, oil.id)).toBe(true);
    expect(
      renderToStaticMarkup(createElement(RecipeDetails, { recipe, compare })),
    ).not.toContain('class="recipe-difference"');
  });
  it("retains mass/SAP pairs for duplicate oils and ignores their row order", () => {
    const recipe = {
      ...defaultRecipe,
      oils: [
        { id: "olive", grams: 100, sap: 180 },
        { id: "olive", grams: 100, sap: 220 },
      ],
    };
    const compare = {
      ...recipe,
      oils: [
        { id: "olive", grams: 150, sap: 180 },
        { id: "olive", grams: 50, sap: 220 },
      ],
    };
    expect(calculate(recipe).lye).not.toBe(calculate(compare).lye);
    expect(sameOilInputs(recipe, compare, "olive")).toBe(false);
    expect(
      sameOilInputs(
        recipe,
        { ...recipe, oils: [...recipe.oils].reverse() },
        "olive",
      ),
    ).toBe(true);
    const html = renderToStaticMarkup(
      createElement(RecipeDetails, { recipe, compare }),
    );
    expect(html).toContain('class="recipe-difference"');
    expect(html).toContain("150.00 g at SAP 180.00 mg KOH/g");
    expect(html).toContain("50.00 g at SAP 220.00 mg KOH/g");
  });
  it("highlights input differences smaller than display rounding", () => {
    const recipe = { ...defaultRecipe, discount: 5.001 };
    const compare = { ...defaultRecipe, discount: 5.002 };
    const html = renderToStaticMarkup(
      createElement(RecipeDetails, { recipe, compare }),
    );
    expect(html).toContain(
      '<tr class="recipe-difference"><th scope="row">Target alkali discount</th>',
    );
  });
});
describe("project organization", () => {
  it("loads old records as unassigned and retains assignments, categories, and notes in backups", () => {
    const oldRecipe = createSavedRecipe(defaultRecipe);
    const {
      projectId: _projectId,
      category: _category,
      ...legacyRecipe
    } = oldRecipe;
    const oldExperiment = {
      id: "batch",
      created: "2026-09-28",
      recipe: defaultRecipe,
      notes: "",
      measurements: [],
    };
    const legacy = {
      ...freshWorkspace(),
      recipes: [legacyRecipe],
      experiments: [oldExperiment],
    };
    const restored = parseBackup(JSON.stringify(legacy));
    expect(restored.recipes[0].projectId).toBeNull();
    expect(restored.recipes[0].category).toBe("");
    expect(restored.experiments[0].projectId).toBeNull();
    const now = new Date().toISOString();
    const project = {
      id: "project-1",
      name: "Olive study",
      notes: "Compare 3 lots",
      created: now,
      updated: now,
    };
    const assigned = {
      ...restored,
      projects: [project],
      recipes: [
        {
          ...restored.recipes[0],
          projectId: project.id,
          category: "High olive",
        },
      ],
      experiments: [{ ...restored.experiments[0], projectId: project.id }],
    };
    expect(parseBackup(serializeBackup(assigned))).toEqual(assigned);
    expect(
      browseRecipes(
        assigned.recipes,
        "high olive",
        "all",
        "name",
        project.id,
        "High olive",
      ),
    ).toHaveLength(1);
    expect(browseRecipes(assigned.recipes, "", "all", "name", "")).toHaveLength(
      0,
    );
  });
  it("rejects orphan links, duplicate projects, and overlong project notes", () => {
    const now = new Date().toISOString();
    const project = {
      id: "one",
      name: "Study",
      notes: "",
      created: now,
      updated: now,
    };
    const ws = freshWorkspace();
    expect(
      workspaceSchema.safeParse({
        ...ws,
        recipes: [
          { ...createSavedRecipe(defaultRecipe), projectId: "missing" },
        ],
      }).success,
    ).toBe(false);
    expect(
      workspaceSchema.safeParse({ ...ws, projects: [project, project] })
        .success,
    ).toBe(false);
    expect(
      workspaceSchema.safeParse({
        ...ws,
        projects: [{ ...project, notes: "x".repeat(10001) }],
      }).success,
    ).toBe(false);
  });
});
describe("built-in example recipes", () => {
  it("keeps examples separate from saved records and valid for calculation", () => {
    expect(freshWorkspace().recipes).toEqual([]);
    expect(exampleRecipes.length).toBeGreaterThan(3);
    for (const { recipe } of exampleRecipes) {
      expect(recipe.fragrance).toBe(0);
      expect(recipe.oils.reduce((sum, oil) => sum + oil.grams, 0)).toBe(1000);
      expect(calculate(recipe).lye).toBeGreaterThan(0);
    }
  });
});
describe("recipe browsing", () => {
  const a = {
    ...createSavedRecipe({ ...defaultRecipe, name: "Alpha" }, "Less fragrance"),
    updated: "2026-09-01T00:00:00.000Z",
    favorite: true,
  };
  const b = {
    ...createSavedRecipe({
      ...defaultRecipe,
      name: "Beta",
      oils: [{ id: "olive", grams: 100, sap: null }],
    }),
    updated: "2026-09-02T00:00:00.000Z",
    archived: true,
  };
  const entries = [b, a];
  it("searches notes and oil names, and respects archive and favorite filters", () => {
    expect(browseRecipes(entries, " FRAGRANCE ", "active", "updated")).toEqual([
      a,
    ]);
    expect(browseRecipes(entries, "olive", "all", "updated")).toEqual([b, a]);
    expect(browseRecipes(entries, "", "favorites", "updated")).toEqual([a]);
    expect(browseRecipes(entries, "", "archived", "updated")).toEqual([b]);
    expect(browseRecipes(entries, "missing", "all", "updated")).toEqual([]);
  });
  it("sorts by name and oil mass without mutating saved order", () => {
    expect(browseRecipes(entries, "", "all", "name")).toEqual([a, b]);
    expect(browseRecipes(entries, "", "all", "mass")).toEqual([b, a]);
    expect(entries).toEqual([b, a]);
  });
});
