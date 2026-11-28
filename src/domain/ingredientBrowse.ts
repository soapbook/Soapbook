import type {
  OtherIngredient,
  IngredientOrigin,
  IngredientFamily,
  Provenance,
} from "../data/ingredients";
import {
  originLabels,
  processLabels,
  ingredientFamilyLabels,
  oilProvenance,
} from "../data/ingredients";
import type { Oil } from "../data/oils";
import {
  ingredientUses,
  oilGuidance,
  otherGuidance,
} from "../data/ingredientGuidance";
import type {
  IngredientGuide,
  IngredientUse,
} from "../data/ingredientGuidance";
import { z } from "zod";
import { otherIngredients } from "../data/ingredients";
import { additiveTrials, oilTrial } from "../data/ingredientTrials";
import type { IngredientTrial } from "../data/ingredientTrials";
import { factorEvidence } from "../data/evidence";

export const ingredientSectionSchema = z.enum(["oils", "additives"]);
export const ingredientComparisonSchema = z
  .array(z.enum(otherIngredients.map((item) => item.id)))
  .max(3)
  .refine((ids) => new Set(ids).size === ids.length);

/** Collection links take precedence over this tab's remembered section. */
export function ingredientSectionForFragment(fragment: string) {
  try {
    const id = decodeURIComponent(fragment.replace(/^#/, ""));
    if (id === "oil-comparison") return "oils";
    if (
      ["other-ingredients", "additive-picker", "additive-comparison"].includes(
        id,
      )
    )
      return "additives";
  } catch {
    // Invalid bookmarks still leave the remembered collection usable.
  }
  return undefined;
}

export function sortIngredientChoices(ingredients: readonly OtherIngredient[]) {
  return [...ingredients].sort(
    (a, b) =>
      Number(b.support === "Formulation") -
        Number(a.support === "Formulation") ||
      a.name.localeCompare(b.name, "en"),
  );
}

type SearchField = { label: string; text: string };

function guideFields(guide?: IngredientGuide): SearchField[] {
  return guide
    ? [
        { label: "Why use it", text: guide.why.text },
        { label: "Watch for", text: guide.watch.text },
        { label: "Evidence & limits", text: guide.evidence },
        {
          label: "Use case",
          text: guide.uses.map((use) => ingredientUses[use]).join(" "),
        },
      ]
    : [];
}

function searchTerms(query: string) {
  return query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
}

function matches(query: string, fields: SearchField[]) {
  const text = fields
    .map((field) => field.text)
    .join(" ")
    .toLocaleLowerCase();
  return searchTerms(query).every((term) => text.includes(term));
}

function trialFields(trial?: IngredientTrial): SearchField[] {
  if (!trial) return [];
  const evidence = factorEvidence[trial.factor];
  return [
    {
      label: "Batch comparison idea",
      text: [trial.change, evidence.controls, evidence.measurements].join(" "),
    },
  ];
}

function provenanceFields(data: Provenance): SearchField[] {
  return [
    {
      label: "Origin & processing",
      text: [
        originLabels[data.origin],
        data.feedstock,
        data.uncertainty,
        ...data.steps,
        ...processLabels.slice(data.processing[0], data.processing[1] + 1),
      ].join(" "),
    },
  ];
}

function oilFields(oil: Oil): SearchField[] {
  return [
    { label: "Ingredient", text: `${oil.id} ${oil.name}` },
    ...guideFields(oilGuidance[oil.id]),
    { label: "Source & grade notes", text: oil.note },
    ...provenanceFields(oilProvenance(oil.id)),
    ...trialFields(oilTrial),
  ];
}

function ingredientFields(item: OtherIngredient): SearchField[] {
  return [
    {
      label: "Ingredient",
      text: [
        item.name,
        item.id,
        item.role,
        ingredientFamilyLabels[item.family],
        item.support,
        item.support === "Formulation" ? "Recipe input" : "",
        originLabels[item.origin],
      ].join(" "),
    },
    ...guideFields(otherGuidance[item.id]),
    { label: "Grade & calculation notes", text: item.accounting },
    ...provenanceFields(item),
    ...trialFields(additiveTrials[item.id]),
  ];
}

/** Explain a match outside the chooser's visible name/metadata using its search index. */
function searchMatch(query: string, fields: SearchField[]) {
  const terms = searchTerms(query);
  if (!terms.length || !matches(query, fields)) return null;
  const hiddenTerms = terms.filter(
    (term) => !fields[0].text.toLocaleLowerCase().includes(term),
  );
  if (!hiddenTerms.length) return null;
  const ranked = fields
    .slice(1)
    .map((field) => ({
      ...field,
      hits: hiddenTerms.filter((term) =>
        field.text.toLocaleLowerCase().includes(term),
      ),
    }))
    .sort((a, b) => b.hits.length - a.hits.length);
  const field = ranked[0];
  if (!field?.hits.length) return null;
  const position = Math.min(
    ...field.hits.map((term) => field.text.toLocaleLowerCase().indexOf(term)),
  );
  // Keep short concerns whole, especially their opening condition or negation.
  let start = field.text.length <= 240 ? 0 : Math.max(0, position - 80);
  if (start > 0) start = field.text.indexOf(" ", start) + 1;
  let end = Math.min(field.text.length, start + 240);
  if (end < field.text.length) end = field.text.lastIndexOf(" ", end);
  return {
    label: field.label,
    text: `${start ? "…" : ""}${field.text.slice(start, end).trim()}${end < field.text.length ? "…" : ""}`,
  };
}

export const oilSearchMatch = (oil: Oil, query: string) =>
  searchMatch(query, oilFields(oil));
export const ingredientSearchMatch = (item: OtherIngredient, query: string) =>
  searchMatch(query, ingredientFields(item));
export function browseOils(
  oils: readonly Oil[],
  query: string,
  use: "all" | IngredientUse = "all",
) {
  return oils.filter(
    (o) =>
      (use === "all" || oilGuidance[o.id]?.uses.includes(use)) &&
      matches(query, oilFields(o)),
  );
}
export function browseIngredients(
  ingredients: readonly OtherIngredient[],
  filters: {
    query: string;
    origin: "all" | IngredientOrigin;
    support: "all" | OtherIngredient["support"];
    family?: "all" | IngredientFamily;
    use?: "all" | IngredientUse;
  },
) {
  return ingredients.filter(
    (i) =>
      (filters.origin === "all" || i.origin === filters.origin) &&
      (filters.support === "all" || i.support === filters.support) &&
      (!filters.family ||
        filters.family === "all" ||
        i.family === filters.family) &&
      (!filters.use ||
        filters.use === "all" ||
        otherGuidance[i.id]?.uses.includes(filters.use)) &&
      matches(filters.query, ingredientFields(i)),
  );
}
