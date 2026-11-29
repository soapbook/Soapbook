import type { Experiment, Measurement, Recipe } from "./schema";
import { measurementSchema } from "./schema";
import { calculate, inventory } from "./model";

export function browseBatches(
  experiments: Experiment[],
  query: string,
  projectId?: string | null,
  studyId?: string,
) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return experiments.filter((experiment) => {
    if (projectId !== undefined && experiment.projectId !== projectId)
      return false;
    if (studyId && experiment.design?.studyId !== studyId) return false;
    const text = [experiment.recipe.name, experiment.design?.factor]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

export function batchStudies(experiments: Experiment[]) {
  const studies = new Map<string, { name: string; runs: Experiment[] }>();
  for (const batch of experiments) {
    const design = batch.design;
    if (!design) continue;
    const study = studies.get(design.studyId);
    if (study) {
      study.runs.push(batch);
    } else {
      const name = batch.recipe.name;
      const suffix = name.lastIndexOf(` · B${design.block} · `);
      studies.set(design.studyId, {
        name: suffix > 0 ? name.slice(0, suffix) : name,
        runs: [batch],
      });
    }
  }
  for (const study of studies.values())
    study.runs.sort((a, b) => a.design!.order - b.design!.order);
  return studies;
}

/** Validate every entered row before returning an updated notebook. */
export function addStudyReadings(
  experiments: Experiment[],
  studyId: string,
  day: number,
  masses: ReadonlyMap<string, string>,
) {
  const readings = new Map<string, Measurement>();
  for (const [id, mass] of masses) {
    if (!mass.trim()) continue;
    const batch = experiments.find((item) => item.id === id);
    if (!batch?.design || batch.design.studyId !== studyId)
      throw new Error("A batch is no longer part of this study.");
    const run = `Run ${batch.design.order}`;
    const parsed = measurementSchema.safeParse({
      id: crypto.randomUUID(),
      day,
      mass: Number(mass),
      note: "",
    });
    if (!parsed.success)
      throw new Error(
        `${run}: enter a day from 0–180 and a mass from 0.001–200,000 g.`,
      );
    if (batch.measurements.some((reading) => reading.day === day))
      throw new Error(
        `${run} already has a reading for this day. Open the batch to edit it or add a replicate.`,
      );
    if (batch.measurements.length >= 500)
      throw new Error(`${run} has reached the 500-reading limit.`);
    readings.set(id, parsed.data);
  }
  return {
    count: readings.size,
    experiments: experiments.map((batch) => {
      const reading = readings.get(batch.id);
      if (!reading) return batch;
      return {
        ...batch,
        measurements: [...batch.measurements, reading].sort(
          (a, b) => a.day - b.day,
        ),
      };
    }),
  };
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
