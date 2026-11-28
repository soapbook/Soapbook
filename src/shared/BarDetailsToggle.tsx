import { ChevronRight } from "lucide-react";

export default function BarDetailsToggle({
  expanded,
  onToggle,
  controls,
  label = "Individual bars",
}: {
  expanded: boolean;
  onToggle: () => void;
  controls: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className="bar-details-toggle"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onToggle}
    >
      <ChevronRight size={14} aria-hidden="true" />
      {label}
    </button>
  );
}
