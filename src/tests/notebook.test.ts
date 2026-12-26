import { describe, expect, it } from "vitest";
import {
  addStudyReadings,
  batchStudies,
  browseBatches,
  dryingComparison,
  qualityDraft,
  selectQualityTest,
} from "../domain/notebook";
import { calculate, inventory } from "../domain/model";
import {
  defaultRecipe,
  experimentSchema,
  freshWorkspace,
} from "../domain/schema";
import type { Experiment } from "../domain/schema";
import { parseBackup, serializeBackup } from "../domain/storage";

it("keeps typed quality drafts with their method, sample, age and reporting basis", () => {
  const original = qualityDraft.parse({
    metric: "freeAlkali",
    day: 14,
    sample: "A",
    value: 0,
    method: "Lab A as NaOH",
  });
  const next = selectQualityTest(original, "freeAlkaliNa2O");
  expect(next).toMatchObject({ day: 14, sample: "A", value: null, method: "" });
  const edited = {
    ...next,
    day: 21,
    sample: "B",
    method: "Lab B as Na₂O",
    value: 0.12,
  };
  const restored = qualityDraft.parse(JSON.parse(JSON.stringify(edited)));
  const previous = selectQualityTest(restored, "freeAlkali");
  expect(previous).toMatchObject(original);
  expect(selectQualityTest(previous, "freeAlkaliNa2O")).toEqual(edited);
  expect(selectQualityTest(previous, "ph")).toMatchObject({
    value: null,
    method: "",
  });
});

describe("notebook drying comparison", () => {
  it("compares fractional-day readings with the same whole-batch inventory as the workbench", () => {
    const recipe = { ...structuredClone(defaultRecipe), unmoldHours: 30 };
    const readings = [
      { id: "before", day: 0.5, mass: 1400, note: "Before unmolding" },
      { id: "later", day: 7.125, mass: 1300, note: "Same batch and scale" },
    ];
    const original = structuredClone({ recipe, readings });
    const comparison = dryingComparison(recipe, readings, 9);
    const scenario = calculate(recipe);
    const fitted = calculate({ ...recipe, halfLife: 9 });
    expect(comparison.readings.map((r) => r.id)).toEqual(["before", "later"]);
    for (const reading of comparison.readings) {
      expect(reading.scenario).toBe(inventory(scenario, reading.day * 24).mass);
      expect(reading.fitted).toBe(inventory(fitted, reading.day * 24).mass);
      expect(
        comparison.points.find((p) => p.day === reading.day),
      ).toMatchObject({
        scenario: reading.scenario,
        fitted: reading.fitted,
      });
    }
    expect(comparison.readings[0].scenario).toBe(scenario.initialMass);
    expect(comparison.points.some((p) => p.day === 1.25)).toBe(true);
    expect(comparison.readings[1].note).toBe("Same batch and scale");
    expect({ recipe, readings }).toEqual(original);
  });

  it("shows a recipe scenario without inventing a fit when there are no observations", () => {
    const comparison = dryingComparison(defaultRecipe, []);
    expect(comparison.endDay).toBe(56);
    expect(comparison.readings).toEqual([]);
    expect(comparison.points[0].day).toBe(0);
    expect(comparison.points.at(-1)?.day).toBe(56);
    expect(comparison.points.every((p) => p.fitted === null)).toBe(true);
  });

  it("retains duplicate-time and out-of-scenario readings and extends through late measurements", () => {
    const readings = [
      { id: "a", day: 7.3, mass: 1, note: "Anomalous; investigate" },
      { id: "b", day: 7.3, mass: 2000, note: "Repeated weighing" },
      { id: "c", day: 180, mass: 1200, note: "Late reading" },
    ];
    const comparison = dryingComparison(defaultRecipe, readings);
    expect(comparison.endDay).toBe(180);
    expect(comparison.points.at(-1)?.day).toBe(180);
    expect(
      comparison.readings.map(({ id, day, mass, note }) => ({
        id,
        day,
        mass,
        note,
      })),
    ).toEqual(readings);
    expect(comparison.readings[0].scenario).toBeGreaterThan(1);
    expect(comparison.points.filter((p) => p.day === 7.3)).toHaveLength(1);
    expect(
      comparison.points.every(
        (p, i, points) => i === 0 || p.day > points[i - 1].day,
      ),
    ).toBe(true);
  });

  it("rejects invalid model inputs instead of fabricating a curve", () => {
    expect(() =>
      dryingComparison(
        { ...defaultRecipe, lyeMode: "manual", manualLye: 0, citric: 100 },
        [],
      ),
    ).toThrow("insufficient NaOH");
    expect(() => dryingComparison(defaultRecipe, [], Infinity)).toThrow();
  });
});

const batch = (
  id: string,
  name: string,
  patch: Partial<Experiment> = {},
): Experiment =>
  experimentSchema.parse({
    id,
    created: "2026-10-24T12:00:00.000Z",
    recipe: { ...structuredClone(defaultRecipe), name },
    measurements: [],
    notes: "Unrelated notebook note",
    ...patch,
  });

it("round-trips a production date independently of the record date and preserves undated batches", () => {
  const dated = batch("dated", "Dated batch", {
    madeOn: "2024-02-29",
    measurements: [{ id: "mass", day: 1.5, mass: 1000, note: "Rack A" }],
  });
  const undated = batch("legacy", "Legacy batch", {
    notes: "Made on 2026-10-23 (notes only)",
  });
  const ws = { ...freshWorkspace(), experiments: [dated, undated] };
  const restored = parseBackup(serializeBackup(ws));
  expect(restored).toEqual(ws);
  expect(restored.experiments[0].created).toBe("2026-10-24T12:00:00.000Z");
  expect(restored.experiments[1]).not.toHaveProperty("madeOn");
  for (const invalid of [
    "",
    "0000-12-25",
    "2026-02-29",
    "2026-10-32",
    "2026-10-24T00:00:00Z",
  ]) {
    expect(
      experimentSchema.safeParse({ ...dated, madeOn: invalid }).success,
    ).toBe(false);
  }
});

describe("notebook browsing", () => {
  const batches = [
    batch("one", "Water trial · 28%", {
      projectId: "water",
      design: {
        studyId: "study",
        order: 1,
        block: 1,
        factor: "Lye concentration",
        level: 28,
        unit: "%",
        seed: 42,
      },
    }),
    batch("two", "Olive reference"),
    batch("three", "Water trial · 33%", { projectId: "other" }),
  ];

  it("matches every query term across batch names and planned factors regardless of case", () => {
    expect(
      browseBatches(batches, "  WATER   Concentration ").map((b) => b.id),
    ).toEqual(["one"]);
    expect(browseBatches(batches, "water").map((b) => b.id)).toEqual([
      "one",
      "three",
    ]);
    expect(browseBatches(batches, "unknown")).toEqual([]);
    // Editable notes do not determine visibility while a batch record is being edited.
    expect(browseBatches(batches, "Unrelated notebook note")).toEqual([]);
  });

  it("combines search with all, assigned and unassigned project scopes without changing records", () => {
    const original = structuredClone(batches);
    expect(browseBatches(batches, "water", "other").map((b) => b.id)).toEqual([
      "three",
    ]);
    expect(browseBatches(batches, "", null).map((b) => b.id)).toEqual(["two"]);
    expect(browseBatches(batches, "", "missing")).toEqual([]);
    expect(browseBatches(batches, " \t ")).toEqual(batches);
    expect(batches).toEqual(original);
  });
});

describe("study readings", () => {
  const run = (id: string, studyId: string, order: number) =>
    batch(id, `Water trial · B1 · ${27 + order}%`, {
      design: {
        studyId,
        order,
        block: 1,
        factor: "Lye concentration",
        level: 27 + order,
        unit: "%",
        seed: 42,
      },
    });
  const other = run("other", "second-study", 1);
  const first = run("run-1", "first-study", 1);
  const second = run("run-2", "first-study", 2);
  const records = [other, second, first];

  it("groups matching study IDs in planned order even when study names repeat", () => {
    const studies = batchStudies(records);
    expect(studies.size).toBe(2);
    expect(studies.get("first-study")).toEqual({
      name: "Water trial",
      runs: [first, second],
    });
    expect(browseBatches(records, "water", null, "second-study")).toEqual([
      other,
    ]);
  });

  it("adds only entered masses at the exact common age, in day order", () => {
    const later = { id: "later", day: 28, mass: 380, note: "Rack B" };
    const existing = { ...second, measurements: [later] };
    const result = addStudyReadings(
      [other, existing, first],
      "first-study",
      7.125,
      new Map([
        [first.id, ""],
        [second.id, "425.45"],
      ]),
    );
    expect(result.count).toBe(1);
    expect(result.experiments[0]).toBe(other);
    expect(result.experiments[2]).toBe(first);
    expect(result.experiments[1].measurements).toMatchObject([
      { day: 7.125, mass: 425.45, note: "" },
      later,
    ]);
    expect(experimentSchema.parse(result.experiments[1])).toEqual(
      result.experiments[1],
    );
    expect(existing.measurements).toEqual([later]);
  });

  it("rejects invalid, moved, duplicate-time and over-limit rows without changing any batch", () => {
    const before = structuredClone(records);
    const save = (id: string, value: string, batches = records, day = 7) =>
      addStudyReadings(
        batches,
        "first-study",
        day,
        new Map([
          [first.id, "401.5"],
          [id, value],
        ]),
      );
    expect(() => save(second.id, "0")).toThrow("Run 2");
    expect(() => save(second.id, "401.6", records, NaN)).toThrow("0–180");
    expect(() => save(other.id, "401.6")).toThrow("no longer part");
    const reading = (day: number, id: string) => ({
      id,
      day,
      mass: 400,
      note: "",
    });
    expect(() =>
      save(second.id, "401.6", [
        first,
        { ...second, measurements: [reading(7, "existing")] },
      ]),
    ).toThrow("already has a reading");
    expect(() =>
      save(second.id, "401.6", [
        first,
        {
          ...second,
          measurements: Array.from({ length: 500 }, (_, index) =>
            reading(1, String(index)),
          ),
        },
      ]),
    ).toThrow("500-reading limit");
    expect(records).toEqual(before);
  });
});
