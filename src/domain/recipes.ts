import type { Recipe, SavedRecipe, Workspace } from "./schema";
import { savedRecipeSchema } from "./schema";
import { calculate, MODEL_VERSION } from "./model";
import { oilById } from "../data/oils";

export type RecipeBrowsing = {
  query: string;
  filter: "active" | "favorites" | "archived" | "all";
  category: string;
};

export function replaceWorkbenchRecipe(
  workspace: Workspace,
  recipe: Recipe,
): Workspace {
  // Loading is a full replacement, including absence of original-entry metadata.
  return { ...workspace, recipe: structuredClone(recipe) };
}

/** Keep each mass paired with its SAP override; row order does not change a blend. */
export function oilInputRows(recipe: Recipe, id: string) {
  return recipe.oils
    .filter((oil) => oil.id === id)
    .sort((a, b) => (a.sap ?? -1) - (b.sap ?? -1) || a.grams - b.grams);
}

export function sameOilInputs(recipe: Recipe, compare: Recipe, id: string) {
  const rows = oilInputRows(recipe, id);
  const other = oilInputRows(compare, id);
  // Use the same summation order for identical masses in differently ordered blends.
  const total = (input: Recipe) =>
    input.oils
      .map((oil) => oil.grams)
      .sort((a, b) => a - b)
      .reduce((sum, grams) => sum + grams, 0);
  return (
    rows.length === other.length &&
    rows.every(
      (oil, i) => oil.grams === other[i].grams && oil.sap === other[i].sap,
    ) &&
    total(recipe) === total(compare)
  );
}

export function createSavedRecipe(recipe: Recipe, notes = ""): SavedRecipe {
  calculate(recipe);
  const now = new Date().toISOString();
  return savedRecipeSchema.parse({
    id: crypto.randomUUID(),
    created: now,
    updated: now,
    recipe: structuredClone(recipe),
    notes,
    projectId: null,
    category: "",
    favorite: false,
    archived: false,
    modelVersion: MODEL_VERSION,
  });
}

export function browseRecipes(
  recipes: SavedRecipe[],
  query: string,
  filter: RecipeBrowsing["filter"],
  sort: "updated" | "name" | "mass",
  projectId?: string,
  category?: string,
) {
  const term = query.trim().toLocaleLowerCase();
  return recipes
    .filter((entry) => {
      const visible =
        filter === "all" ||
        (filter === "archived"
          ? entry.archived
          : !entry.archived && (filter !== "favorites" || entry.favorite));
      return (
        visible &&
        (projectId === undefined ||
          (projectId === ""
            ? entry.projectId === null
            : entry.projectId === projectId)) &&
        (category === undefined || entry.category === category) &&
        [
          entry.recipe.name,
          entry.notes,
          entry.category,
          entry.recipe.method,
          ...entry.recipe.oils.map((o) => oilById(o.id).name),
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(term)
      );
    })
    .sort((a, b) =>
      sort === "name"
        ? a.recipe.name.localeCompare(b.recipe.name)
        : sort === "mass"
          ? a.recipe.oils.reduce((n, o) => n + o.grams, 0) -
            b.recipe.oils.reduce((n, o) => n + o.grams, 0)
          : b.updated.localeCompare(a.updated),
    );
}
