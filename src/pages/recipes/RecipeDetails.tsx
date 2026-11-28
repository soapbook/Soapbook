import IngredientName from "../../shared/IngredientName";
import SectionTitle from "../../shared/SectionTitle";
import { usePreferences } from "../../shared/PreferencesContext";
import type { TemperatureEntry } from "../../domain/preferences";
import { formatTemperature } from "../../domain/preferences";
import { useState } from "react";
import type { Recipe } from "../../domain/schema";
import { oilById } from "../../data/oils";
import { fmt } from "../../domain/model";
import { Note } from "../../shared/ui";
import { oilInputRows, sameOilInputs } from "../../domain/recipes";

const fields: [Exclude<keyof Recipe, "name" | "oils">, string, string?][] = [
  ["method", "Process"],
  ["discount", "Target alkali discount", "%"],
  ["purity", "NaOH purity", "%"],
  ["concentration", "Lye concentration", "%"],
  ["lyeMode", "Alkali mode"],
  ["manualLye", "Manual NaOH input (manual mode only)", "g"],
  ["temperatureK", "Initial temperature", "K"],
  ["ambientK", "Ambient temperature", "K"],
  ["holdHours", "Hot-process hold", "h"],
  ["coolingHours", "Cooling time constant", "h"],
  ["t95", "95% reaction time at 40 °C", "h"],
  ["activation", "Activation energy", "kJ/mol"],
  ["halfLife", "Drying half-life", "days"],
  ["waterFloor", "Water floor (% initial water)", "%"],
  ["unmoldHours", "Unmolding time", "h"],
  ["citric", "Citric acid", "g"],
  ["acidForm", "Citric acid form"],
  ["compensate", "Compensate acid with NaOH"],
  ["salt", "Salt", "g"],
  ["lactate", "Sodium lactate solution (60%)", "g"],
  ["glycerol", "Added glycerol solution", "g"],
  ["glycerolConcentration", "Glycerol content", "% mass"],
  ["sorbitol", "Sorbitol / water material", "g"],
  ["sorbitolConcentration", "Sorbitol content", "% mass"],
  ["sodiumCitrate", "Pre-made trisodium citrate", "g"],
  ["sodiumGluconate", "Dry sodium gluconate", "g"],
  ["kaolin", "Kaolin powder", "g"],
  ["oatmeal", "Colloidal oatmeal powder", "g"],
  ["citrateForm", "Trisodium citrate form"],
  ["fragrance", "Legacy neutral-additive mass", "g"],
];
const display = (v: Recipe[(typeof fields)[number][0]], unit = "") =>
  typeof v === "boolean"
    ? v
      ? "Yes"
      : "No"
    : typeof v === "number"
      ? `${fmt(v, 2)} ${unit}`
      : String(v).replace("cold", "Cold process").replace("hot", "Hot process");

export default function RecipeDetails({
  recipe,
  compare,
}: {
  recipe: Recipe;
  compare?: Recipe;
}) {
  const preferences = usePreferences();
  const renderValue = (
    v: Recipe[(typeof fields)[number][0]],
    unit?: string,
    entry?: TemperatureEntry,
  ) =>
    unit === "K" && typeof v === "number"
      ? formatTemperature(v, preferences.temperatureUnits, entry)
      : display(v, unit);
  const [differences, setDifferences] = useState(false);
  const oilIds = [
    ...new Set([...recipe.oils, ...(compare?.oils ?? [])].map((o) => o.id)),
  ];
  const oilText = (r: Recipe, id: string) => {
    const rows = oilInputRows(r, id);
    if (!rows.length) return "—";
    const mass = rows.reduce((n, o) => n + o.grams, 0);
    const total = r.oils.reduce((n, o) => n + o.grams, 0);
    return `${fmt(mass)} g · ${fmt((mass / total) * 100)}% · ${rows.map((o) => `${fmt(o.grams, 2)} g at SAP ${o.sap === null ? "reference range" : fmt(o.sap, 2) + " mg KOH/g"}`).join("; ")}`;
  };
  const rows: [string, string, string, boolean][] = [
    ...oilIds.map(
      (id) =>
        [
          oilById(id).name,
          oilText(recipe, id),
          compare ? oilText(compare, id) : "",
          !!compare && !sameOilInputs(recipe, compare, id),
        ] as [string, string, string, boolean],
    ),
    ...fields.map(
      ([key, label, unit]) =>
        [
          key === "t95"
            ? `95% reaction time at ${formatTemperature(313.15, preferences.temperatureUnits)}`
            : label,
          renderValue(
            recipe[key],
            unit,
            key === "temperatureK"
              ? recipe.temperatureEntry
              : key === "ambientK"
                ? recipe.ambientEntry
                : undefined,
          ),
          compare
            ? renderValue(
                compare[key],
                unit,
                key === "temperatureK"
                  ? compare.temperatureEntry
                  : key === "ambientK"
                    ? compare.ambientEntry
                    : undefined,
              )
            : "",
          !!compare && recipe[key] !== compare[key],
        ] as [string, string, string, boolean],
    ),
  ];
  const oilLabels = new Map(oilIds.map((id) => [oilById(id).name, id]));
  return (
    <section className="panel sheet">
      <div className="panel-heading">
        <SectionTitle icon={compare ? "comparison" : "workbench"}>
          {compare ? "Formulation comparison" : "Formulation & process"}
        </SectionTitle>
        {compare && (
          <label className="recipe-check">
            <input
              type="checkbox"
              checked={differences}
              onChange={(e) => setDifferences(e.target.checked)}
            />{" "}
            Differences only
          </label>
        )}
      </div>
      {[recipe, compare].some((entry) => (entry?.fragrance ?? 0) > 0) && (
        <Note tone="warning">
          A saved recipe has mass under a legacy field previously labeled
          Fragrance. Current calculations treat it as inert, nonvolatile
          retained mass. Verify the material before relying on its calculated
          results; fragrance, volatile or reactive materials are not supported.
        </Note>
      )}
      {compare && (
        <p className="caption narrow-table-hint">
          Scroll the table to see both recipes.
        </p>
      )}
      <div
        className={`table-scroll${compare ? " comparison-scroll" : ""}`}
        role="region"
        aria-label="Formulation and process table"
        tabIndex={0}
      >
        <table className="recipe-detail-table">
          <thead>
            <tr>
              <th>Ingredient / setting</th>
              <th>{recipe.name}</th>
              {compare && <th>{compare.name}</th>}
            </tr>
          </thead>
          <tbody>
            {rows
              .filter((r) => !compare || !differences || r[3])
              .map(([label, value, other, changed]) => (
                <tr key={label} className={changed ? "recipe-difference" : ""}>
                  <th scope="row">
                    {oilLabels.has(label) ? (
                      <IngredientName id={oilLabels.get(label)!} />
                    ) : (
                      label
                    )}
                  </th>
                  <td>{value}</td>
                  {compare && <td>{other}</td>}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {compare && (
        <p className="caption">
          Values are rounded for display; highlights compare the entered values.
        </p>
      )}
      {compare && differences && rows.every((r) => !r[3]) && (
        <p className="muted">
          These formulations have identical ingredients and settings.
        </p>
      )}
    </section>
  );
}
