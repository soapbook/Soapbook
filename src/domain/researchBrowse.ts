import type { Source } from "../data/research";

export const researchUses = [
  "Reference input",
  "Context only",
  "Calibration candidate",
  "Do not transfer",
] as const;
export const researchSorts = ["catalog", "newest", "oldest", "title"] as const;
export type ResearchSort = (typeof researchSorts)[number];

const shortCitations: Record<string, string> = {
  codex210: "Codex CXS 210",
  "codex210-2015": "Codex CXS 210",
  codex33: "Codex CXS 33",
  codex211: "Codex CXS 211",
  codexshea: "Codex CXS 325R",
  jecfacastor: "JECFA castor oil",
  jecfacitrate2002: "JECFA citrate",
  jecfaglycerol2004: "JECFA glycerol",
  jecfawaxes2005: "JECFA waxes",
  iso16128: "ISO 16128-1",
  iso456: "ISO 456",
  iso685: "ISO 685",
  eiaretail2026: "EIA electricity prices",
  eiaunits: "EIA units",
};

export function citationLabel(source: Source) {
  const author =
    shortCitations[source.id] ??
    source.authors.split(",")[0].split(" and colleagues")[0];
  return `${author} · ${source.year ?? "Undated"}`;
}

function searchText(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ł", "l");
}

/** Browse original appraisals without reclassifying their evidence or access. */
export function browseResearch(
  sources: readonly Source[],
  filters: {
    query: string;
    topic: string;
    use: "all" | Source["status"];
    ids?: readonly string[];
    sort: ResearchSort;
  },
) {
  const terms = searchText(filters.query).trim().split(/\s+/).filter(Boolean);
  // A complete ID identifies a specific edition, even if another ID shares its prefix.
  const exactId = terms.length === 1 && sources.some((s) => s.id === terms[0]);
  const results = sources.filter((s) => {
    if (filters.ids && !filters.ids.includes(s.id)) return false;
    if (filters.topic !== "All research" && s.topic !== filters.topic)
      return false;
    if (filters.use !== "all" && s.status !== filters.use) return false;
    if (exactId) return s.id === terms[0];
    if (!terms.length) return true;
    const text = searchText(
      [
        s.id,
        s.url,
        s.title,
        s.authors,
        citationLabel(s),
        s.publication,
        s.finding,
        s.implication,
        s.limitations,
        s.methods,
        s.access,
        s.topic,
        s.type,
        s.status,
        s.doi && `https://doi.org/${s.doi}`,
        s.year ?? "undated",
        s.reviewed,
        ...(s.related ?? []).flatMap((link) => [
          link.label,
          link.url,
          link.doi && `https://doi.org/${link.doi}`,
        ]),
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  });
  if (filters.sort === "newest" || filters.sort === "oldest")
    results.sort((a, b) => {
      if (a.year === null) return b.year === null ? 0 : 1;
      if (b.year === null) return -1;
      return filters.sort === "newest" ? b.year - a.year : a.year - b.year;
    });
  if (filters.sort === "title")
    results.sort((a, b) => a.title.localeCompare(b.title));
  return results;
}
