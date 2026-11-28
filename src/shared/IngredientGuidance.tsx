import { Lightbulb, CircleHelp } from "lucide-react";
import type { IngredientGuide } from "../data/ingredientGuidance";
import { research } from "../data/research";
import { External } from "./ui";
import type { IngredientTrial } from "../data/ingredientTrials";
import { factorEvidence } from "../data/evidence";
import { factors } from "../domain/experiments";
import ReferenceLink from "./ReferenceLink";
import EvidenceLinks from "./EvidenceLinks";

export default function IngredientGuidance({
  guide,
  trial,
}: {
  guide: IngredientGuide;
  trial?: IngredientTrial;
}) {
  const sources = [
    ...new Set([...guide.why.sources, ...guide.watch.sources]),
  ].map((id) => research.find((source) => source.id === id)!);
  const citations = (ids: string[]) => (
    <span className="ingredient-citations">
      {ids.map((id) => {
        const index = sources.findIndex((source) => source.id === id);
        const source = sources[index];
        return (
          <a
            key={id}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Source ${index + 1}: ${source.title}`}
            title={source.title}
          >
            [{index + 1}]
          </a>
        );
      })}
    </span>
  );
  return (
    <div className="ingredient-guidance">
      <dl className="ingredient-use-notes">
        <div>
          <dt>
            <Lightbulb size={15} aria-hidden="true" /> Why use it
          </dt>
          <dd>
            {guide.why.text} {citations(guide.why.sources)}
          </dd>
        </div>
        <div>
          <dt>
            <CircleHelp size={15} aria-hidden="true" /> Watch for
          </dt>
          <dd>
            {guide.watch.text} {citations(guide.watch.sources)}
          </dd>
        </div>
      </dl>
      {trial && (
        <details className="ingredient-trial">
          <summary>Batch comparison idea</summary>
          <p className="caption">
            Our proposed test; choose levels for your study, not a recommended
            dose.
          </p>
          <dl className="ingredient-trial-notes">
            <div>
              <dt>Change</dt>
              <dd>{trial.change}</dd>
            </div>
            <div>
              <dt>Keep consistent</dt>
              <dd>{factorEvidence[trial.factor].controls}</dd>
            </div>
            <div>
              <dt>Measure</dt>
              <dd>{factorEvidence[trial.factor].measurements}</dd>
            </div>
          </dl>
          <p className="caption">
            Make separate batches for repeats; bars from one batch are samples.
          </p>
          <ReferenceLink page="planner" className="text-button">
            Open experiment planner →
          </ReferenceLink>
          <p className="caption">
            Choose “{factors[trial.factor].label}”. Opening the planner keeps
            your current draft.
          </p>
          <EvidenceLinks ids={factorEvidence[trial.factor].sources} />
        </details>
      )}
      <details className="ingredient-evidence">
        <summary>Evidence & limits</summary>
        <p>{guide.evidence}</p>
        <ol>
          {sources.map((source) => (
            <li key={source.id}>
              <External href={source.url}>{source.title}</External>
              <span className="caption">
                {source.year ?? "Undated"} · {source.type}
              </span>
              <p className="caption">{source.access}</p>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
