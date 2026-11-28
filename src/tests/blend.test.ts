import { describe, expect, it } from "vitest";
import { reallocateOilPair } from "../domain/blend";
import { defaultRecipe } from "../domain/schema";

describe("oil blend reallocation", () => {
  it("conserves total mass, overrides and untouched oils without mutation", () => {
    const oils = structuredClone(defaultRecipe.oils);
    oils[0].sap = 191;
    const changed = reallocateOilPair(oils, 0, 450.1);
    expect(changed.map((o) => o.grams)).toEqual([450.1, 249.9, 200, 100]);
    expect(changed[0].sap).toBe(191);
    expect(changed[2]).toBe(oils[2]);
    expect(oils[0].grams).toBe(400);
    expect(changed.reduce((s, o) => s + o.grams, 0)).toBe(1000);
  });
  it("clamps transfers without negatives and allows reviving a zero share", () => {
    const empty = reallocateOilPair(defaultRecipe.oils, 0, -1);
    expect(empty[0].grams).toBe(0);
    expect(empty[1].grams).toBe(700);
    expect(reallocateOilPair(empty, 0, 50)[0].grams).toBe(50);
    expect(reallocateOilPair(empty, 0, 1000)[1].grams).toBe(0);
  });
  it("retains fractional pair totals without displaying subtraction noise", () => {
    const oils = [
      { id: "olive", grams: 0.1, sap: null },
      { id: "lard", grams: 0.2, sap: null },
    ];
    expect(reallocateOilPair(oils, 0, 0.2).map((o) => o.grams)).toEqual([
      0.2, 0.1,
    ]);
    oils[0].grams = 100.125;
    oils[1].grams = 200.25;
    expect(reallocateOilPair(oils, 0, 150.1).map((o) => o.grams)).toEqual([
      150.1, 150.275,
    ]);
  });
  it("respects per-oil limits and rejects invalid edits", () => {
    const oils = [
      { id: "olive", grams: 90000, sap: null },
      { id: "lard", grams: 90000, sap: null },
    ];
    expect(reallocateOilPair(oils, 0, 0).map((o) => o.grams)).toEqual([
      80000, 100000,
    ]);
    expect(reallocateOilPair(oils, 0, 200000).map((o) => o.grams)).toEqual([
      100000, 80000,
    ]);
    expect(() => reallocateOilPair(oils, 1, 50)).toThrow();
    expect(() => reallocateOilPair(oils, 0, NaN)).toThrow();
  });
});
