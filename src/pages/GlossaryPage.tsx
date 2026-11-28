import { Search } from "lucide-react";
import { z } from "zod";
import { glossary } from "../data/glossary";
import { browseGlossary } from "../domain/glossary";
import useTabState from "../shared/useTabState";
import ReferenceLink from "../shared/ReferenceLink";

export default function GlossaryPage({
  fragment,
  onSearch,
}: {
  fragment: string;
  onSearch: () => void;
}) {
  const [query, setQuery] = useTabState(
    "glossary.query",
    "",
    z.string().max(200),
  );
  let linkedId = "";
  try {
    linkedId = decodeURIComponent(fragment.slice(1));
  } catch {
    /* Ignore malformed links. */
  }
  const shown = browseGlossary(query, linkedId);
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Glossary</h1>
          <p>
            Plain-language definitions for recipes, charts and measurements.
          </p>
        </div>
        <ReferenceLink page="manual" className="button secondary">
          How to use Soapbook
        </ReferenceLink>
      </div>
      <label className="field glossary-search">
        <span>
          <Search size={16} aria-hidden="true" /> Find a term
        </span>
        <input
          type="search"
          value={query}
          maxLength={200}
          placeholder="SAP, superfat, half-life…"
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch();
          }}
        />
      </label>
      <p className="caption" role="status">
        {shown.length} of {glossary.length} terms
      </p>
      <dl className="glossary-list">
        {shown.map((term) => (
          <div key={term.id} className="glossary-entry">
            <dt id={term.id} tabIndex={-1}>
              {term.label}
            </dt>
            <dd>
              {term.definition}{" "}
              <ReferenceLink
                page={term.reference}
                fragment={"section" in term ? term.section : undefined}
                className="glossary-more"
              >
                {term.reference === "research" ? "Research" : "Details"} →
              </ReferenceLink>
            </dd>
          </div>
        ))}
      </dl>
      {!shown.length && (
        <p className="empty-state">
          No terms match.{" "}
          <button className="text-button" onClick={() => setQuery("")}>
            Clear search
          </button>
        </p>
      )}
    </>
  );
}
