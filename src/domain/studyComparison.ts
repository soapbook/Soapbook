import { csvCell } from "./csv";
import type { Experiment } from "./schema";

export function studyDays(runs: Experiment[]) {
  return [
    ...new Set(runs.flatMap((run) => run.measurements.map((m) => m.day))),
  ].sort((a, b) => a - b);
}

function mean(values: number[]) {
  // Identical repeat readings should produce exactly the same mass.
  return values.reduce(
    (average, value, i) => average + (value - average) / (i + 1),
    0,
  );
}

function massAt(run: Experiment, day: number) {
  const masses = run.measurements
    .filter((m) => m.day === day)
    .map((m) => m.mass);
  return { count: masses.length, grams: masses.length ? mean(masses) : null };
}

/** Each batch contributes at most one value per level, regardless of repeat weighings. */
export function compareStudy(
  runs: Experiment[],
  day: number,
  fromDay: number | null,
) {
  if (fromDay !== null && fromDay >= day)
    throw new Error("Choose an earlier starting day.");
  const design = runs[0]?.design;
  if (!design) return null;
  // Imported batches may have distinct record IDs but duplicate planned runs.
  // Deletions can leave gaps, so check uniqueness without requiring full blocks.
  const orders = new Set<number>();
  const assignments = new Set<string>();
  for (const run of runs) {
    const d = run.design;
    if (
      !d ||
      d.studyId !== design.studyId ||
      d.factor !== design.factor ||
      d.unit !== design.unit ||
      d.seed !== design.seed ||
      orders.has(d.order)
    )
      return null;
    const assignment = `${d.block}/${d.level}`;
    if (assignments.has(assignment)) return null;
    orders.add(d.order);
    assignments.add(assignment);
  }

  const rows = runs.map((run) => {
    const from = fromDay === null ? null : massAt(run, fromDay);
    const to = massAt(run, day);
    const value =
      from === null
        ? to.grams
        : from.grams !== null && to.grams !== null
          ? ((to.grams - from.grams) / from.grams) * 100
          : null;
    return { run, from, to, value };
  });
  const levels = [...new Set(runs.map((run) => run.design!.level))].sort(
    (a, b) => a - b,
  );
  const groups = levels.map((level) => {
    const members = rows.filter((row) => row.run.design!.level === level);
    const values = members.flatMap((row) =>
      row.value === null ? [] : [row.value],
    );
    return {
      level,
      representative: members[0].run,
      total: members.length,
      values,
      stats: values.length
        ? {
            mean: mean(values),
            min: Math.min(...values),
            max: Math.max(...values),
          }
        : null,
    };
  });
  const all = groups.flatMap((group) => group.values);
  return {
    day,
    fromDay,
    factor: design.factor,
    rows,
    groups,
    included: all.length,
    extent: all.length
      ? { min: Math.min(...all), max: Math.max(...all) }
      : null,
  };
}

export type StudyComparison = NonNullable<ReturnType<typeof compareStudy>>;

/** Export every run, including incomplete pairs. Keep signed results numeric. */
export function studyComparisonCSV({ day, fromDay, rows }: StudyComparison) {
  const header = [
    "study_id",
    "batch_id",
    "batch_name",
    "run",
    "block",
    "factor",
    "level",
    "unit",
    "from_day",
    "from_readings",
    "from_mean_g",
    "day",
    "readings",
    "mean_g",
    "change_percent",
  ];
  const records = rows.map(({ run, from, to, value }) => {
    const { studyId, order, block, factor, level, unit } = run.design!;
    return [
      studyId,
      run.id,
      run.recipe.name,
      order,
      block,
      factor,
      level,
      unit,
      fromDay,
      from?.count,
      from?.grams,
      day,
      to.count,
      to.grams,
      from ? value : null,
    ]
      .map((value) => (typeof value === "string" ? csvCell(value) : value))
      .join(",");
  });
  return [header.join(","), ...records].join("\r\n");
}
