import { describe, expect, it } from "vitest";
import {
  fromKelvin,
  toKelvin,
  formatTemperature,
  preferencesSchema,
  defaultPreferences,
  temperatureInputValue,
} from "../domain/preferences";
import { freshWorkspace, defaultRecipe, recipeSchema } from "../domain/schema";
import { serializeBackup, parseBackup } from "../domain/storage";
import { makePlan, planExperiments } from "../domain/experiments";
import { createSavedRecipe } from "../domain/recipes";
import { calculate } from "../domain/model";

describe("temperature units and preference persistence", () => {
  it("converts fixed reference points in both directions", () => {
    expect(fromKelvin(273.15, "F")).toBe(32);
    expect(fromKelvin(373.15, "F")).toBe(212);
    expect(fromKelvin(273.15, "K")).toBe(273.15);
    expect(fromKelvin(233.15, "F")).toBeCloseTo(-40, 12);
    expect(formatTemperature(233.15, ["F"])).toBe("-40\u00a0°F");
    expect(toKelvin(59, "F")).toBe(288.15);
    expect(toKelvin(288.15, "K")).toBeCloseTo(288.15, 10);
    for (const unit of ["C", "F", "K"] as const)
      for (const c of [278.15, 288.15, 295.88, 313.15, 343.15, 368.15])
        expect(toKelvin(fromKelvin(c, unit), unit)).toBeCloseTo(c, 10);
  });
  it("formats multiple units in chosen order with correct Kelvin notation", () => {
    expect(formatTemperature(288.15, ["C", "F", "K"])).toBe(
      "15\u00a0°C · 59\u00a0°F · 288.15\u00a0K",
    );
    expect(formatTemperature(313.15, ["F", "K"])).toBe(
      "104\u00a0°F · 313.15\u00a0K",
    );
    expect(formatTemperature(NaN, ["C"])).toBe("—\u00a0°C");
  });
  it("rejects empty, duplicate, unknown, or malformed selections", () => {
    for (const units of [[], ["C", "C"], ["R"], ["F", "K", "C", "F"]])
      expect(
        preferencesSchema.safeParse({
          ...defaultPreferences,
          temperatureUnits: units,
        }).success,
      ).toBe(false);
    expect(
      preferencesSchema.safeParse({ ...defaultPreferences, largerText: "yes" })
        .success,
    ).toBe(false);
  });
  it("round-trips preferences without changing chemistry", () => {
    const workspace = freshWorkspace();
    const { preferences: _, ...legacy } = workspace;
    const restored = parseBackup(JSON.stringify(legacy));
    expect(restored.preferences).toEqual(defaultPreferences);
    expect(restored.recipe).toEqual(legacy.recipe);
    const changed = {
      ...workspace,
      preferences: {
        temperatureUnits: ["F", "K", "C"] as const,
        theme: "dark" as const,
        largerText: true,
        reduceMotion: "enabled" as const,
      },
    };
    const stored = parseBackup(
      serializeBackup({
        ...changed,
        preferences: {
          ...changed.preferences,
          temperatureUnits: [...changed.preferences.temperatureUnits],
        },
      }),
    );
    expect(stored.preferences).toEqual(changed.preferences);
    expect(stored.recipe).toEqual(workspace.recipe);
    expect(calculate(stored.recipe)).toEqual(calculate(workspace.recipe));
  });
});

it("preserves the entered number through unit changes, snapshots and backups", () => {
  const entry = { value: 83.123456789, unit: "F" as const };
  const recipe = {
    ...defaultRecipe,
    temperatureK: toKelvin(entry.value, entry.unit),
    temperatureEntry: entry,
  };
  for (const unit of ["C", "K", "F"] as const)
    temperatureInputValue(recipe.temperatureK, unit, entry);
  expect(temperatureInputValue(recipe.temperatureK, "F", entry)).toBe(
    entry.value,
  );
  expect(formatTemperature(recipe.temperatureK, ["F", "K"], entry)).toMatch(
    /^83.123456789/,
  );
  const saved = createSavedRecipe(recipe);
  const stored = parseBackup(
    serializeBackup({ ...freshWorkspace(), recipe, recipes: [saved] }),
  );
  expect(stored.recipes[0].recipe.temperatureEntry).toEqual(entry);
  expect(stored.recipe.temperatureK).toBe(recipe.temperatureK);
  expect(recipeSchema.safeParse({ ...recipe, temperatureK: 320 }).success).toBe(
    false,
  );
});
it("keeps original Fahrenheit plan levels in saved recipes and readable names", () => {
  const entries = [83.1, 104, 122].map((value) => ({
    value,
    unit: "F" as const,
  }));
  const design = {
    factor: "temperature" as const,
    levels: entries.map((e) => toKelvin(e.value, e.unit)),
    temperatureEntries: entries,
    oilMass: 500,
    blocks: 1,
    seed: 3,
    donor: "olive",
    recipient: "shea",
  };
  const runs = makePlan(defaultRecipe, design);
  for (const run of runs)
    expect(run.recipe.temperatureK).toBe(
      toKelvin(run.recipe.temperatureEntry!.value, "F"),
    );
  const batches = planExperiments(runs, design, "Temperature test", "");
  expect(batches.some((e) => e.recipe.name.includes("83.1\u00a0°F"))).toBe(
    true,
  );
  expect(batches.every((e) => e.design!.unit === "K")).toBe(true);
  expect(
    parseBackup(serializeBackup({ ...freshWorkspace(), experiments: batches }))
      .experiments,
  ).toEqual(batches);
});
it("converts existing Celsius records once instead of interpreting them as Kelvin", () => {
  const { temperatureK: _, ambientK: __, ...rest } = defaultRecipe;
  const oldRecipe = { ...rest, temperature: 40, ambient: 22 };
  const restored = parseBackup(
    JSON.stringify({
      version: 1,
      recipe: oldRecipe,
      baseline: oldRecipe,
      experiments: [],
    }),
  );
  expect(restored.version).toBe(2);
  expect(restored.recipe.temperatureK).toBe(313.15);
  expect(restored.recipe.temperatureEntry).toEqual({ value: 40, unit: "C" });
  expect(restored.baseline!.ambientK).toBe(295.15);
  expect(serializeBackup(restored)).not.toContain('"temperature":');
});

it("validates themes and supplies Auto for existing preferences", () => {
  for (const theme of ["light", "dark", "auto"]) {
    const workspace = freshWorkspace();
    workspace.preferences = preferencesSchema.parse({
      ...defaultPreferences,
      theme,
    });
    expect(parseBackup(serializeBackup(workspace)).preferences.theme).toBe(
      theme,
    );
  }
  expect(
    preferencesSchema.safeParse({ ...defaultPreferences, theme: "sepia" })
      .success,
  ).toBe(false);
  const { theme: _, ...existing } = defaultPreferences;
  expect(preferencesSchema.parse(existing).theme).toBe("auto");
});
