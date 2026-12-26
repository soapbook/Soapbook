import { describe, expect, it } from "vitest";
import {
  makePlan,
  planCSV,
  planExperiments,
  plannerDesignDraftSchema,
} from "../domain/experiments";
import type { Design } from "../domain/experiments";
import { calculate, MODEL_VERSION } from "../domain/model";
import {
  defaultRecipe,
  freshWorkspace,
  qualitySchema,
  workspaceSchema,
} from "../domain/schema";
import { parseBackup } from "../domain/storage";
const design = (patch: Partial<Design> = {}): Design => ({
  factor: "discount",
  levels: [3, 5, 7],
  oilMass: 500,
  blocks: 3,
  seed: 42,
  donor: "olive",
  recipient: "shea",
  ...patch,
});
describe("controlled recipe experiments", () => {
  it("restores a temperature draft with a blank level and preserves the other entered values", () => {
    const draft = design({
      factor: "temperature",
      levels: [303.15, NaN, 323.15],
      temperatureEntries: [
        { value: 86, unit: "F" },
        { value: NaN, unit: "F" },
        { value: 50, unit: "C" },
      ],
      oilMass: 777,
    });
    const restored = plannerDesignDraftSchema.parse(
      JSON.parse(JSON.stringify(draft)),
    );
    expect(restored).toEqual({
      ...draft,
      temperatureEntries: [
        draft.temperatureEntries?.[0],
        undefined,
        draft.temperatureEntries?.[2],
      ],
    });
    expect(() => makePlan(defaultRecipe, restored)).toThrow(
      "Enter 2–5 distinct levels",
    );
    restored.levels[1] = 313.15;
    restored.temperatureEntries![1] = { value: 40, unit: "C" };
    expect(makePlan(defaultRecipe, restored)).toHaveLength(9);
  });
  it("scales oils and every mass additive while fixing recipe ratios and settings", () => {
    const source = {
      ...structuredClone(defaultRecipe),
      salt: 10,
      citric: 4,
      lactate: 20,
      fragrance: 3,
      glycerol: 40,
      glycerolConcentration: 95,
      sodiumCitrate: 16,
      sodiumGluconate: 8,
      citrateForm: "anhydrous" as const,
    };
    const runs = makePlan(source, design());
    expect(runs).toHaveLength(9);
    for (const run of runs) {
      const c = calculate(run.recipe);
      expect(c.totalOil).toBeCloseTo(500);
      expect(run.recipe.salt).toBe(5);
      expect(run.recipe.citric).toBe(2);
      expect(run.recipe.lactate).toBe(10);
      expect(run.recipe.fragrance).toBe(1.5);
      expect(run.recipe.glycerol).toBe(20);
      expect(run.recipe.glycerolConcentration).toBe(95);
      expect(run.recipe.sodiumCitrate).toBe(8);
      expect(run.recipe.sodiumGluconate).toBe(4);
      expect(run.recipe.citrateForm).toBe("anhydrous");
      expect(run.recipe.discount).toBe(run.level);
      expect(run.recipe.temperatureK).toBe(source.temperatureK);
      expect(run.recipe.purity).toBe(source.purity);
      expect(run.recipe.oils.map((o) => o.grams)).toEqual([200, 150, 100, 50]);
    }
    expect(source.oils[0].grams).toBe(400);
    runs[0].recipe.oils[0].grams = 99;
    expect(runs[1].recipe.oils[0].grams).toBe(200);
  });
  it("uses oil-mass dose bases for pre-made chelators, retaining form and coupled water", () => {
    for (const factor of ["sodiumCitrate", "sodiumGluconate"] as const) {
      for (const citrateForm of ["anhydrous", "dihydrate"] as const) {
        const source = {
          ...defaultRecipe,
          citric: 10,
          compensate: false,
          citrateForm,
          glycerol: 40,
          sodiumGluconate: 8,
        };
        const d = design({ factor, levels: [0, 0.5, 1], blocks: 2 });
        const runs = makePlan(source, d);
        const zero = calculate(runs.find((r) => r.level === 0)!.recipe);
        for (const run of runs) {
          expect(run.recipe[factor]).toBe((d.oilMass * run.level) / 100);
          expect(run.recipe.citrateForm).toBe(citrateForm);
          const calc = calculate(run.recipe);
          expect(calc.lye).toBe(zero.lye);
          expect(calc.water).toBe(zero.water);
          expect(calc.acidDemand).toBe(zero.acidDemand);
          const hydrateWater =
            factor === "sodiumCitrate" && citrateForm === "dihydrate"
              ? calc.citrateWater
              : 0;
          expect(calc.totalWater - zero.totalWater).toBeCloseTo(
            hydrateWater,
            10,
          );
        }
        const saved = planExperiments(
          runs,
          d,
          "Chelator QA",
          "Original protocol",
        );
        expect(saved.map((r) => r.recipe)).toEqual(
          runs.map((r, i) => ({ ...r.recipe, name: saved[i].recipe.name })),
        );
        expect(
          saved.every(
            (r) =>
              r.notes.includes("wash-water Ca/Mg") &&
              r.notes.includes("Original protocol"),
          ),
        ).toBe(true);
        expect(planCSV(runs, d)).toContain(factor);
        expect(source.sodiumGluconate).toBe(8);
      }
    }
  });
  it("recalculates alkali for each discount and water from concentration", () => {
    const runs = makePlan(defaultRecipe, design({ blocks: 1 })).sort(
      (a, b) => a.level - b.level,
    );
    const low = calculate(runs[0].recipe),
      high = calculate(runs[2].recipe);
    expect(low.lye).toBeGreaterThan(high.lye);
    expect(low.water / low.activeLye).toBeCloseTo(67 / 33);
    expect(high.water / high.activeLye).toBeCloseTo(67 / 33);
  });
  it("changes concentration without changing active alkali", () => {
    const runs = makePlan(
      defaultRecipe,
      design({ factor: "concentration", levels: [28, 33, 38], blocks: 1 }),
    );
    expect(new Set(runs.map((r) => calculate(r.recipe).lye)).size).toBe(1);
    expect(new Set(runs.map((r) => calculate(r.recipe).water)).size).toBe(3);
  });
  it("substitutes percentage points of total oils and retains supplier overrides", () => {
    const source = structuredClone(defaultRecipe);
    source.oils[0].sap = 191;
    const runs = makePlan(
      source,
      design({ factor: "replacement", levels: [0, 10, 40], blocks: 1 }),
    );
    const r = runs.find((r) => r.level === 10)!.recipe;
    expect(calculate(r).totalOil).toBeCloseTo(500);
    expect(r.oils.find((o) => o.id === "olive")).toEqual({
      id: "olive",
      grams: 150,
      sap: 191,
    });
    expect(r.oils.find((o) => o.id === "shea")).toEqual({
      id: "shea",
      grams: 50,
      sap: null,
    });
    expect(
      runs
        .find((r) => r.level === 40)!
        .recipe.oils.some((o) => o.id === "olive"),
    ).toBe(false);
    expect(source.oils[0].grams).toBe(400);
  });
  it("distributes replacement over duplicate source rows proportionally", () => {
    const source = structuredClone(defaultRecipe);
    source.oils = [
      { id: "olive", grams: 200, sap: 190 },
      { id: "olive", grams: 200, sap: 191 },
      { id: "coconut", grams: 600, sap: null },
    ];
    const r = makePlan(
      source,
      design({ factor: "replacement", levels: [0, 20], blocks: 1 }),
    ).find((r) => r.level === 20)!.recipe;
    expect(r.oils.filter((o) => o.id === "olive").map((o) => o.grams)).toEqual([
      50, 50,
    ]);
    expect(calculate(r).totalOil).toBeCloseTo(500);
  });
  it("puts every level once in every block and reproduces seeded order", () => {
    const runs = makePlan(defaultRecipe, design());
    expect(runs).toEqual(makePlan(defaultRecipe, design()));
    for (let block = 1; block <= 3; block++)
      expect(
        runs
          .filter((r) => r.block === block)
          .map((r) => r.level)
          .sort(),
      ).toEqual([3, 5, 7]);
    expect(runs.map((r) => r.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(runs.map((r) => r.level)).not.toEqual(
      makePlan(defaultRecipe, design({ seed: 43 })).map((r) => r.level),
    );
  });
  it("rejects manual alkali, duplicate levels, invalid ranges and excessive replacement", () => {
    expect(() =>
      makePlan({ ...defaultRecipe, lyeMode: "manual" }, design()),
    ).toThrow(/calculated alkali/);
    for (const patch of [
      { levels: [3, 3, 5] },
      { levels: [-2, 0, 3] },
      { levels: [3, NaN, 5] },
      { blocks: 1.5 },
      { seed: -1 },
      { oilMass: 0 },
    ])
      expect(() => makePlan(defaultRecipe, design(patch))).toThrow();
    expect(() =>
      makePlan(
        defaultRecipe,
        design({ factor: "replacement", levels: [0, 10, 41] }),
      ),
    ).toThrow(/only 40/);
    expect(() =>
      makePlan(
        defaultRecipe,
        design({ factor: "replacement", donor: "olive", recipient: "olive" }),
      ),
    ).toThrow(/different/);
  });
  it("saves independent snapshots with shared study provenance and empty measurement records", () => {
    const d = design(),
      runs = makePlan(defaultRecipe, d),
      exps = planExperiments(runs, d, "Trial", "Fixed humidity");
    expect(new Set(exps.map((e) => e.id)).size).toBe(9);
    expect(new Set(exps.map((e) => e.design!.studyId)).size).toBe(1);
    expect(exps[0].notes).toContain("Fixed humidity");
    expect(exps[0].quality).toEqual([]);
    expect(exps[0].measurements).toEqual([]);
    expect(exps.every((e) => e.modelVersion === MODEL_VERSION)).toBe(true);
    expect(exps.every((e) => e.projectId === null)).toBe(true);
    expect(exps[0].design?.order).toBe(1);
    const ws = { ...freshWorkspace(), experiments: exps };
    expect(parseBackup(JSON.stringify(ws))).toEqual(ws);
  });
  it("retains block and precise treatment labels when the study name is long", () => {
    const d = design({
      factor: "replacement",
      levels: [0, 12.345678901234567],
      blocks: 2,
    });
    const runs = makePlan(defaultRecipe, d);
    expect(
      `${"S".repeat(60)} · B1 · ${d.levels[1]}% of total oils`.length,
    ).toBeGreaterThan(100);
    const saved = planExperiments(runs, d, "S".repeat(60), "");
    for (const [i, batch] of saved.entries()) {
      expect(batch.recipe.name.length).toBeLessThanOrEqual(100);
      expect(batch.recipe.name).toContain(
        ` · B${runs[i].block} · ${runs[i].level}% of total oils`,
      );
    }
    expect(new Set(saved.map((batch) => batch.recipe.name)).size).toBe(4);
  });
  it("assigns every randomized run to one project and preserves existing records through backup", () => {
    const d = design({ blocks: 2 });
    const runs = makePlan(defaultRecipe, d);
    const originalRuns = structuredClone(runs);
    const existing = planExperiments(
      runs.slice(0, 1),
      d,
      "Earlier batch",
      "Keep these notes",
    )[0];
    existing.measurements = [
      { id: "reading", day: 7.125, mass: 650, note: "Same whole batch" },
    ];
    const project = {
      id: "water-study",
      name: "Water concentration study",
      notes: "Keep lot and conditioning records",
      created: "2026-10-24T12:00:00.000Z",
      updated: "2026-10-24T12:00:00.000Z",
    };
    const workspace = {
      ...freshWorkspace(),
      projects: [project],
      experiments: [existing],
    };
    const originalWorkspace = structuredClone(workspace);
    const saved = planExperiments(
      runs,
      d,
      "Project trial",
      "Fixed conditions",
      project.id,
    );
    const next = workspaceSchema.parse({
      ...workspace,
      experiments: [...saved, ...workspace.experiments],
    });
    expect(saved).toHaveLength(6);
    expect(saved.every((batch) => batch.projectId === project.id)).toBe(true);
    expect(saved.map((batch) => batch.design!.order)).toEqual(
      runs.map((run) => run.order),
    );
    expect(saved.map((batch) => batch.design!.block)).toEqual(
      runs.map((run) => run.block),
    );
    expect(new Set(saved.map((batch) => batch.design!.studyId)).size).toBe(1);
    expect(parseBackup(JSON.stringify(next))).toEqual(next);
    expect(next.experiments.at(-1)).toEqual(existing);
    expect(runs).toEqual(originalRuns);
    expect(workspace).toEqual(originalWorkspace);
  });
  it("rejects invalid destinations and refuses a plan whose project has disappeared", () => {
    const d = design({ blocks: 1 });
    const runs = makePlan(defaultRecipe, d);
    for (const id of ["", " ", "x".repeat(101)])
      expect(() => planExperiments(runs, d, "Trial", "", id)).toThrow();
    const workspace = freshWorkspace();
    const original = structuredClone(workspace);
    const planned = planExperiments(runs, d, "Trial", "", "removed-project");
    expect(
      workspaceSchema.safeParse({ ...workspace, experiments: planned }).success,
    ).toBe(false);
    expect(workspace).toEqual(original);
  });
  it("exports every run and recipe in a portable quoted CSV", () => {
    const d = design({ blocks: 1 }),
      csv = planCSV(makePlan(defaultRecipe, d), d);
    expect(csv.split("\r\n")).toHaveLength(4);
    expect(csv).toContain('"NaOH_reagent_g"');
    expect(csv).toContain('"model_version"');
    expect(csv).toContain(`"${MODEL_VERSION}"`);
    expect(csv).toContain('""oils""');
  });
  it("carries source applicability and the separate alkali and water bases into exported plans", () => {
    const d = design({
      factor: "temperature",
      levels: [303.15, 313.15],
      blocks: 1,
    });
    const runs = makePlan(
      { ...defaultRecipe, purity: 85, citric: 5, lactate: 12 },
      d,
    );
    const c = calculate(runs[0].recipe);
    const notes = planExperiments(runs, d, "Heat", "")[0].notes;
    const [header, row] = planCSV(runs, d).split("\r\n");
    for (const record of [notes, row]) {
      expect(record).toContain("hussaini2026 (Do not transfer, checked");
      expect(record).toContain("apparent activation energies");
    }
    expect(header).toContain(
      '"active_NaOH_g","acid_NaOH_demand_g","NaOH_available_for_oils_g","total_water_g"',
    );
    expect(
      row.endsWith(
        [c.activeLye, c.acidDemand, c.available, c.totalWater]
          .map((n) => `"${n}"`)
          .join(","),
      ),
    ).toBe(true);
  });
  it("preserves plan context and escapes spreadsheet formulas and CSV text", () => {
    const d = design({ blocks: 1 });
    const csv = planCSV(
      makePlan(defaultRecipe, d),
      d,
      '=HYPERLINK("example")',
      "Fixed water, geometry;\nsecond line",
    );
    expect(csv).toContain('"controls_and_hypothesis"');
    expect(csv).toContain('"\'=HYPERLINK(""example"")"');
    expect(csv).toContain('"Fixed water, geometry;\nsecond line"');
  });
});
describe("separate quality observations", () => {
  const observation = {
    id: "q",
    day: 28,
    metric: "penetration",
    value: 1.2,
    sample: "B1/bar1",
    method: "Fixed probe, load and dwell",
  };
  it("requires sample identity and a method, with measurement-specific ranges", () => {
    expect(qualitySchema.safeParse(observation).success).toBe(true);
    for (const change of [
      { sample: " " },
      { method: "" },
      { day: -1 },
      { value: Infinity },
      { metric: "ph", value: 15 },
      { metric: "loss", value: 101 },
    ])
      expect(
        qualitySchema.safeParse({ ...observation, ...change }).success,
      ).toBe(false);
    expect(
      qualitySchema.safeParse({
        ...observation,
        metric: "freeAlkali",
        value: 0,
      }).success,
    ).toBe(true);
  });
  it("upgrades older backups without altering drying observations or recipe", () => {
    const old = {
      ...freshWorkspace(),
      experiments: [
        {
          id: "old",
          created: "2026-09-27",
          recipe: defaultRecipe,
          notes: "original",
          measurements: [{ id: "m", day: 1, mass: 1400, note: "" }],
        },
      ],
    };
    const upgraded = parseBackup(JSON.stringify(old));
    expect(upgraded.experiments[0].quality).toEqual([]);
    expect(upgraded.experiments[0].measurements).toEqual(
      old.experiments[0].measurements,
    );
    expect(upgraded.experiments[0].recipe).toEqual(defaultRecipe);
    expect(workspaceSchema.safeParse(upgraded).success).toBe(true);
  });
});
