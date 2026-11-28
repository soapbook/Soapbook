import ReferenceLink, { Term } from "../shared/ReferenceLink";
import OilIcon from "../shared/OilIcon";
import IngredientName from "../shared/IngredientName";
import SectionTitle from "../shared/SectionTitle";
import IngredientProvenance from "../shared/IngredientProvenance";
import IngredientComparators from "./IngredientComparators";
import IngredientGuidance from "../shared/IngredientGuidance";
import IngredientSearchMatch from "../shared/IngredientSearchMatch";
import { oilTrial } from "../data/ingredientTrials";
import Select from "../shared/Select";
import { ingredientUses, oilGuidance } from "../data/ingredientGuidance";
import type { IngredientUse } from "../data/ingredientGuidance";
import { useEffect } from "react";
import { Droplets, FlaskConical } from "lucide-react";
import { otherIngredients } from "../data/ingredients";
import {
  ingredientSectionForFragment,
  ingredientSectionSchema,
} from "../domain/ingredientBrowse";
import { oilProvenance } from "../data/ingredients";
import { browseOils, oilSearchMatch } from "../domain/ingredientBrowse";
import { z } from "zod";
import useTabState from "../shared/useTabState";
import { oils, acids } from "../data/oils";
import { sapToNaOH, fmt } from "../domain/model";
import { IconButton, Note } from "../shared/ui";
import { RotateCcw, Search, X } from "lucide-react";
import { profileColors as colors } from "../shared/palette";
function OilComparison() {
  const [use, setUse] = useTabState(
    "oils.use",
    "all",
    z.enum(["all", ...(Object.keys(ingredientUses) as IngredientUse[])]),
  );
  const [selected, setSelected] = useTabState(
    "oils.selected",
    ["olive", "coconut", "lard", "tallow"],
    z
      .array(z.enum(oils.map((o) => o.id)))
      .max(4)
      .refine((ids) => new Set(ids).size === ids.length),
  );
  const [query, setQuery] = useTabState("oils.query", "", z.string().max(200));
  const shown = browseOils(oils, query, use);
  const hiddenMatches = query.trim()
    ? browseOils(oils, query).length - shown.length
    : 0;
  const compare = oils.filter((o) => selected.includes(o.id));
  return (
    <>
      <Note>
        Oil values are references, not tests of your batch. Check supplier data;
        the example profiles do not predict bar quality.{" "}
        <Term id="sap">What is SAP?</Term>
      </Note>
      <section id="oil-picker" className="panel explorer-picker hemmed">
        <div className="panel-heading">
          <SectionTitle icon="oils">Compare ingredients</SectionTitle>
          <span className="tag">{selected.length} / 4</span>
        </div>
        <div className="picker-actions">
          <p className="caption">
            {selected.length === 4
              ? "Search for an oil to replace one directly, or uncheck an oil to free a slot."
              : "Choose up to four oils or fats."}
          </p>
          <IconButton
            label="Clear selection"
            disabled={!selected.length}
            onClick={() => setSelected([])}
          >
            <X size={17} aria-hidden="true" />
          </IconButton>
          <IconButton
            label="Restore reference selection"
            onClick={() => setSelected(["olive", "coconut", "lard", "tallow"])}
          >
            <RotateCcw size={17} aria-hidden="true" />
          </IconButton>
        </div>
        <div className="oil-browse-filters">
          <label className="field ingredient-search">
            <span>
              <Search size={16} aria-hidden="true" /> Search oils & fats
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
              label="Filter oil use case"
              value={use}
              onValueChange={(v) => setUse(v as typeof use)}
            >
              <option value="all">All uses</option>
              {Object.entries(ingredientUses)
                .filter(([id]) =>
                  oils.some((oil) =>
                    oilGuidance[oil.id].uses.includes(id as IngredientUse),
                  ),
                )
                .map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
            </Select>
          </label>
        </div>
        <div
          className="ingredient-selected"
          aria-label="Selected oils and fats"
        >
          {compare.map((o) => (
            <button
              key={o.id}
              className="button secondary small"
              aria-label={`Remove ${o.name} from comparison`}
              onClick={() => setSelected((s) => s.filter((id) => id !== o.id))}
            >
              <OilIcon id={o.id} size={17} /> {o.name}{" "}
              <X size={14} aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="caption" role="status">
          {shown.length} of {oils.length} oils & fats · Selection stays visible
          when searching.
        </p>
        {(query || use !== "all") && (
          <button
            className="text-button ingredient-filter-reset"
            onClick={() => {
              setQuery("");
              setUse("all");
            }}
          >
            Clear oil filters
          </button>
        )}
        {hiddenMatches > 0 && (
          <p className="ingredient-hidden-matches" role="status">
            {hiddenMatches} more{" "}
            {hiddenMatches === 1 ? "match is" : "matches are"} hidden by
            filters.{" "}
            <button className="text-button" onClick={() => setUse("all")}>
              Show all oil search matches
            </button>
          </p>
        )}
        <div className="oil-choices">
          {shown.map((o) => (
            <div className="oil-choice-result" key={o.id}>
              <label className={selected.includes(o.id) ? "chosen" : ""}>
                <input
                  type="checkbox"
                  checked={selected.includes(o.id)}
                  disabled={!selected.includes(o.id) && selected.length >= 4}
                  onChange={() =>
                    setSelected((s) =>
                      s.includes(o.id)
                        ? s.filter((x) => x !== o.id)
                        : [...s, o.id],
                    )
                  }
                />
                <OilIcon id={o.id} />
                <span className="oil-choice-copy">
                  <span>{o.name}</span>
                  <IngredientSearchMatch match={oilSearchMatch(o, query)} />
                </span>
              </label>
              {selected.length === 4 &&
                !selected.includes(o.id) &&
                query.trim() && (
                  <Select
                    label={`Replace an oil with ${o.name}`}
                    value=""
                    onValueChange={(id) =>
                      setSelected((selection) =>
                        selection.map((existing) =>
                          existing === id ? o.id : existing,
                        ),
                      )
                    }
                  >
                    <option value="">Replace an oil with {o.name}</option>
                    {compare.map((oil) => (
                      <option key={oil.id} value={oil.id}>
                        Replace {oil.name}
                      </option>
                    ))}
                  </Select>
                )}
            </div>
          ))}
        </div>
        {!shown.length && (
          <p className="empty-state">No oils match these filters.</p>
        )}
      </section>
      {compare.length ? (
        <>
          <div className="oil-compare-grid">
            {compare.map((o) => (
              <article className="panel oil-reference hemmed" key={o.id}>
                <h2>
                  <IngredientName id={o.id} />
                </h2>
                <IngredientGuidance
                  guide={oilGuidance[o.id]}
                  trial={oilTrial}
                />
                <div className="oil-stat">
                  {fmt(sapToNaOH(o.sap[0]) * 1000)}–
                  {fmt(sapToNaOH(o.sap[1]) * 1000)} <small>g NaOH</small>
                </div>
                <p>
                  Pure NaOH per 1,000 g oil, before lye discount or added acid.
                </p>
                <dl>
                  <dt>
                    <Term id="sap">SAP value</Term>
                  </dt>
                  <dd>{o.sap.join("–")} mg KOH/g</dd>
                  <dt>Illustrative dominant fatty acid</dt>
                  <dd>{acids[o.profile.indexOf(Math.max(...o.profile))]}</dd>
                </dl>
                <details>
                  <summary>Source & grade notes</summary>
                  <p className="caption">{o.note}</p>
                </details>
                <IngredientProvenance data={oilProvenance(o.id)} />
              </article>
            ))}
          </div>
          <section className="panel sheet">
            <div className="panel-heading">
              <h2>Composition, side by side</h2>
              <span className="tag">Illustrative · %</span>
            </div>
            <div className="profile-legend">
              {acids.map((a, i) => (
                <span key={a}>
                  <i style={{ background: colors[i] }} />
                  {a}
                </span>
              ))}
            </div>
            {compare.map((o) => (
              <div className="profile-comparison" key={o.id}>
                <strong>
                  <IngredientName id={o.id} />
                </strong>
                <div
                  className="profile-stack"
                  role="img"
                  aria-label={`${o.name}: ${o.profile.map((v, i) => `${acids[i]} ${v}%`).join(", ")}`}
                >
                  {o.profile.map(
                    (v, i) =>
                      v > 0 && (
                        <span
                          key={i}
                          style={{ width: `${v}%`, background: colors[i] }}
                          title={`${acids[i]} ${v}%`}
                        />
                      ),
                  )}
                </div>
              </div>
            ))}
            <details className="ingredient-composition-table">
              <summary>Composition table</summary>
              <div
                className="table-scroll"
                role="region"
                aria-label="Fatty-acid comparison table"
                tabIndex={0}
              >
                <table>
                  <caption>
                    Illustrative fatty-acid percentages; these do not include a
                    separate unsaponifiable fraction.
                  </caption>
                  <thead>
                    <tr>
                      <th>Fatty acid</th>
                      {compare.map((o) => (
                        <th key={o.id}>
                          <IngredientName id={o.id} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {acids.map((a, i) => (
                      <tr key={a}>
                        <td>{a}</td>
                        {compare.map((o) => (
                          <td key={o.id}>{fmt(o.profile[i])}%</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </section>
        </>
      ) : (
        <div className="empty-state hemmed">
          <h2>Select ingredients to compare.</h2>
        </div>
      )}
    </>
  );
}

export default function IngredientExplorer({ fragment }: { fragment: string }) {
  const [remembered, setRemembered] = useTabState(
    "ingredients.section",
    "oils",
    ingredientSectionSchema,
  );
  const linked = ingredientSectionForFragment(fragment);
  const section = linked ?? remembered;
  useEffect(() => {
    if (linked) setRemembered(linked);
  }, [linked, setRemembered]);
  return (
    <div
      className="ingredient-explorer"
      id={section === "oils" ? "oil-comparison" : "other-ingredients"}
    >
      <div className="page-heading">
        <div>
          <h1>Ingredients</h1>
          <p>Compare ingredients, their uses and the evidence.</p>
        </div>
      </div>
      <nav className="ingredient-view-nav" aria-label="Ingredient collections">
        <ReferenceLink
          page="oils"
          fragment="oil-comparison"
          current={section === "oils"}
        >
          <Droplets size={19} aria-hidden="true" /> Oils & fats{" "}
          <span className="collection-count">{oils.length}</span>
        </ReferenceLink>
        <ReferenceLink
          page="oils"
          fragment="other-ingredients"
          current={section === "additives"}
        >
          <FlaskConical size={19} aria-hidden="true" /> Alkali & additives{" "}
          <span className="collection-count">{otherIngredients.length}</span>
        </ReferenceLink>
      </nav>
      <p className="caption ingredient-guide-intro">
        Use ideas draw on studies, specifications and supplier examples. They
        are starting points, not doses or predicted bar benefits.
      </p>
      <div hidden={section !== "oils"}>
        <OilComparison />
      </div>
      <div hidden={section !== "additives"}>
        <IngredientComparators />
      </div>
      <section id="processing-notes" className="panel quiet hemmed">
        <SectionTitle icon="research">Origin & processing</SectionTitle>
        <p>
          Source tells you where an ingredient starts; processing tells you how
          it is made. These labels are not quality, safety or environmental
          scores.{" "}
          <ReferenceLink page="model" fragment="ingredient-notes">
            Read the definitions →
          </ReferenceLink>
        </p>
        <ReferenceLink page="planner">
          Plan an ingredient comparison →
        </ReferenceLink>
      </section>
    </div>
  );
}
