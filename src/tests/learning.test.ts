import { describe, expect, it } from "vitest";
import { calculate, endpoint } from "../domain/model";
import { defaultRecipe, recipeSchema } from "../domain/schema";
import {
  defaultPractice,
  learningLesson,
  lessonFromFragment,
  practiceRecipe,
  practiceSchema,
} from "../domain/learning";
import { readTabState, writeTabState } from "../app/tabState";
import { readViewLocation, referenceHref } from "../app/navigation";

describe("isolated learning examples", () => {
  it("builds valid fresh recipes without changing defaults or teaching settings", () => {
    const settings = structuredClone(defaultPractice);
    const originalRecipe = structuredClone(defaultRecipe);
    const first = practiceRecipe(settings);
    expect(recipeSchema.safeParse(first).success).toBe(true);
    expect(first.purity).toBe(100);
    expect(first.lyeMode).toBe("calculated");
    const calc = calculate(first);
    expect(calc.totalOil).toBe(500);
    expect(calc.initialMass).toBeCloseTo(500 + calc.lye + calc.water);
    const end = endpoint(calc);
    expect(end.mass + end.evaporated).toBeCloseTo(calc.initialMass);
    first.oils[0].grams = 1;
    expect(practiceRecipe(settings).oils[0].grams).toBe(400);
    expect(settings).toEqual(defaultPractice);
    expect(defaultRecipe).toEqual(originalRecipe);
  });

  it("scales all teaching amounts together", () => {
    const one = calculate(practiceRecipe(defaultPractice));
    const two = calculate(
      practiceRecipe({ ...defaultPractice, oilMass: 1000 }),
    );
    for (const key of ["totalOil", "lye", "water", "initialMass"] as const) {
      expect(two[key]).toBeCloseTo(2 * one[key]);
    }
    expect(two.limit).toBeCloseTo(one.limit);
  });

  it("recalculates alkali for an oil substitution while retaining total oil mass", () => {
    const olive = calculate(
      practiceRecipe({ ...defaultPractice, coconutPercent: 0 }),
    );
    const blend = calculate(
      practiceRecipe({ ...defaultPractice, coconutPercent: 40 }),
    );
    expect(blend.totalOil).toBe(olive.totalOil);
    expect(blend.lye).toBeGreaterThan(olive.lye);
    expect(blend.water).toBeGreaterThan(olive.water);
  });

  it("separates concentration changes from discount changes", () => {
    const original = calculate(practiceRecipe(defaultPractice));
    const concentrated = calculate(
      practiceRecipe({ ...defaultPractice, concentration: 40 }),
    );
    expect(concentrated.lye).toBe(original.lye);
    expect(concentrated.water).toBeLessThan(original.water);
    expect(endpoint(concentrated).soap).toBe(endpoint(original).soap);
    const discounted = calculate(
      practiceRecipe({ ...defaultPractice, discount: 10 }),
    );
    expect(discounted.lye).toBeCloseTo(original.demand * 0.9);
    expect(discounted.lye).toBeLessThan(original.lye);
    expect(endpoint(discounted).residualOil).toBeGreaterThan(
      endpoint(original).residualOil,
    );
  });

  it("rejects invalid practice caches without replacing stored bytes", () => {
    for (const bad of [
      { ...defaultPractice, oilMass: 0 },
      { ...defaultPractice, coconutPercent: 101 },
      { ...defaultPractice, discount: -5 },
      { ...defaultPractice, concentration: 0 },
      { ...defaultPractice, oilMass: Infinity },
      { ...defaultPractice, oilMass: "500" },
    ]) {
      expect(practiceSchema.safeParse(bad).success).toBe(false);
      const raw = JSON.stringify(bad);
      const cache = {
        getItem: () => raw,
        setItem: () => {
          throw new Error("must not write on read");
        },
      };
      expect(
        readTabState(cache, "practice", defaultPractice, practiceSchema),
      ).toEqual(defaultPractice);
      expect(cache.getItem()).toBe(raw);
      expect(
        readTabState(cache, "baseline", null, practiceSchema.nullable()),
      ).toBeNull();
    }
  });

  it("keeps a pinned practice baseline and another tab independent", () => {
    const valuesA = new Map<string, string>();
    const valuesB = new Map<string, string>();
    const storage = (values: Map<string, string>) => ({
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => {
        values.set(key, value);
      },
    });
    const a = storage(valuesA),
      b = storage(valuesB);
    writeTabState(a, "practice", defaultPractice);
    writeTabState(a, "baseline", { ...defaultPractice });
    writeTabState(a, "practice", { ...defaultPractice, concentration: 40 });
    expect(
      readTabState(a, "baseline", null, practiceSchema.nullable()),
    ).toEqual(defaultPractice);
    expect(
      readTabState(a, "practice", defaultPractice, practiceSchema)
        .concentration,
    ).toBe(40);
    expect(
      readTabState(b, "practice", defaultPractice, practiceSchema)
        .concentration,
    ).toBe(33);
    expect(
      readTabState(b, "baseline", null, practiceSchema.nullable()),
    ).toBeNull();
  });

  it("makes every lesson link reloadable under a subdirectory", () => {
    for (const lesson of learningLesson.options) {
      const url = new URL(
        referenceHref("?preview=local", "learn", `learn-${lesson}`),
        "https://example.test/tools/soapbook/",
      );
      expect(readViewLocation(url.search).page).toBe("learn");
      expect(lessonFromFragment(url.hash)).toBe(lesson);
      expect(url.pathname).toBe("/tools/soapbook/");
      expect(url.searchParams.get("preview")).toBe("local");
    }
    expect(lessonFromFragment("#learn-%72ecipe")).toBe("recipe");
    expect(lessonFromFragment("#learn-missing")).toBeUndefined();
    expect(lessonFromFragment("#learn-%E0%A4%A")).toBeUndefined();
  });
});
