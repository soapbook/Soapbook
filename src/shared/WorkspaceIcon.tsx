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

const drawings: Record<WorkspaceSymbol, string[]> = {
  learn: [
    "M2 4.5q6-1 10 2 4-3 10-2v15q-6-1-10 2-4-3-10-2ZM12 6.5v15",
    "m5 12 1.5 1.5L9 10m6-1 4-1m-4 5 4-1",
  ],
  workbench: [
    "M3 7h17v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-8Z",
    "M5 13q3-2 7.5 0t7.5 0M14 7l3-5M5 17h4",
  ],
  recipes: [
    "M7 3h13v18H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM4 18a3 3 0 0 1 3-3h13",
    "M9 3v8l3-2 3 2V3",
  ],
  projects: [
    "M3 6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
    "M8 14v2m4-5v5m4-3v3",
  ],
  oils: [
    "M12 2.5C10 7 4.5 11 4.5 14.5a7.5 7.5 0 0 0 15 0C19.5 11 14 7 12 2.5Z",
    "M8 14.5a4 4 0 0 0 4 4",
  ],
  costs: [
    "M7 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z",
    "M8 8h8m-8 5h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
  ],
  planner: [
    "M8 3h8M9 3v6l-6 9a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-6-9V3",
    "M6 14q3-2 6 0t6 0M9 17h.1m3.9 1h.1",
  ],
  notebook: [
    "M7 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z",
    "M2 7h5m-5 5h5m-5 5h5m3-7 2 2 4-5m-6 9h6",
  ],
  research: [
    "M11 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2M8 7h5m-5 4h1",
    "M20 14.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-1.3 3.2 3.3 3.3",
  ],
  manual: ["M5 3h10l5 5v13H5ZM15 3v5h5", "M9 12h7m-7 4h5"],
  glossary: [
    "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM19 8h2m-2 5h2m-2 5h2",
    "m8 16 3.5-9 3.5 9m-5.8-3h4.6",
  ],
  model: ["M2 3h6v6H2ZM2 15h6v6H2ZM16 9h6v6h-6Z", "M8 6h4v12H8m4-6h4"],
  plan: [
    "M10 6h11M10 12h11M10 18h11M4 18h2",
    "m2.5 5.5 1.5 1.5 3-3.5m-4.5 8 1.5 1.5 3-3.5",
  ],
  preferences: [
    "M3 7h3m6 0h9M3 17h9m6 0h3",
    "M6 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm6 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z",
  ],
  about: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M10.5 11H12v6m0-10v.1"],
  heat: ["M8 5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0ZM11 8v9", "M18 5h3m-3 4h2"],
  measure: ["M3 6h18v12H3ZM7 6v5m5-5v7m5-7v5"],
  composition: ["M3 5h18v14H3ZM10 5v14m6-14v14"],
  timeline: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 7v5l4 2"],
  comparison: ["M3 4h7v16H3ZM14 4h7v16h-7Z", "M6.5 16v-4m11 4V8"],
  mix: [
    "M4 10h16v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4ZM2 12h2m16 0h2",
    "M9 15l7-12a1.5 1.5 0 0 1 2.5 1.5L15 10",
  ],
  heated: [
    "M4 3h16v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3ZM2 5h2m16 0h2",
    "M8 15q0 2 2 3 2-2 2-5c5 3 5 9 0 9-4 0-6-3-4-7Z",
  ],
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
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
