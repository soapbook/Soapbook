import { describe, it, expect } from "vitest";
import { oils } from "../data/oils";
import { otherIngredients } from "../data/ingredients";
import {
  ingredientUses,
  oilGuidance,
  otherGuidance,
} from "../data/ingredientGuidance";
import { research } from "../data/research";
import { sourceRights } from "../data/sourceRights";
import { ingredientUseResearch } from "../data/ingredientUseResearch";
import {
  browseIngredients,
  browseOils,
  ingredientSectionForFragment,
  ingredientSectionSchema,
  ingredientComparisonSchema,
  sortIngredientChoices,
  oilSearchMatch,
  ingredientSearchMatch,
} from "../domain/ingredientBrowse";
import { additiveTrials, oilTrial } from "../data/ingredientTrials";
import { factorEvidence } from "../data/evidence";
import { factors } from "../domain/experiments";
import { readTabState, writeTabState } from "../app/tabState";
import { referenceHref } from "../app/navigation";

describe("ingredient use guidance", () => {
  it("explains note matches, including queries spanning names and hidden details", () => {
    const olive = oils.find((oil) => oil.id === "olive")!;
    const sorbitol = otherIngredients.find((item) => item.id === "sorbitol")!;
    const edta = otherIngredients.find((item) => item.id === "edta")!;
    expect(oilSearchMatch(olive, "  ORANGE   SPOTS ")).toMatchObject({
      label: "Watch for",
      text: expect.stringMatching(/^Do not rely.*orange spots/),
    });
    expect(
      ingredientSearchMatch(sorbitol, "sorbitol mixed-polyol"),
    ).toMatchObject({
      label: "Watch for",
      text: expect.stringContaining("Mixed-polyol"),
    });
    expect(ingredientSearchMatch(edta, "edta 40%")).toMatchObject({
      label: "Watch for",
      text: expect.stringContaining("40%"),
    });
    expect(browseOils(oils, "probe-not-in-the-catalog")).toEqual([]);
    expect(oilSearchMatch(olive, "probe-not-in-the-catalog")).toBeNull();
    expect(oilSearchMatch(olive, "olive")).toBeNull();
    expect(ingredientSearchMatch(edta, "synthetic chelator")).toBeNull();
    expect(ingredientSearchMatch(sorbitol, " ")).toBeNull();
    const citrate = otherIngredients.find(
      (item) => item.id === "sodium-citrate",
    )!;
    expect(ingredientSearchMatch(citrate, "ca/mg")).toMatchObject({
      label: "Batch comparison idea",
      text: expect.stringContaining("Ca/Mg"),
    });
    expect(
      browseIngredients(otherIngredients, {
        query: "ca/mg",
        origin: "all",
        support: "all",
      }),
    ).toContain(citrate);
    expect(
      ingredientSearchMatch(citrate, "ca/mg")!.text.length,
    ).toBeLessThanOrEqual(242);
  });
  it("keeps batch ideas within supported planner pathways and scoped evidence", () => {
    expect(oilTrial.factor).toBe("replacement");
    for (const [id, trial] of Object.entries(additiveTrials)) {
      expect(otherIngredients.find((item) => item.id === id)?.support).toBe(
        "Formulation",
      );
      expect(factors[trial.factor]).toBeDefined();
      expect(trial.change.length).toBeGreaterThan(30);
      const evidence = factorEvidence[trial.factor];
      expect(evidence.controls).toMatch(/0%|zero dose/i);
      for (const sourceId of evidence.sources) {
        const source = research.find((entry) => entry.id === sourceId);
        expect(source, sourceId).toBeDefined();
        expect(source!.access).not.toBe("");
        expect(source!.status).not.toBe("Do not transfer");
      }
    }
    for (const item of otherIngredients.filter(
      (item) => item.support === "Reference only",
    ))
      expect(additiveTrials[item.id]).toBeUndefined();
  });
  it("opens bookmarked collections independently of a tab's saved section", () => {
    const url = new URL(
      referenceHref("?preview=local", "oils", "other-ingredients"),
      "https://example.test/tools/soapbook/",
    );
    expect(url.pathname).toBe("/tools/soapbook/");
    expect(url.searchParams.get("preview")).toBe("local");
    expect(ingredientSectionForFragment(url.hash)).toBe("additives");
    expect(ingredientSectionForFragment("#oil%2Dcomparison")).toBe("oils");
    expect(ingredientSectionForFragment("#additive-comparison")).toBe(
      "additives",
    );
    expect(ingredientSectionForFragment("#additive-picker")).toBe("additives");
    for (const hash of ["", "#processing-notes", "#unknown", "#%bad%fragment"])
      expect(ingredientSectionForFragment(hash)).toBeUndefined();
    expect(ingredientSectionSchema.safeParse("additives").success).toBe(true);
    expect(ingredientSectionSchema.safeParse("unknown").success).toBe(false);
  });
  it("preserves ordered additive choices per tab and recovers invalid selections", () => {
    const storage = () => {
      const values = new Map<string, string>();
      return {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => {
          values.set(key, value);
        },
      };
    };
    const first = storage();
    const second = storage();
    const fallback = ["sodium-citrate", "sodium-gluconate"];
    const key = "ingredients.selected";
    writeTabState(first, key, ["edta", "glycerol", "sodium-citrate"]);
    expect(
      readTabState(first, key, fallback, ingredientComparisonSchema),
    ).toEqual(["edta", "glycerol", "sodium-citrate"]);
    expect(
      readTabState(second, key, fallback, ingredientComparisonSchema),
    ).toEqual(fallback);
    for (const invalid of [
      ["edta", "edta"],
      ["unknown"],
      ["edta", "glycerol", "naoh", "sodium-citrate"],
      "edta",
    ]) {
      writeTabState(first, key, invalid);
      expect(
        readTabState(first, key, fallback, ingredientComparisonSchema),
      ).toEqual(fallback);
    }
    writeTabState(first, key, []);
    expect(
      readTabState(first, key, fallback, ingredientComparisonSchema),
    ).toEqual([]);
    const originalIds = otherIngredients.map((item) => item.id);
    const sorted = sortIngredientChoices(otherIngredients);
    expect(
      sorted.slice(0, 10).every((item) => item.support === "Formulation"),
    ).toBe(true);
    expect(
      sorted.slice(10).every((item) => item.support === "Reference only"),
    ).toBe(true);
    expect(otherIngredients.map((item) => item.id)).toEqual(originalIds);
  });
  it("covers every catalog ingredient with resolvable, scoped primary citations", () => {
    expect(Object.keys(oilGuidance).sort()).toEqual(
      oils.map((oil) => oil.id).sort(),
    );
    expect(Object.keys(otherGuidance).sort()).toEqual(
      otherIngredients.map((item) => item.id).sort(),
    );
    expect(new Set(research.map((source) => source.id)).size).toBe(
      research.length,
    );
    for (const guide of [
      ...Object.values(oilGuidance),
      ...Object.values(otherGuidance),
    ]) {
      expect(guide.uses.length).toBeGreaterThan(0);
      for (const use of guide.uses) expect(ingredientUses[use]).toBeDefined();
      expect(guide.evidence.length).toBeGreaterThan(30);
      for (const claim of [guide.why, guide.watch]) {
        expect(claim.text.length).toBeGreaterThan(30);
        expect(claim.sources.length).toBeGreaterThan(0);
        for (const id of claim.sources) {
          const source = research.find((entry) => entry.id === id);
          expect(source, id).toBeDefined();
          expect(source!.status).not.toBe("Do not transfer");
          expect(new URL(source!.url).protocol).toBe("https:");
          expect(source!.access.length).toBeGreaterThan(20);
          expect(source!.limitations.length).toBeGreaterThan(20);
        }
      }
    }
    for (const source of ingredientUseResearch) {
      expect(sourceRights(source.id).reviewed).toBe("2026-10-09");
      expect(sourceRights(source.id).status).toBe(
        "Original analysis and links only",
      );
    }
  });
  it("intersects use cases with search and material filters without changing catalogs", () => {
    const originals = JSON.stringify({ oils, otherIngredients });
    expect(
      browseIngredients(otherIngredients, {
        query: "",
        origin: "derived",
        support: "Formulation",
        use: "hardWater",
      })
        .map((item) => item.id)
        .sort(),
    ).toEqual(["citric-acid", "sodium-citrate", "sodium-gluconate"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "",
        origin: "synthetic",
        support: "Reference only",
        use: "oxidation",
        family: "antioxidants",
      }).map((item) => item.id),
    ).toEqual(["bht"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "mixed polyol",
        origin: "all",
        support: "all",
        use: "moisture",
      }).map((item) => item.id),
    ).toEqual(["sorbitol"]);
    expect(
      browseIngredients(otherIngredients, {
        query: "",
        origin: "all",
        support: "Formulation",
        use: "syndet",
      }),
    ).toEqual([]);
    expect(browseOils(oils, "orange spots").map((oil) => oil.id)).toEqual([
      "olive",
    ]);
    expect(
      browseOils(oils, "", "lather")
        .map((oil) => oil.id)
        .sort(),
    ).toEqual(["babassu", "castor", "coconut", "palm-kernel"]);
    expect(browseOils(oils, "rendered", "lather")).toEqual([]);
    expect(JSON.stringify({ oils, otherIngredients })).toBe(originals);
  });
});
