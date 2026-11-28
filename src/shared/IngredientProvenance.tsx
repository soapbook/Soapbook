import { Leaf, FlaskConical, Shuffle, Sprout } from "lucide-react";
import { originLabels, processLabels } from "../data/ingredients";
import type { Provenance } from "../data/ingredients";
import { External } from "./ui";

export default function IngredientProvenance({ data }: { data: Provenance }) {
  const Icon =
    data.origin === "natural"
      ? Leaf
      : data.origin === "derived"
        ? Sprout
        : data.origin === "synthetic"
          ? FlaskConical
          : Shuffle;
  const [low, high] = data.processing;
  return (
    <div className="ingredient-provenance">
      <span className="origin-label" data-origin={data.origin}>
        <Icon size={16} aria-hidden="true" /> {originLabels[data.origin]}
      </span>
      <details className="ingredient-origin-detail">
        <summary>Origin & processing</summary>
        <dl>
          <dt>Source</dt>
          <dd>{data.feedstock}</dd>
          <dt>Processing estimate</dt>
          <dd>
            {processLabels[low]}
            {high !== low ? ` → ${processLabels[high]}` : ""}
          </dd>
        </dl>
        <ol className="ingredient-route" aria-label="Typical processing route">
          {data.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="caption">{data.uncertainty}</p>
        <div className="ingredient-references">
          {data.references.map((ref) => (
            <External key={ref.url} href={ref.url}>
              {ref.label}
            </External>
          ))}
        </div>
      </details>
    </div>
  );
}
