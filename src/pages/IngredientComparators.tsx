import { Term } from "../shared/ReferenceLink";
import { z } from "zod";
import { Search, X, RotateCcw, ArrowDown, ArrowUp } from "lucide-react";
import useTabState from "../shared/useTabState";
import SectionTitle from "../shared/SectionTitle";
import Select from "../shared/Select";
import IngredientProvenance from "../shared/IngredientProvenance";
import IngredientIcon from "../shared/IngredientIcon";
import IngredientGuidance from "../shared/IngredientGuidance";
import IngredientSearchMatch from "../shared/IngredientSearchMatch";
import { additiveTrials } from "../data/ingredientTrials";
import { ingredientUses, otherGuidance } from "../data/ingredientGuidance";
import type { IngredientUse } from "../data/ingredientGuidance";
import {
  otherIngredients,
  originLabels,
  ingredientFamilyLabels,
} from "../data/ingredients";
import {
  browseIngredients,
  ingredientComparisonSchema,
  sortIngredientChoices,
  ingredientSearchMatch,
} from "../domain/ingredientBrowse";
import { IconButton } from "../shared/ui";

const defaultSelection = ["sodium-citrate", "sodium-gluconate"];
export default function IngredientComparators() {
  const [selected, setSelected] = useTabState(
    "ingredients.selected",
    defaultSelection,
    ingredientComparisonSchema,
  );
  const [moreFilters, setMoreFilters] = useTabState(
    "ingredients.moreFilters",
    false,
    z.boolean(),
  );
  const [use, setUse] = useTabState(
    "ingredients.use",
    "all",
    z.enum(["all", ...(Object.keys(ingredientUses) as IngredientUse[])]),
  );
  const [origin, setOrigin] = useTabState(
    "ingredients.origin",
    "all",
    z.enum(["all", "natural", "derived", "synthetic", "variable"]),
  );
  const [query, setQuery] = useTabState(
    "ingredients.query",
    "",
    z.string().max(200),
  );
  const [support, setSupport] = useTabState(
    "ingredients.support",
    "all",
    z.enum(["all", "Formulation", "Reference only"]),
  );
  const [family, setFamily] = useTabState(
    "ingredients.family",
    "all",
    z.enum([
      "all",
      ...(Object.keys(
        ingredientFamilyLabels,
      ) as (keyof typeof ingredientFamilyLabels)[]),
    ]),
  );
  const shown = sortIngredientChoices(
    browseIngredients(otherIngredients, {
      query,
      origin,
      support,
      family,
      use,
    }),
  );
  const compare = selected.map((id) =>
    otherIngredients.find((item) => item.id === id)!,
  );
  const hiddenMatches = query.trim()
    ? browseIngredients(otherIngredients, {
        query,
        origin: "all",
        support: "all",
      }).length - shown.length
    : 0;
  const hasFilters =
    !!query ||
    use !== "all" ||
    origin !== "all" ||
    family !== "all" ||
    support !== "all";
  const extraFilterCount =
    Number(origin !== "all") +
    Number(family !== "all") +
    Number(support !== "all");
  const broaden = () => {
    setOrigin("all");
    setSupport("all");
    setFamily("all");
    setUse("all");
  };
  const clear = () => {
    setQuery("");
    broaden();
  };
  return (
    <section className="ingredient-catalog" aria-labelledby="additive-picker">
      <div className="panel-heading ingredient-catalog-heading">
        <SectionTitle id="additive-picker" icon="comparison">
          Alkali & additives
        </SectionTitle>
        <span className="tag" role="status">
          {shown.length} / {otherIngredients.length}
        </span>
      </div>
      <div className="ingredient-filters">
        <label className="field">
          <span>
            <Search size={16} aria-hidden="true" /> Search other ingredients
          </span>
          <input
            type="search"
            value={query}
            maxLength={200}
            placeholder="Name, use or concern…"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Use case</span>
          <Select
            label="Filter additive use case"
            value={use}
            onValueChange={(v) => setUse(v as typeof use)}
          >
            <option value="all">All uses</option>
            {Object.entries(ingredientUses).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </Select>
        </label>
      </div>
      <details
        className="ingredient-more-filters"
        open={moreFilters}
        onToggle={(event) => setMoreFilters(event.currentTarget.open)}
      >
        <summary>
          More filters{" "}
          <span className="caption">
            Family, origin & tool support
            {extraFilterCount > 0 ? ` · ${extraFilterCount} active` : ""}
          </span>
        </summary>
        <div className="ingredient-extra-filters">
          <label className="field">
            <span>Ingredient family</span>
            <Select
              label="Filter ingredient family"
              value={family}
              onValueChange={(v) => setFamily(v as typeof family)}
            >
              <option value="all">All families</option>
              {Object.entries(ingredientFamilyLabels).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Select>
          </label>
          <label className="field">
            <span>Origin / manufacture</span>
            <Select
              label="Filter ingredient origin"
              value={origin}
              onValueChange={(v) => setOrigin(v as typeof origin)}
            >
              <option value="all">All routes</option>
              {Object.entries(originLabels).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </Select>
          </label>
          <label className="field">
            <span>Tool support</span>
            <Select
              label="Filter ingredient support"
              value={support}
              onValueChange={(v) => setSupport(v as typeof support)}
            >
              <option value="all">All ingredients</option>
              <option value="Formulation">Formulation inputs</option>
              <option value="Reference only">Reference comparators</option>
            </Select>
          </label>
        </div>
      </details>
      {hasFilters && (
        <button className="text-button ingredient-filter-reset" onClick={clear}>
          Clear additive filters
        </button>
      )}
      {hiddenMatches > 0 && (
        <p className="ingredient-hidden-matches" role="status">
          {hiddenMatches} more{" "}
          {hiddenMatches === 1 ? "match is" : "matches are"} hidden by filters.{" "}
          <button className="text-button" onClick={broaden}>
            Show all additive search matches
          </button>
        </p>
      )}
      <p className="caption">
        Recipe inputs are available in the workbench.{" "}
        <Term id="reference-only">Reference-only ingredients</Term> are for
        research comparison; check each ingredient’s grade notes.
      </p>
      <div className="ingredient-picker-heading">
        <p className="caption">
          Choose up to three to compare uses and concerns. Selected ingredients
          stay visible when filtering.
        </p>
        <span className="tag">{selected.length} / 3 selected</span>
        <IconButton
          label="Clear additive comparison"
          disabled={!selected.length}
          onClick={() => setSelected([])}
        >
          <X size={17} aria-hidden="true" />
        </IconButton>
        <IconButton
          label="Restore additive comparison"
          onClick={() => setSelected(defaultSelection)}
        >
          <RotateCcw size={17} aria-hidden="true" />
        </IconButton>
      </div>
      <div className="ingredient-selected" aria-label="Selected additives">
        {compare.map((item) => (
          <button
            key={item.id}
            className="button secondary small"
            aria-label={`Remove ${item.name} from comparison`}
            onClick={() => setSelected(selected.filter((id) => id !== item.id))}
          >
            <IngredientIcon family={item.family} size={16} /> {item.name}{" "}
            <X size={13} aria-hidden="true" />
          </button>
        ))}
      </div>
      {compare.length > 0 && (
        <a
          className="button secondary small ingredient-read-notes"
          href="#additive-comparison"
        >
          Read uses & concerns <ArrowDown size={15} aria-hidden="true" />
        </a>
      )}
      <div className="ingredient-choices">
        {shown.map((item) => {
          const checked = selected.includes(item.id);
          const disabled = selected.length >= 3 && !checked;
          return (
            <label key={item.id} className={checked ? "chosen" : ""}>
              <input
                type="checkbox"
                aria-label={`Compare ${item.name}`}
                checked={checked}
                disabled={disabled}
                onChange={() =>
                  setSelected(
                    checked
                      ? selected.filter((id) => id !== item.id)
                      : [...selected, item.id],
                  )
                }
              />
              <IngredientIcon family={item.family} size={21} />
              <span className="ingredient-choice-copy">
                <strong>{item.name}</strong>
                <span className="caption">{item.role}</span>
                <span className="ingredient-choice-meta">
                  <span data-support={item.support}>
                    {item.support === "Formulation"
                      ? "Recipe input"
                      : "Reference only"}
                  </span>
                  <span data-origin={item.origin}>
                    {originLabels[item.origin]}
                  </span>
                </span>
                <IngredientSearchMatch
                  match={ingredientSearchMatch(item, query)}
                />
              </span>
            </label>
          );
        })}
      </div>
      {!shown.length && (
        <p className="empty-state">
          No ingredients match these filters. Your comparison is kept below.
        </p>
      )}
      {selected.length === 3 && (
        <p className="caption" role="status">
          Uncheck an ingredient or remove it above to choose another.
        </p>
      )}
      <section
        className="ingredient-comparison-section"
        aria-labelledby="additive-comparison"
      >
        <div className="panel-heading">
          <h2 id="additive-comparison" tabIndex={-1}>
            Uses & concerns
          </h2>
          <a className="text-button" href="#other-ingredients">
            Back to choices <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
        {compare.length > 0 ? (
          <div
            className="ingredient-reference-grid"
            aria-label="Additive comparison"
          >
            {compare.map((item) => (
              <article
                className="panel hemmed ingredient-reference"
                key={item.id}
              >
                <div className="ingredient-reference-heading">
                  <h3>
                    <IngredientIcon family={item.family} />
                    {item.name}
                  </h3>
                  <span className="tag">
                    {item.support === "Formulation"
                      ? "Recipe input"
                      : "Reference only"}
                  </span>
                </div>
                <p className="caption">{item.role}</p>
                <IngredientGuidance
                  guide={otherGuidance[item.id]}
                  trial={additiveTrials[item.id]}
                />
                <IngredientProvenance data={item} />
                <details className="ingredient-accounting">
                  <summary>Grade & calculation notes</summary>
                  <p>{item.accounting}</p>
                </details>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Select an ingredient above to read its uses, concerns and sources.
          </p>
        )}
      </section>
    </section>
  );
}
