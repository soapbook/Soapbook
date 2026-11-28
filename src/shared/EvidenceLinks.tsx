import { research } from "../data/research";
import { External } from "./ui";

export default function EvidenceLinks({ ids }: { ids: string[] }) {
  return (
    <span className="evidence-links">
      {ids.map((id) => {
        const s = research.find((source) => source.id === id);
        const author = s?.authors.startsWith("International Organization")
          ? "ISO"
          : s?.authors.startsWith("FAO/WHO")
            ? "Codex"
            : s?.authors.startsWith("U.S. Energy Information")
              ? "EIA"
              : s?.authors.split(",")[0].split(" and colleagues")[0];
        return s ? (
          <External key={id} href={s.url}>
            {author} · {s.year ?? "Undated"}
          </External>
        ) : null;
      })}
    </span>
  );
}
