import { research } from "../data/research";
import { citationLabel } from "../domain/researchBrowse";
import { External } from "./ui";

export default function EvidenceLinks({ ids }: { ids: string[] }) {
  return (
    <span className="evidence-links">
      {ids.map((id) => {
        const s = research.find((source) => source.id === id);
        return s ? (
          <External key={id} href={s.url}>
            {citationLabel(s)}
          </External>
        ) : null;
      })}
    </span>
  );
}
