export const pages = [
  "learn",
  "costs",
  "workbench",
  "recipes",
  "projects",
  "research",
  "manual",
  "glossary",
  "notebook",
  "model",
  "plan",
  "oils",
  "planner",
  "about",
  "preferences",
] as const;
export type Page = (typeof pages)[number];
export const pageLabels: Record<Page, string> = {
  learn: "Start here",
  workbench: "Workbench",
  costs: "Costs & heating",
  recipes: "Recipe library",
  projects: "Projects",
  oils: "Ingredient data",
  planner: "Experiment planner",
  research: "Research library",
  manual: "Manual",
  glossary: "Glossary",
  notebook: "Experiment notebook",
  model: "Model & assumptions",
  plan: "Project plan",
  about: "About & licensing",
  preferences: "Preferences",
};
const pageAliases: Partial<Record<Page, string>> = {
  learn: "beginner lessons practice tutorial",
  workbench: "recipe formulation lye NaOH calculator",
  preferences: "backup import export recovery local workspace records",
  notebook: "batch records observations measurements drying",
  oils: "ingredients oils fats additives",
  planner: "trials experiment design",
  model: "how the model works",
};

/** Match every entered word, including workflow names and common task terms. */
export function matchesPageSearch(page: Page, section: string, query: string) {
  const text =
    `${section} ${pageLabels[page]} ${pageAliases[page] ?? ""}`.toLowerCase();
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((term) => text.includes(term));
}

export type ViewLocation = { page: Page; projectId?: string; studyId?: string };

// Filter sentinels share a URL parameter with project IDs. Encode IDs so even
// imported IDs named "all", "none", or beginning with this prefix remain distinct.
export const projectScope = (id: string) => `project:${id}`;
export const scopeProjectId = (scope: string) =>
  scope.startsWith("project:") ? scope.slice(8) : scope;
export function normalizeProjectScope(scope: string, ids: string[]) {
  if (scope === "all" || scope === "none") return scope;
  if (scope.startsWith("project:") && ids.includes(scopeProjectId(scope)))
    return scope;
  return ids.includes(scope) ? projectScope(scope) : "all";
}

export function readViewLocation(search: string): ViewLocation {
  const params = new URLSearchParams(search);
  const requested = params.get("page");
  const page = pages.find((p) => p === requested) ?? "workbench";
  const projectId = params.get("project") ?? undefined;
  const studyId = params.get("study");
  return {
    page,
    projectId:
      (page === "recipes" || page === "notebook") &&
      projectId &&
      projectId.length <= 200
        ? projectId
        : undefined,
    ...(page === "notebook" && studyId && studyId.length <= 200
      ? { studyId }
      : {}),
  };
}

// Query routing retains relative assets and native manual/skip-link fragments.
export function viewHref(
  search: string,
  page: Page,
  projectId?: string,
  studyId?: string,
) {
  const params = new URLSearchParams(search);
  params.set("page", page);
  params.delete("project");
  params.delete("study");
  if (projectId && (page === "recipes" || page === "notebook"))
    params.set("project", projectId);
  if (studyId && page === "notebook") params.set("study", studyId);
  return `?${params}`;
}

export function referenceHref(search: string, page: Page, fragment?: string) {
  return (
    viewHref(search, page) +
    (fragment ? `#${encodeURIComponent(fragment)}` : "")
  );
}

/** Selection fragments replace content in place; chapter links still scroll. */
export function fragmentAnchor(page: Page, fragment: string): string {
  try {
    const id = decodeURIComponent(fragment.replace(/^#/, ""));
    if (
      (page === "learn" && id.startsWith("learn-")) ||
      (page === "oils" &&
        (id === "oil-comparison" || id === "other-ingredients"))
    )
      return "";
    return id;
  } catch {
    return "";
  }
}
