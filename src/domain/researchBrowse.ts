import type { Source } from "../data/research";

export const researchUses = [
  "Reference input",
  "Context only",
  "Calibration candidate",
  "Do not transfer",
] as const;
export const researchSorts = ["catalog", "newest", "oldest", "title"] as const;
export type ResearchSort = (typeof researchSorts)[number];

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
  const terms = filters.query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const results = sources.filter((s) => {
    if (filters.ids && !filters.ids.includes(s.id)) return false;
    if (filters.topic !== "All research" && s.topic !== filters.topic)
      return false;
    if (filters.use !== "all" && s.status !== filters.use) return false;
    const text = [
      s.title,
      s.authors,
      s.publication,
      s.finding,
      s.implication,
      s.limitations,
      s.methods,
      s.access,
      s.topic,
      s.type,
      s.status,
      s.doi ?? "",
      s.year ?? "undated",
      s.reviewed ?? "",
      ...(s.related ?? []).map(
        (link) => `${link.label} ${link.url} ${link.doi ?? ""}`,
      ),
    ]
      .join(" ")
      .toLocaleLowerCase();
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
