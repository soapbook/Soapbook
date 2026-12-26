import { describe, it, expect } from "vitest";
import { browseResearch, citationLabel } from "../domain/researchBrowse";
import type { ResearchSort } from "../domain/researchBrowse";
import { research } from "../data/research";
import { evidenceThemes } from "../data/evidence";
import { researchExpansion } from "../data/researchExpansion";

const all = {
  query: "",
  topic: "All research",
  use: "all",
  sort: "catalog",
} as const;

describe("research browsing", () => {
  it("matches separate words across citation and appraisal fields, including review scope", () => {
    expect(
      browseResearch(research, {
        ...all,
        query: "  KARUNANITHY   2016 abstract ",
      }).map((s) => s.id),
    ).toEqual(["karunanithy2016"]);
    expect(
      browseResearch(research, {
        ...all,
        query: "10.1038/s41598-026-47511-9",
      }).map((s) => s.id),
    ).toEqual(["andualem2026"]);
    expect(browseResearch(research, { ...all, query: "   " })).toEqual(
      research,
    );
  });
  it("intersects topic, model use, study set and search without changing classifications", () => {
    const ids = researchExpansion.map((s) => s.id);
    const subset = browseResearch(research, {
      ...all,
      ids,
      topic: "Kinetics",
      use: "Do not transfer",
      query: "2025",
    });
    expect(subset.map((s) => s.id)).toEqual(["shamuratov2025"]);
    expect(
      browseResearch(research, { ...all, ids: evidenceThemes[0].sources }).map(
        (s) => s.id,
      ),
    ).toEqual(["karunanithy2016", "cabezagil2020", "frontier2020"]);
    expect(browseResearch(research, { ...all, ids: [] })).toEqual([]);
    expect(
      browseResearch(research, {
        ...all,
        topic: "Curing",
        use: "Reference input",
      }),
    ).toEqual([]);
  });
  it("finds the cited record from a pasted primary link, DOI link or exported ID", () => {
    for (const source of research) {
      expect(browseResearch(research, { ...all, query: source.id })).toEqual([
        source,
      ]);
      const queries = [source.url, citationLabel(source)];
      if (source.doi) queries.push(`https://doi.org/${source.doi}`);
      for (const query of queries) {
        expect(browseResearch(research, { ...all, query }), query).toContain(
          source,
        );
      }
    }
  });
  it("distinguishes agency labels and finds earlier links from saved plans", () => {
    const find = (query: string) => browseResearch(research, { ...all, query });
    expect(
      find("https://pmc.ncbi.nlm.nih.gov/articles/PMC6929008/").map(
        (s) => s.id,
      ),
    ).toEqual(["adigun2019"]);
    expect(find("PMC6225244").map((s) => s.id)).toEqual(["vidal2018"]);
    for (const s of research.filter((s) => s.id.startsWith("jecfa")))
      expect(citationLabel(s)).toMatch(/^JECFA /);
    expect(citationLabel(find("codex211")[0])).not.toEqual(
      citationLabel(find("codex33")[0]),
    );
    expect(find("Codex CXS 210").map((s) => s.id)).toEqual(
      expect.arrayContaining(["codex210", "codex210-2015"]),
    );
  });
  it("finds an author without diacritics and keeps the correction with its article", () => {
    expect(
      browseResearch(research, {
        ...all,
        query: "Jara-Velez hyperspectral",
      }).map((s) => s.id),
    ).toEqual(["jaravelez2025"]);
    expect(
      browseResearch(research, {
        ...all,
        query: "Patrycja Lusiak https://doi.org/10.1038/s41598-024-64152-y",
      }).map((s) => s.id),
    ).toEqual(["lusiak2024"]);
  });
  it("finds appraisal dates and related corrections while retaining their study set", () => {
    const ids = evidenceThemes.find(
      (theme) => theme.id === "conditioning",
    )!.sources;
    const reviewed = browseResearch(research, {
      ...all,
      ids,
      query: "2026-12-26",
    });
    expect(reviewed.map((s) => s.id)).toEqual([
      "lusiak2024",
      "ezaki1957",
      "demul2000",
      "faruk2021",
    ]);
    expect(
      browseResearch(research, { ...all, ids, query: "2026-10-07" }).map(
        (s) => s.id,
      ),
    ).toEqual(["greenspan1977"]);
    expect(reviewed.every((s) => s.status === "Context only")).toBe(true);
    expect(
      browseResearch(research, {
        ...all,
        ids,
        query: "10.1038/s41598-024-64152-y",
      }).map((s) => s.id),
    ).toEqual(["lusiak2024"]);
    expect(
      browseResearch(research, {
        ...all,
        ids,
        query: "funding correction",
      }).map((s) => s.id),
    ).toEqual(["lusiak2024"]);
  });
  it("preserves catalog order and stable year ties, and never sorts the shared catalog in place", () => {
    const original = research.map((s) => s.id);
    for (const sort of ["newest", "oldest"] as ResearchSort[]) {
      const results = browseResearch(research, { ...all, sort });
      const years = results.map((s) => s.year).filter((y) => y !== null);
      expect(years).toEqual(
        [...years].sort((a, b) => (sort === "newest" ? b - a : a - b)),
      );
      for (const year of new Set(years))
        expect(results.filter((s) => s.year === year).map((s) => s.id)).toEqual(
          research.filter((s) => s.year === year).map((s) => s.id),
        );
      const undated = research.filter((source) => source.year === null);
      expect(undated.length).toBeGreaterThan(1);
      expect(results.slice(years.length)).toEqual(undated);
    }
    const byTitle = browseResearch(research, { ...all, sort: "title" });
    expect(byTitle.map((s) => s.title)).toEqual(
      research.map((s) => s.title).sort((a, b) => a.localeCompare(b)),
    );
    expect(research.map((s) => s.id)).toEqual(original);
    expect(browseResearch(research, all)).toEqual(research);
  });
  it("finds undated sources without inventing publication metadata", () => {
    expect(
      browseResearch(research, { ...all, query: "undated" }).map((s) => s.id),
    ).toEqual(expect.arrayContaining(["basfedta", "frontier2020", "eiaunits"]));
    expect(
      browseResearch(research, { ...all, query: "undated" }).every(
        (source) => source.year === null,
      ),
    ).toBe(true);
    expect(research.find((s) => s.id === "basfedta")?.year).toBeNull();
    expect(
      browseResearch(research, { ...all, query: "Amber Beltran 2023" }).map(
        (s) => s.id,
      ),
    ).toEqual(["nurturehandmadecure"]);
  });
});
