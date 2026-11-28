import type { Experiment, Measurement, Recipe } from "./schema";
import { calculate, inventory } from "./model";

export function browseBatches(
  experiments: Experiment[],
  query: string,
  projectId?: string | null,
) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return experiments.filter((experiment) => {
    if (projectId !== undefined && experiment.projectId !== projectId)
      return false;
    const text = [experiment.recipe.name, experiment.design?.factor]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

/** Compare whole-batch readings with the existing fixed-floor scenario. */
export function dryingComparison(
  recipe: Recipe,
  measurements: Measurement[],
  fittedHalfLife?: number,
) {
  const calculation = calculate(recipe);
  const fitted =
    fittedHalfLife === undefined
      ? null
      : calculate({ ...recipe, halfLife: fittedHalfLife });
  const endDay = Math.max(56, ...measurements.map((reading) => reading.day));
  const atDay = (day: number) => ({
    day,
    scenario: inventory(calculation, day * 24).mass,
    fitted: fitted ? inventory(fitted, day * 24).mass : null,
  });
  // Include the unmolding corner and actual reading times in the displayed lines.
  const days = [
    ...new Set([
      ...Array.from({ length: 113 }, (_, index) => (index * endDay) / 112),
      recipe.unmoldHours / 24,
      ...measurements.map((reading) => reading.day),
    ]),
  ].sort((a, b) => a - b);
  return {
    endDay,
    points: days.map(atDay),
    readings: measurements.map((reading) => ({
      ...reading,
      ...atDay(reading.day),
    })),
  };
}
