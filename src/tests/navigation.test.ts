import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  pages,
  matchesPageSearch,
  readViewLocation,
  viewHref,
  referenceHref,
  fragmentAnchor,
  projectScope,
  scopeProjectId,
  normalizeProjectScope,
} from "../app/navigation";
import { browseGlossary } from "../domain/glossary";
import {
  editorTab,
  dryingDraft,
  readTabState,
  studyReadingDraft,
  tabText,
  timelineHours,
  writeTabState,
} from "../app/tabState";

function tabStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
}

describe("tab locations and browsing settings", () => {
  it("preserves the age of study masses when another day is selected or the tab reloads", () => {
    const store = tabStorage();
    const masses: [string, string][] = [["run-1", "422.4"]];
    const fallback = { day: 1, massDay: null, masses: [] };

    writeTabState(store, "study", { day: 7, masses });
    expect(readTabState(store, "study", fallback, studyReadingDraft)).toEqual({
      day: 7,
      massDay: 7,
      masses,
    });

    writeTabState(store, "study", { day: 14, massDay: 7, masses });
    expect(readTabState(store, "study", fallback, studyReadingDraft)).toEqual({
      day: 14,
      massDay: 7,
      masses,
    });

    writeTabState(store, "study", { day: null, masses });
    expect(readTabState(store, "study", fallback, studyReadingDraft)).toEqual({
      day: null,
      massDay: null,
      masses,
    });
  });
  it("finds pages by all search words, independent of order and spacing", () => {
    expect(matchesPageSearch("notebook", "Observe", "batch measurements")).toBe(
      true,
    );
    expect(
      matchesPageSearch("notebook", "Observe", "  MEASUREMENTS   batch  "),
    ).toBe(true);
    expect(matchesPageSearch("planner", "Observe", "observe trials")).toBe(
      true,
    );
    expect(matchesPageSearch("model", "Reference", "works model")).toBe(true);
    expect(matchesPageSearch("notebook", "Observe", "batch prices")).toBe(
      false,
    );
    for (const page of pages) {
      expect(matchesPageSearch(page, "", " ")).toBe(true);
      expect(matchesPageSearch(page, "", "zzzz")).toBe(false);
    }
  });
  it("distinguishes project IDs from filter choices and restores legacy scopes", () => {
    const ids = ["all", "none", "project:all", "ordinary"];
    for (const id of ids) {
      const scope = projectScope(id);
      expect(scopeProjectId(scope)).toBe(id);
      expect(normalizeProjectScope(scope, ids)).toBe(scope);
      expect(readViewLocation(viewHref("", "notebook", scope)).projectId).toBe(
        scope,
      );
    }
    expect(normalizeProjectScope("all", ids)).toBe("all");
    expect(normalizeProjectScope("none", ids)).toBe("none");
    expect(normalizeProjectScope("ordinary", ids)).toBe(
      projectScope("ordinary"),
    );
  });
  it("selects lessons and ingredient collections in place while keeping real anchors", () => {
    for (const lesson of ["basics", "recipe", "numbers", "record", "compare"])
      expect(fragmentAnchor("learn", `#learn-${lesson}`)).toBe("");
    expect(fragmentAnchor("learn", "#learn%2Drecipe")).toBe("");
    for (const collection of ["oil-comparison", "other-ingredients"])
      expect(fragmentAnchor("oils", `#${collection}`)).toBe("");
    for (const section of [
      "additive-picker",
      "additive-comparison",
      "processing-notes",
    ])
      expect(fragmentAnchor("oils", `#${section}`)).toBe(section);
    expect(fragmentAnchor("manual", "#manual-making")).toBe("manual-making");
    expect(fragmentAnchor("glossary", "#lye-discount")).toBe("lye-discount");
    expect(fragmentAnchor("learn", "#main-content")).toBe("main-content");
    expect(fragmentAnchor("manual", "#oil-comparison")).toBe("oil-comparison");
    expect(fragmentAnchor("learn", "#%E0%A4%A")).toBe("");
    expect(fragmentAnchor("learn", "")).toBe("");
  });
  it("keeps glossary definitions addressable and finds familiar aliases", () => {
    const href = referenceHref(
      "?preview=local&project=old",
      "glossary",
      "lye-discount",
    );
    const url = new URL(href, "https://example.test/tools/soapbook/");
    expect(readViewLocation(url.search).page).toBe("glossary");
    expect(url.pathname).toBe("/tools/soapbook/");
    expect(url.hash).toBe("#lye-discount");
    expect(url.searchParams.get("project")).toBeNull();
    expect(url.searchParams.get("preview")).toBe("local");
    expect(browseGlossary("SUPERFAT").map((term) => term.id)).toContain(
      "lye-discount",
    );
    expect(browseGlossary("NaOH purity").map((term) => term.id)).toContain(
      "naoh-purity",
    );
    expect(
      browseGlossary("no matching definition", "sap").map((term) => term.id),
    ).toEqual(["sap"]);
    expect(browseGlossary("no matching definition", "missing")).toEqual([]);
    expect(referenceHref("", "glossary", "space # term")).toBe(
      "?page=glossary#space%20%23%20term",
    );
  });
  it("round-trips all views and project scopes without changing unrelated query parameters", () => {
    for (const page of pages) {
      const href = viewHref(
        "?preview=local&project=old",
        page,
        "project / one",
      );
      expect(new URLSearchParams(href).get("preview")).toBe("local");
      expect(readViewLocation(href)).toEqual({
        page,
        projectId:
          page === "recipes" || page === "notebook"
            ? "project / one"
            : undefined,
      });
      expect(href).not.toContain("#");
    }
    expect(readViewLocation(viewHref("?project=old", "recipes"))).toEqual({
      page: "recipes",
      projectId: undefined,
    });
  });
  it("falls back for unknown views, unsupported scopes and oversized IDs", () => {
    expect(readViewLocation("")).toEqual({
      page: "workbench",
      projectId: undefined,
    });
    expect(readViewLocation("?page=toString&project=one")).toEqual({
      page: "workbench",
      projectId: undefined,
    });
    expect(
      readViewLocation(`?page=notebook&project=${"x".repeat(201)}`),
    ).toEqual({ page: "notebook", projectId: undefined });
    expect(readViewLocation("?page=manual&project=one")).toEqual({
      page: "manual",
      projectId: undefined,
    });
  });
  it("round-trips the notebook study with its project and clears it on other pages", () => {
    const href = viewHref("?preview=local", "notebook", "none", "trial / A");
    expect(readViewLocation(href)).toEqual({
      page: "notebook",
      projectId: "none",
      studyId: "trial / A",
    });
    expect(
      new URLSearchParams(viewHref(href, "recipes")).get("study"),
    ).toBeNull();
    expect(
      readViewLocation("?page=recipes&study=trial").studyId,
    ).toBeUndefined();
    expect(
      readViewLocation(`?page=notebook&study=${"x".repeat(201)}`).studyId,
    ).toBeUndefined();
  });
  it("round-trips a drying correction with an intentionally cleared day", () => {
    const store = tabStorage();
    const draft = {
      day: null,
      mass: 435.3,
      note: "Try again",
      editing: "m-1",
      original: { day: 7, mass: 435, note: "" },
    };
    writeTabState(store, "drying", draft);
    expect(
      readTabState(store, "drying", { ...draft, day: 1 }, dryingDraft),
    ).toEqual(draft);
  });
  it("keeps two tabs' settings independent and restores explicit empty selections", () => {
    const first = tabStorage(),
      second = tabStorage();
    writeTabState(first, "query", "curing");
    writeTabState(second, "query", "alkali");
    expect(readTabState(first, "query", "", tabText)).toBe("curing");
    expect(readTabState(second, "query", "", tabText)).toBe("alkali");
    writeTabState(first, "oils", []);
    expect(
      readTabState(first, "oils", ["olive"], z.array(z.string()).max(4)),
    ).toEqual([]);
    expect(
      readTabState(second, "oils", ["olive"], z.array(z.string()).max(4)),
    ).toEqual(["olive"]);
  });
  it("rejects malformed or out-of-range cached settings without erasing the stored value", () => {
    const store = tabStorage();
    for (const raw of ["{", '"999"', "-1", "null", "1345"]) {
      store.setItem("hours", raw);
      expect(readTabState(store, "hours", 672, timelineHours)).toBe(672);
      expect(store.getItem("hours")).toBe(raw);
    }
    writeTabState(store, "editor", "Unknown");
    expect(readTabState(store, "editor", "Oils & alkali", editorTab)).toBe(
      "Oils & alkali",
    );
    writeTabState(store, "hours", 0);
    expect(readTabState(store, "hours", 672, timelineHours)).toBe(0);
    writeTabState(store, "hours", 672);
    expect(readTabState(store, "hours", 24, timelineHours.max(72))).toBe(24);
  });
  it("continues with defaults when tab storage is restricted or full", () => {
    const blocked = {
      getItem: () => {
        throw new Error("unavailable");
      },
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(readTabState(blocked, "query", "", tabText)).toBe("");
    expect(writeTabState(blocked, "query", "curing")).toBe(false);
  });
});
