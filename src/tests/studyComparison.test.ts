import { describe, expect, it } from "vitest";
import {
  compareStudy,
  studyComparisonCSV,
  studyDays,
} from "../domain/studyComparison";
import { defaultRecipe, experimentSchema } from "../domain/schema";

function run(order: number, level: number, readings: [number, number][]) {
  return experimentSchema.parse({
    id: "batch-" + order,
    created: "2026-12-26",
    recipe: { ...defaultRecipe, name: "Trial " + order },
    design: {
      studyId: "trial",
      order,
      block: order <= 2 ? 1 : 2,
      factor: "Lye discount",
      level,
      unit: "%",
      seed: 42,
    },
    measurements: readings.map(([day, mass], i) => ({
      id: String(i),
      day,
      mass,
      note: "",
    })),
    notes: "",
  });
}

describe("measured study comparisons", () => {
  const runs = [
    run(1, 7, [
      [7.125, 89],
      [0, 95],
      [0, 105],
      [7.125, 91],
    ]),
    run(2, 3, [
      [7, 300],
      [7.125, 290],
    ]),
    run(3, 3, [[0, 150]]),
    run(4, 7, [
      [0, 200],
      [7.125, 210],
    ]),
  ];

  it("uses exact recorded ages and equally weights batch means at a single age", () => {
    const original = structuredClone(runs);
    expect(studyDays(runs)).toEqual([0, 7, 7.125]);
    const summary = compareStudy(runs, 7.125, null)!;
    expect(summary.included).toBe(3);
    expect(summary.extent).toEqual({ min: 90, max: 290 });
    expect(summary.groups).toMatchObject([
      { level: 3, total: 2, values: [290], stats: { mean: 290 } },
      {
        level: 7,
        total: 2,
        values: [90, 210],
        stats: { mean: 150, min: 90, max: 210 },
      },
    ]);
    expect(runs).toEqual(original);
  });

  it("pairs within a run before averaging percentages and keeps unpaired runs visible", () => {
    const summary = compareStudy(runs, 7.125, 0)!;
    expect(summary.included).toBe(2);
    expect(summary.rows.map((row) => row.value)).toEqual([-10, null, null, 5]);
    expect(summary.rows[0]).toMatchObject({
      from: { count: 2, grams: 100 },
      to: { count: 2, grams: 90 },
    });
    expect(summary.groups[0].stats).toBeNull();
    expect(summary.groups[1].stats).toEqual({ mean: -2.5, min: -10, max: 5 });
    expect(compareStudy(runs, 7, 0)?.extent).toBeNull();
  });

  it("distinguishes zero change from missing values and rejects incompatible groups", () => {
    const flat = run(5, 7, [
      [0, 740.1],
      [0, 740.1],
      [0, 740.1],
      [7, 740.1],
    ]);
    expect(compareStudy([flat], 7, 0)?.extent).toEqual({ min: 0, max: 0 });
    expect(compareStudy([], 7, null)).toBeNull();
    for (const patch of [
      { unit: "K" },
      { factor: "Salt" },
      { studyId: "other" },
    ]) {
      expect(
        compareStudy(
          [...runs, { ...flat, design: { ...flat.design!, ...patch } }],
          7,
          0,
        ),
      ).toBeNull();
    }
    expect(() => compareStudy(runs, 7, 7)).toThrow("earlier");
    expect(() => compareStudy(runs, 0, 7)).toThrow("earlier");
  });
  it("accepts incomplete blocks but never counts conflicting assignments as independent runs", () => {
    expect(compareStudy([runs[0], runs[3]], 7.125, 0)?.included).toBe(2);
    const other = run(2, 3, [
      [0, 100],
      [7.125, 90],
    ]);
    for (const patch of [{ seed: 11 }, { order: 1 }, { level: 7 }]) {
      expect(
        compareStudy(
          [runs[0], { ...other, design: { ...other.design!, ...patch } }],
          7.125,
          0,
        ),
      ).toBeNull();
    }
  });

  it("exports run and block identifiers, counts, blanks, literal names and signed numbers", () => {
    const named = {
      ...runs[0],
      recipe: { ...runs[0].recipe, name: '=trial, "A"' },
    };
    const csv = studyComparisonCSV(
      compareStudy([named, ...runs.slice(1)], 7.125, 0)!,
    );
    const lines = csv.split("\r\n");
    expect(lines).toHaveLength(5);
    expect(lines[1]).toContain(
      '"trial","batch-1","\'=trial, ""A""",1,1,"Lye discount",7,"%",0,2,100,7.125,2,90,-10',
    );
    expect(lines[2]).toMatch(/,0,0,,7\.125,1,290,$/);
    expect(lines[3]).toMatch(/,0,1,150,7\.125,0,,$/);
    expect(studyComparisonCSV(compareStudy(runs, 7.125, null)!)).toContain(
      '"%",,,,7.125,2,90,',
    );
  });
});
