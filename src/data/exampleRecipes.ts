import type { Recipe } from "../domain/schema";
import { defaultRecipe } from "../domain/schema";

// Original illustrative starting points, not transcriptions of published formulas.
const recipe = (
  name: string,
  method: Recipe["method"],
  oils: Recipe["oils"],
  temperatureK = 313.15,
): Recipe => ({
  ...structuredClone(defaultRecipe),
  name,
  method,
  oils,
  temperatureK,
  holdHours: method === "hot" ? 2 : 0,
});
const oil = (id: string, grams: number): Recipe["oils"][number] => ({
  id,
  grams,
  sap: null,
});

export const exampleRecipes: { recipe: Recipe; note: string }[] = [
  {
    recipe: recipe("Olive only · cold process", "cold", [oil("olive", 1000)]),
    note: "Single-oil control for comparing processing and cure observations.",
  },
  {
    recipe: recipe("Olive / coconut · cold process", "cold", [
      oil("olive", 800),
      oil("coconut", 200),
    ]),
    note: "Simple two-oil comparison. The ratio is illustrative, not taken from a paper.",
  },
  {
    recipe: recipe("Lard / olive / coconut · cold process", "cold", [
      oil("lard", 450),
      oil("olive", 350),
      oil("coconut", 200),
    ]),
    note: "Three-oil animal-fat blend for a direct comparison with tallow.",
  },
  {
    recipe: recipe("Tallow / olive / coconut · cold process", "cold", [
      oil("tallow", 450),
      oil("olive", 350),
      oil("coconut", 200),
    ]),
    note: "Same blend proportions as the lard example; SAP demand changes with the oil.",
  },
  {
    recipe: recipe(
      "Tallow / olive / coconut · hot process",
      "hot",
      [oil("tallow", 450), oil("olive", 350), oil("coconut", 200)],
      343.15,
    ),
    note: "Same oils as the cold tallow example. Enter actual cook duration and temperature observations before comparing methods.",
  },
];
