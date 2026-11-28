import { describe, expect, it } from "vitest";
import { browseBatches, dryingComparison } from "../domain/notebook";
import { calculate, inventory } from "../domain/model";
import { defaultRecipe, experimentSchema } from "../domain/schema";
import type { Experiment } from "../domain/schema";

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
