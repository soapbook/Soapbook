import { useId, useRef, useState } from "react";
import Select from "../shared/Select";
import {
  browseResearch,
  researchUses,
  researchSorts,
} from "../domain/researchBrowse";
import type { WorkspaceSymbol } from "../shared/WorkspaceIcon";
import WorkspaceIcon from "../shared/WorkspaceIcon";
import { z } from "zod";
import useTabState from "../shared/useTabState";
import { tabText } from "../app/tabState";
import {
  Search,
  ArrowDownToLine,
  Bookmark,
  FlaskConical,
  Info,
  TriangleAlert,
  RotateCcw,
  Eye,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import {
  research,
  researchMethod,
  researchReviewDates,
} from "../data/research";
import { researchExpansion } from "../data/researchExpansion";
import { evidenceThemes } from "../data/evidence";
import EvidenceLinks from "../shared/EvidenceLinks";
import { External } from "../shared/ui";
import { download } from "../domain/storage";
import { sourceRights, rightsReviewed } from "../data/sourceRights";
const topicIcons: Record<string, WorkspaceSymbol> = {
  Process: "mix",
  "Heating & costs": "heat",
  "Alternative processes": "planner",
  Structure: "composition",
  "Oil data": "oils",
  Kinetics: "timeline",
  Modeling: "model",
  Additives: "planner",
  Stability: "notebook",
  Curing: "timeline",
  Measurements: "measure",
};
const useIcons = {
  "Reference input": Bookmark,
  "Context only": Info,
  "Calibration candidate": FlaskConical,
  "Do not transfer": TriangleAlert,
};
const sortLabels = {
  catalog: "Catalog order",
  newest: "Newest first",
  oldest: "Oldest first",
  title: "Title A–Z",
};
const useSchema = z.enum(["all", ...researchUses]);
const sortSchema = z.enum(researchSorts);
export default function Research() {
  const moreId = useId();
  const [moreFilters, setMoreFilters] = useTabState(
    "research.more",
    false,
    z.boolean(),
  );
  const guideRef = useRef<HTMLDetailsElement>(null);
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const topics = ["All research", ...new Set(research.map((s) => s.topic))];
  const [query, setQuery] = useTabState("research.query", "", tabText);
  const [topic, setTopic] = useTabState(
    "research.topic",
    "All research",
    z.enum(topics),
  );
  const [focus, setFocus] = useTabState(
    "research.focus",
    "all",
    z.enum(["all", "new", ...evidenceThemes.map((t) => t.id)]),
  );
  const theme = evidenceThemes.find((t) => t.id === focus);
  const focusIds =
    focus === "new" ? researchExpansion.map((s) => s.id) : theme?.sources;
  const [modelUse, setModelUse] = useTabState("research.use", "all", useSchema);
  const [sort, setSort] = useTabState("research.sort", "catalog", sortSchema);
  const results = browseResearch(research, {
    query,
    topic,
    use: modelUse,
    ids: focusIds,
    sort,
  });
  const filtered =
    !!query.trim() ||
    topic !== "All research" ||
    focus !== "all" ||
    modelUse !== "all";
  const resultKey = JSON.stringify([query, topic, focus, modelUse, sort]);
  const clearFilters = () => {
    setQuery("");
    setTopic("All research");
    setFocus("all");
    setModelUse("all");
  };
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Soapmaking research</h1>
          <p>
            Evidence for formulation and curing, with methods, access scope and
            limitations.
          </p>
        </div>
        <button
          className="button secondary"
          onClick={() =>
            download(
              "soapbook-research.json",
              JSON.stringify(
                {
                  reviewDates: researchReviewDates,
                  exportedAt: new Date().toISOString(),
                  method: researchMethod,
                  decisions: evidenceThemes,
                  rightsReviewBaseline: rightsReviewed,
                  content:
                    "Citations, factual findings and original commentary; no paper full text or figures. Source rights do not license the app code.",
                  sources: research.map((s) => ({
                    ...s,
                    reuse: sourceRights(s.id),
                  })),
                },
                null,
                2,
              ),
            )
          }
        >
          <ArrowDownToLine size={16} />
          Export sources
        </button>
      </div>
      <section className="research-browser" aria-label="Browse research">
        <div className="research-tools">
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search research"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by author, DOI, finding…"
            />
          </label>
          {filtered && (
            <button className="text-button" onClick={clearFilters}>
              <RotateCcw size={16} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
        <div className="research-filters">
          <label>
            Topic
            <Select
              label="Research topic"
              value={topic}
              onValueChange={setTopic}
              renderIcon={(value) => (
                <WorkspaceIcon
                  name={topicIcons[value] ?? "research"}
                  size={18}
                />
              )}
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t === "All research" ? "All topics" : t} (
                  {t === "All research"
                    ? research.length
                    : research.filter((s) => s.topic === t).length}
                  )
                </option>
              ))}
            </Select>
          </label>
          <button
            type="button"
            className="research-more-toggle text-button"
            aria-expanded={moreFilters}
            aria-controls={moreId}
            onClick={() => setMoreFilters(!moreFilters)}
          >
            <SlidersHorizontal size={16} aria-hidden="true" /> More filters
            {(focus !== "all" || modelUse !== "all") && (
              <span className="caption">
                · {[focus !== "all", modelUse !== "all"].filter(Boolean).length}{" "}
                active
              </span>
            )}
            <ChevronDown size={16} aria-hidden="true" />
          </button>
          <div
            className="research-extra-filters"
            id={moreId}
            data-expanded={moreFilters}
          >
            <label>
              Study set
              <Select
                label="Research study set"
                value={focus}
                onValueChange={setFocus}
              >
                <option value="all">All sources ({research.length})</option>
                <option value="new">
                  Extended catalog ({researchExpansion.length})
                </option>
                {evidenceThemes.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.sources.length})
                  </option>
                ))}
              </Select>
            </label>
            <label>
              Model use
              <Select
                label="Research model use"
                value={modelUse}
                onValueChange={(v) => setModelUse(useSchema.parse(v))}
              >
                <option value="all">All model uses</option>
                {researchUses.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </Select>
            </label>
            <label>
              Sort by
              <Select
                label="Research sort order"
                value={sort}
                onValueChange={(v) => setSort(sortSchema.parse(v))}
              >
                {researchSorts.map((v) => (
                  <option key={v} value={v}>
                    {sortLabels[v]}
                  </option>
                ))}
              </Select>
            </label>
          </div>
        </div>
        {(focus !== "all" || modelUse !== "all") && (
          <p className="caption research-focus-note">
            {focus !== "all" && (
              <span>Study set: {theme?.title ?? "Extended catalog"}</span>
            )}
            {modelUse !== "all" && <span>Model use: {modelUse}</span>}
          </p>
        )}
      </section>
      <details className="research-guide" ref={guideRef}>
        <summary>
          <span className="disclosure-title">
            <WorkspaceIcon name="research" size={18} /> Collection guide
          </span>
        </summary>
        <div className="research-guide-content">
          <section className="research-guide-intro">
            <h2>About this collection</h2>
            <p>{researchMethod}</p>
            <p>
              The latest targeted check was on{" "}
              <time dateTime={researchReviewDates.at(-1)}>
                {researchReviewDates.at(-1)}
              </time>
              . Search by appraisal date, source ID, article URL or DOI.
            </p>
            <p>
              Entries contain Soapbook's own summaries and analysis. Read source
              opens an external record that may require a subscription for full
              text. Access &amp; review scope describes what we examined.
            </p>
          </section>
          <section className="research-guide-decisions">
            <details>
              <summary>
                <span className="disclosure-title">
                  <WorkspaceIcon name="model" size={18} />
                  Research decisions and model scope
                </span>
              </summary>
              <p>
                These findings shape the experiments and measurements. No new
                universal kinetic, drying or quality coefficients have been
                adopted.
              </p>
              <div className="evidence-grid">
                {evidenceThemes.map((t) => (
                  <section key={t.id}>
                    <h2>{t.title}</h2>
                    <p>{t.decision}</p>
                    <p>
                      <strong>In practice:</strong> {t.action}
                    </p>
                    <EvidenceLinks ids={t.sources} />
                    <button
                      className="text-button"
                      onClick={() => {
                        setModelUse("all");
                        setFocus(t.id);
                        setTopic("All research");
                        setQuery("");
                        if (guideRef.current) guideRef.current.open = false;
                        resultsRef.current?.focus({ preventScroll: true });
                        resultsRef.current?.scrollIntoView({
                          block: "start",
                          behavior: "instant",
                        });
                      }}
                    >
                      Show studies: {t.title}
                    </button>
                  </section>
                ))}
              </div>
            </details>
          </section>
          <details className="research-guide-labels">
            <summary>
              <span className="disclosure-title">
                <WorkspaceIcon name="manual" size={18} />
                How to interpret the source labels
              </span>
            </summary>
            <dl className="meaning-list">
              <dt>Reference input</dt>
              <dd>
                Used for a defined input, such as a SAP range. It is not a
                certificate for your ingredient lot.
              </dd>
              <dt>Context only</dt>
              <dd>
                Helps frame experiments or limitations; no numerical coefficient
                was adopted.
              </dd>
              <dt>Calibration candidate</dt>
              <dd>
                May inform a future measured model. It has not validated the
                current predictions.
              </dd>
              <dt>Do not transfer</dt>
              <dd>
                Unresolved methods, units or applicability prevent using the
                reported values as model inputs.
              </dd>
            </dl>
          </details>
        </div>
      </details>
      <div className="research-result-heading">
        <h2 id="research-results" ref={resultsRef} tabIndex={-1}>
          Sources
        </h2>
        <span className="muted" role="status" aria-live="polite">
          {results.length} of {research.length} sources
          {sort !== "catalog" && <> · {sortLabels[sort]}</>}
        </span>
      </div>
      <ResearchResults key={resultKey} results={results} />
      {!results.length && (
        <div className="empty-state hemmed">
          <Search size={28} />
          <h2>No matching sources</h2>
          <p>
            Broaden your search or clear the topic, study set and model-use
            filters.
          </p>
          <button className="button secondary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

function ResearchResults({ results }: { results: typeof research }) {
  const [limit, setLimit] = useState(12);
  return (
    <>
      <div className="research-grid" id="research-cards">
        {results.slice(0, limit).map((s) => {
          const UseIcon = useIcons[s.status];
          return (
            <article
              className="source-card hemmed"
              key={s.id}
              aria-labelledby={`source-${s.id}`}
              data-source={s.id}
            >
              <div className="source-top">
                <span className="source-topic">
                  <WorkspaceIcon
                    name={topicIcons[s.topic] ?? "research"}
                    size={16}
                  />
                  {s.topic}
                </span>
                <span>
                  {s.year ?? "Undated"} · {s.type}
                </span>
              </div>
              <h2 id={`source-${s.id}`} tabIndex={-1}>
                {s.title}
              </h2>
              <p className="source-byline">
                {s.authors}
                <br />
                {s.publication}
              </p>
              <p className="source-finding">{s.finding}</p>
              <div className="model-use" data-use={s.status}>
                <UseIcon size={16} aria-hidden="true" /> {s.status}
              </div>
              <dl className="source-access">
                <dt>
                  <Eye size={15} aria-hidden="true" /> Access & review scope
                </dt>
                <dd>{s.access}</dd>
                {s.reviewed && (
                  <>
                    <dt>Appraisal checked</dt>
                    <dd>
                      <time dateTime={s.reviewed}>{s.reviewed}</time>
                    </dd>
                  </>
                )}
              </dl>
              <details>
                <summary>Methods, limitations & interpretation</summary>
                <dl>
                  <dt>Study design</dt>
                  <dd>{s.methods}</dd>
                  <dt>Limitations & critical reading</dt>
                  <dd>{s.limitations}</dd>
                  <dt>Our interpretation for the model</dt>
                  <dd>{s.implication}</dd>
                  {s.related?.length ? (
                    <>
                      <dt>Related record</dt>
                      <dd>
                        {s.related.map((link) => (
                          <External key={link.url} href={link.url}>
                            {link.label}
                          </External>
                        ))}
                      </dd>
                    </>
                  ) : null}
                  <dt>
                    Source reproduction rights · checked{" "}
                    {sourceRights(s.id).reviewed}
                  </dt>
                  <dd>
                    <strong>{sourceRights(s.id).status}.</strong>{" "}
                    {sourceRights(s.id).note}{" "}
                    <External href={sourceRights(s.id).url}>
                      Reuse guidance
                    </External>
                  </dd>
                </dl>
              </details>
              <div className="source-footer">
                <span>{s.doi ? `DOI ${s.doi}` : "Primary source"}</span>
                <External href={s.url}>Read source</External>
              </div>
            </article>
          );
        })}
      </div>
      {results.length > limit && (
        <div className="research-more">
          <p className="caption">
            Showing {limit} of {results.length} matching sources
          </p>
          <button
            className="button secondary"
            aria-controls="research-cards"
            onClick={() => {
              const next = results[limit];
              setLimit(limit + 12);
              requestAnimationFrame(() =>
                document.getElementById(`source-${next.id}`)?.focus(),
              );
            }}
          >
            Show {Math.min(12, results.length - limit)} more sources
          </button>
        </div>
      )}
    </>
  );
}
