import type { Page } from "../app/navigation";

// Original 24-unit symbols. Keep stroke weight and optical margins consistent.
export type WorkspaceSymbol =
  | Page
  | "heat"
  | "measure"
  | "composition"
  | "timeline"
  | "comparison"
  | "mix"
  | "heated";

const drawings: Record<Exclude<WorkspaceSymbol, "glossary">, string[]> = {
  learn: [
    "M3 5c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2ZM12 7v15",
    "m6 11 2 2 3-4M16 11h2m-2 4h2",
  ],
  workbench: [
    "M5 8h14v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z",
    "M4 8h16M8 3v2m4-3v3m4-2v2M5 13c3-2 5 2 8 0s4-1 6 0",
  ],
  recipes: [
    "M6 3h11a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 14h13M7 3v14",
    "M11 7h4m-4 4h4",
  ],
  projects: [
    "M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
    "M7 13h3v4H7Zm7 0h3v4h-3Z",
  ],
  oils: [
    "M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12Z",
    "M9 16c0 2 1 3 3 3",
  ],
  costs: [
    "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z",
    "M8 7h8M9 12h.01M15 12h.01M9 17h.01M15 17h.01",
  ],
  planner: [
    "M6 4h12M6 8h12M6 4v8l-2 7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2l-2-7V4",
    "M9 13v4m6-4v4M7 17h10",
  ],
  notebook: [
    "M7 4h12v17H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 4v17M3 8h4m-4 5h4m-4 5h4",
    "m11 11 2 2 3-4M11 17h5",
  ],
  research: [
    "M3 5c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2ZM12 7v15",
    "M6 10l3 1m6 0 3-1M6 14l3 1m6 0 3-1",
  ],
  manual: ["M5 3h10l4 4v14H5ZM15 3v5h4M9 12h6m-6 4h6"],
  model: [
    "M3 4h5v5H3ZM3 15h5v5H3ZM17 9h4v6h-4Z",
    "M8 6.5h3v11H8M11 12h4m-2-2 2 2-2 2",
  ],
  plan: [
    "M8 6h12M8 12h12M8 18h12m-17 0h1",
    "m2 5 1.5 1.5L5 4m-3 7 1.5 1.5L5 10",
  ],
  preferences: [
    "M4 6h8m4 0h4M4 12h3m4 0h9M4 18h10m4 0h2",
    "M12 3v6M7 9v6m7 0v6",
  ],
  heat: ["M10 5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0ZM12 8v9", "M18 6h3m-3 4h2"],
  measure: ["M3 7h18v10H3ZM7 7v4m5-4v6m5-6v4"],
  composition: ["M3 6h18v12H3ZM9 6v12m6-12v12"],
  timeline: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7v5l4 2"],
  comparison: ["M3 5h7v14H3ZM14 5h7v14h-7Z", "M5 9h3m-3 4h3m8-4h3m-3 4h3"],
  mix: [
    "M4 10h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z",
    "M10 14 16 3m-8 3 4 2M2 12h2m16 0h2",
  ],
  heated: [
    "M4 4h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z",
    "M2 6h2m16 0h2M12 16c0 2-2.5 2.5-2.5 4a2.5 2.5 0 0 0 5 0c0-1.5-1-2-1-3.5l-1 1Z",
  ],
  about: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 11v6m0-10v.1"],
};

export default function WorkspaceIcon({
  name,
  size = 20,
  className,
}: {
  name: WorkspaceSymbol;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name === "glossary" ? "manual" : name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
