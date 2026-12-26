import { describe, it, expect } from "vitest";
import { makePlan, planCSV, planExperiments } from "../domain/experiments";
import type { Design } from "../domain/experiments";
import { calculate, inventory } from "../domain/model";
import {
  defaultRecipe,
  freshWorkspace,
  qualitySchema,
  workspaceSchema,
} from "../domain/schema";
import { parseBackup, serializeBackup } from "../domain/storage";
import { research, researchReviewDates } from "../data/research";
import { lyeConcentrationBasis } from "../data/glossary";
import { factorEvidence, evidenceThemes } from "../data/evidence";
import { sourceRights } from "../data/sourceRights";

const design = (factor: Design["factor"]): Design => ({
  factor,
  levels: [0, 0.5, 1],
  oilMass: 500,
  blocks: 2,
  seed: 73,
  donor: "olive",
  recipient: "shea",
});

describe("research-informed additive comparisons", () => {
  it("varies NaCl as percent of oils while fixing oil, alkali, water and other additives", () => {
    const base = { ...defaultRecipe, salt: 24, lactate: 10, citric: 2 };
    const runs = makePlan(base, design("salt"));
    const control = calculate(runs.find((r) => r.level === 0)!.recipe);
    for (const run of runs) {
      const c = calculate(run.recipe);
      expect(c.totalOil).toBe(500);
      expect(run.recipe.salt).toBe(run.level * 5);
      expect(run.recipe.lactate).toBe(5);
      expect(run.recipe.citric).toBe(1);
      expect(c.lye).toBe(control.lye);
      expect(c.water).toBe(control.water);
      expect(c.initialMass - control.initialMass).toBeCloseTo(
        run.recipe.salt,
        8,
      );
      const end = inventory(c, 672);
      expect(end.mass + end.evaporated).toBeCloseTo(c.initialMass, 8);
    }
    expect(base.salt).toBe(24);
  });
  it.each(["anhydrous", "monohydrate"] as const)(
    "compensates %s acid without changing available alkali for oils",
    (acidForm) => {
      const runs = makePlan(
        { ...defaultRecipe, acidForm, purity: 93 },
        design("citric"),
      );
      const control = calculate(runs.find((r) => r.level === 0)!.recipe);
      for (const run of runs) {
        const c = calculate(run.recipe);
        expect(run.recipe.citric).toBe(run.level * 5);
        expect(c.available).toBeCloseTo(control.available, 9);
        expect(c.limit).toBeCloseTo(control.limit, 9);
        expect(c.water / c.activeLye).toBeCloseTo(67 / 33, 10);
        if (run.level > 0) {
          expect(c.lye).toBeGreaterThan(control.lye);
          expect(c.water).toBeGreaterThan(control.water);
          expect(c.citrate).toBeGreaterThan(0);
        }
        const p = inventory(c, 168);
        expect(p.mass + p.evaporated).toBeCloseTo(c.initialMass, 8);
      }
    },
  );
  it("rejects an uncompensated citrate design instead of changing the intended oil discount", () => {
    expect(() =>
      makePlan({ ...defaultRecipe, compensate: false }, design("citric")),
    ).toThrow(/compensation/);
    expect(() =>
      makePlan(defaultRecipe, { ...design("salt"), levels: [0, 1, 6] }),
    ).toThrow(/0–5/);
  });
  it("preserves the evidence and dependent-input context in saved and exported plans", () => {
    const d = design("citric"),
      runs = makePlan(defaultRecipe, d);
    const records = planExperiments(runs, d, "Acid trial", "Lab SOP A");
    expect(records[0].notes).toContain("coupled recipe treatment");
    expect(records[0].notes).toContain("https://www.soapguild.org/");
    const csv = planCSV(runs, d, "Acid trial", "Lab SOP A");
    expect(csv).toContain('"research_sources"');
    expect(csv).toContain("Compensating alkali");
    expect(csv).toContain('""citric""');
    expect(
      parseBackup(
        serializeBackup({ ...freshWorkspace(), experiments: records }),
      ).experiments,
    ).toEqual(records);
  });
});

describe("measurement meaning and research provenance", () => {
  const observation = {
    id: "a",
    day: 28,
    value: 0.1,
    sample: "bar-A",
    method: "Lab SOP; stated conditions",
  };
  it("round-trips distinct force, drying loss and alkali reporting bases without converting them", () => {
    const quality = (
      ["force", "dryingLoss", "freeAlkali", "freeAlkaliNa2O"] as const
    ).map((metric, i) =>
      qualitySchema.parse({ ...observation, id: String(i), metric }),
    );
    const w = workspaceSchema.parse({
      ...freshWorkspace(),
      experiments: [
        {
          id: "e",
          created: "2026-09-27",
          recipe: defaultRecipe,
          notes: "",
          measurements: [],
          quality,
        },
      ],
    });
    expect(parseBackup(serializeBackup(w)).experiments[0].quality).toEqual(
      quality,
    );
    expect(parseBackup(serializeBackup(w)).experiments[0].measurements).toEqual(
      [],
    );
  });
  it("rejects impossible percent losses and invalid forces while retaining legacy records", () => {
    for (const metric of ["dryingLoss", "freeAlkaliNa2O"])
      expect(
        qualitySchema.safeParse({ ...observation, metric, value: 100.01 })
          .success,
      ).toBe(false);
    for (const value of [NaN, Infinity, -1])
      expect(
        qualitySchema.safeParse({ ...observation, metric: "force", value })
          .success,
      ).toBe(false);
    expect(
      qualitySchema.parse({ ...observation, metric: "penetration" }).metric,
    ).toBe("penetration");
  });
  it("keeps cited research IDs unique and resolves all decision and plan references", () => {
    const ids = research.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    const dois = research.flatMap((s) => (s.doi ? [s.doi.toLowerCase()] : []));
    expect(new Set(dois).size).toBe(dois.length);
    for (const group of [...evidenceThemes, ...Object.values(factorEvidence)])
      for (const id of group.sources) expect(ids).toContain(id);
    for (const s of research) {
      expect(new URL(s.url).protocol).toBe("https:");
      expect(s.access.length).toBeGreaterThan(10);
      expect(s.limitations.length).toBeGreaterThan(10);
      for (const field of [
        "finding",
        "methods",
        "limitations",
        "implication",
      ] as const) {
        expect(s[field].trim().length, `${s.id}.${field}`).toBeGreaterThan(10);
      }
      for (const field of [
        "title",
        "authors",
        "publication",
        "topic",
        "type",
        "status",
      ] as const)
        expect(s[field].trim().length, `${s.id}.${field}`).toBeGreaterThan(0);
      if (s.reviewed) expect(s.reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const link of s.related ?? []) {
        expect(new URL(link.url).protocol).toBe("https:");
        expect(link.label.length).toBeGreaterThan(0);
      }
    }
  });
  it("exports a chronological review history covering every dated appraisal", () => {
    expect(researchReviewDates).toEqual(
      [...new Set(researchReviewDates)].sort(),
    );
    expect(researchReviewDates).toContain("2026-09-27");
    expect(researchReviewDates).toContain("2026-11-03");
    for (const source of research) {
      if (source.reviewed)
        expect(researchReviewDates, source.id).toContain(source.reviewed);
    }
  });
  it("keeps the calibration candidate's units distinct from the recipe's active NaOH basis", () => {
    const source = research.find((s) => s.id === "jaravelez2025")!;
    expect(source.limitations).toContain("% w/v");
    expect(source.limitations).toContain(lyeConcentrationBasis);
    expect(lyeConcentrationBasis).toContain("active NaOH and added lye water");
    expect(source.status).toBe("Calibration candidate");
    const d = { ...design("concentration"), levels: [28, 33] };
    const runs = makePlan({ ...defaultRecipe, purity: 90 }, d);
    const batches = planExperiments(runs, d, "Water series", "");
    for (const batch of batches) {
      expect(batch.notes).toContain(lyeConcentrationBasis);
      expect(batch.notes).toContain(source.url);
    }
    expect(planCSV(runs, d)).toContain(lyeConcentrationBasis);
  });
  it("keeps Codex PDF rights tied to the reviewed editions", () => {
    const standard = research.find((source) => source.id === "codex210")!;
    expect(standard.year).toBe(2026);
    expect(standard.reviewed).toBe("2026-11-26");
    expect(standard.access).toContain("Table A2");
    expect(standard.implication).toContain(
      "Five entries retain the 2015 citation",
    );
    for (const id of ["codex210", "codex33", "codex211"]) {
      expect(sourceRights(id).status).toContain("CC BY-NC 4.0");
    }
    for (const id of ["codex210-2015", "codexshea", "jecfacastor"]) {
      expect(sourceRights(id).status).toBe(
        "Selected factual inputs and citation",
      );
    }
  });
  it("records source-backed first-aid distinctions for dry solid and clothing contact", () => {
    const source = research.find((entry) => entry.id === "nioshnaoh")!;
    expect(source.reviewed).toBe("2026-10-14");
    expect(source.finding).toContain(
      "dusting solid chemical off skin before flushing",
    );
    expect(source.finding).toContain(
      "removing clothing penetrated by chemical",
    );
  });
  it("does not redate earlier rights checks when new appraisals are added", () => {
    expect(sourceRights("zayed2024").reviewed).toBe("2026-09-28");
    expect(sourceRights("iso456").reviewed).toBe("2026-09-28");
    for (const id of ["lusiak2024", "ezaki1957", "greenspan1977"])
      expect(sourceRights(id).reviewed).toBe("2026-10-07");
    expect(sourceRights("ezaki1957").status).toBe(
      "Reproduction permission not verified",
    );
  });
});
