import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import type { Recipe } from "../../domain/schema";
import type { Calculation } from "../../domain/model";
import { fmt } from "../../domain/model";
import { Field, Note } from "../../shared/ui";
import Select from "../../shared/Select";
import ReferenceLink from "../../shared/ReferenceLink";

function AdditiveSection({
  label,
  amount,
  description,
  children,
}: {
  label: string;
  amount: number;
  description?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(amount !== 0);
  return (
    <details
      className="additive-section"
      data-added={amount !== 0}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        <ChevronRight size={16} aria-hidden="true" />
        <span className="additive-label">
          <span>{label}</span>
          {amount !== 0 && description && <small>{description}</small>}
        </span>
        <span className="additive-amount">
          {Number.isFinite(amount) && amount >= 0
            ? `${amount} g`
            : "Check amount"}
        </span>
      </summary>
      <div className="additive-fields">{children}</div>
    </details>
  );
}

export default function AdditivesEditor({
  recipe,
  calculation,
  change,
}: {
  recipe: Recipe;
  calculation: Calculation | null;
  change: (patch: Partial<Recipe>) => void;
}) {
  return (
    <>
      <p className="caption">
        Open an ingredient to edit it. Set its amount to 0 to remove it.
      </p>
      <div className="additive-list">
        <AdditiveSection
          label="Citric acid"
          amount={recipe.citric}
          description={`${recipe.acidForm === "anhydrous" ? "Anhydrous" : "Monohydrate"} · ${recipe.lyeMode === "manual" ? "Manual NaOH" : recipe.compensate ? "Extra NaOH on" : "Extra NaOH off"}`}
        >
          <Field
            validate
            label="Citric acid"
            value={recipe.citric}
            onChange={(citric) => change({ citric })}
            min={0}
            max={5000}
            step={0.5}
            unit="g"
          />
          <label className="field">
            <span>Citric acid form</span>
            <Select
              label="Citric acid form"
              value={recipe.acidForm}
              onValueChange={(value) =>
                change({
                  acidForm: value as Recipe["acidForm"],
                })
              }
            >
              <option value="anhydrous">Anhydrous · no crystal water</option>
              <option value="monohydrate">
                Monohydrate · includes crystal water
              </option>
            </Select>
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={recipe.compensate}
              disabled={recipe.lyeMode === "manual"}
              onChange={(e) => change({ compensate: e.target.checked })}
            />
            Add the extra NaOH needed for acid
          </label>
          <p className="caption">
            {recipe.lyeMode === "manual"
              ? "Manual mode uses your entered NaOH weight; include the acid’s extra lye requirement."
              : "When checked, acid’s extra lye is added after the oil discount."}{" "}
          </p>
          {calculation && (
            <div className="inline-stat">
              Pure NaOH needed for acid{" "}
              <strong>{fmt(calculation.acidDemand, 2)} g</strong>
            </div>
          )}
        </AdditiveSection>
        <AdditiveSection
          label="Pre-made trisodium citrate"
          amount={recipe.sodiumCitrate}
          description={
            recipe.citrateForm === "anhydrous" ? "Anhydrous" : "Dihydrate"
          }
        >
          <Field
            validate
            label="Pre-made trisodium citrate"
            value={recipe.sodiumCitrate}
            onChange={(sodiumCitrate) => change({ sodiumCitrate })}
            unit="g"
            min={0}
            max={5000}
            step={0.5}
          />
          <label className="field">
            <span>Trisodium citrate form</span>
            <Select
              label="Trisodium citrate form"
              value={recipe.citrateForm}
              onValueChange={(v) =>
                change({ citrateForm: v as Recipe["citrateForm"] })
              }
            >
              <option value="anhydrous">Anhydrous · no crystal water</option>
              <option value="dihydrate">
                Dihydrate · includes crystal water
              </option>
            </Select>
          </label>
          <p className="caption">
            Use pure trisodium citrate in the selected form, not a solution. No
            extra NaOH is added for this salt.
          </p>
          {calculation && recipe.sodiumCitrate > 0 && (
            <p className="caption">
              Crystal water: {fmt(calculation.citrateWater, 2)} g
            </p>
          )}
        </AdditiveSection>
        <AdditiveSection
          label="Dry sodium gluconate"
          amount={recipe.sodiumGluconate}
        >
          <Field
            validate
            label="Dry sodium gluconate"
            value={recipe.sodiumGluconate}
            onChange={(sodiumGluconate) => change({ sodiumGluconate })}
            unit="g"
            min={0}
            max={5000}
            step={0.5}
            hint="Pure, dry sodium salt only; not an acid or solution. No extra NaOH is added."
          />
        </AdditiveSection>
        <AdditiveSection
          label="Added glycerol solution"
          amount={recipe.glycerol}
          description={`${recipe.glycerolConcentration}% glycerol`}
        >
          <Field
            validate
            label="Added glycerol solution"
            value={recipe.glycerol}
            onChange={(glycerol) => change({ glycerol })}
            unit="g"
            min={0}
            max={10000}
            step={0.5}
          />
          <Field
            validate
            label="Glycerol content"
            value={recipe.glycerolConcentration}
            onChange={(glycerolConcentration) =>
              change({ glycerolConcentration })
            }
            unit="% mass"
            min={0}
            max={100}
            step={0.1}
            definition="as-received"
            hint="% of the material you weigh; the rest must be water. Not for crude glycerol."
          />
          {calculation && recipe.glycerol > 0 && (
            <p className="caption">
              Added glycerol: {fmt(calculation.addedGlycerol, 2)} g · Carrier
              water: {fmt(calculation.glycerolWater, 2)} g
            </p>
          )}
        </AdditiveSection>
        <AdditiveSection
          label="Sorbitol / water material"
          amount={recipe.sorbitol}
          description={`${recipe.sorbitolConcentration}% sorbitol`}
        >
          <Field
            validate
            value={recipe.sorbitol}
            onChange={(sorbitol) => change({ sorbitol })}
            unit="g"
            min={0}
            max={10000}
            step={0.5}
            label="Sorbitol / water material"
          />
          <Field
            validate
            label="Sorbitol content"
            value={recipe.sorbitolConcentration}
            onChange={(sorbitolConcentration) =>
              change({ sorbitolConcentration })
            }
            unit="% mass"
            min={0}
            max={100}
            step={0.1}
            definition="as-received"
            hint="100% for pure powder. For solutions, enter % sorbitol; the rest must be water. Mixed syrups are excluded."
          />
          {calculation && recipe.sorbitol > 0 && (
            <p className="caption">
              Retained sorbitol: {fmt(calculation.addedSorbitol, 2)} g · Carrier
              water: {fmt(calculation.sorbitolWater, 2)} g
            </p>
          )}
        </AdditiveSection>
        <AdditiveSection label="Kaolin powder" amount={recipe.kaolin}>
          <Field
            validate
            label="Kaolin powder"
            value={recipe.kaolin}
            onChange={(kaolin) => change({ kaolin })}
            unit="g"
            min={0}
            max={5000}
            step={0.5}
            hint="Unmodified cosmetic-grade powder; enter its as-weighed mass. Include any dispersion water separately in your records."
          />
          <p className="caption">
            The scenario retains the full powder mass; its moisture, water
            binding and effects on texture or skin are not modeled. Check grade
            and particle size.
          </p>
        </AdditiveSection>
        <AdditiveSection
          label="Colloidal oatmeal powder"
          amount={recipe.oatmeal}
        >
          <Field
            validate
            label="Colloidal oatmeal powder"
            value={recipe.oatmeal}
            onChange={(oatmeal) => change({ oatmeal })}
            unit="g"
            min={0}
            max={5000}
            step={0.5}
            hint="Use an identified powder, not an extract or premixed preparation. Record the lot and any dispersion water."
          />
          <p className="caption">
            The scenario carries the entire as-weighed powder as nominal
            retained mass; moisture, oat lipids, reactions and water binding are
            not resolved. This is not a prediction of skin benefit, stability or
            cure.
          </p>
        </AdditiveSection>
        <AdditiveSection label="Sodium chloride" amount={recipe.salt}>
          <Field
            validate
            label="Sodium chloride"
            value={recipe.salt}
            onChange={(salt) => change({ salt })}
            unit="g"
            min={0}
            max={10000}
            step={0.5}
          />
        </AdditiveSection>
        <AdditiveSection
          label="Sodium lactate solution (60%)"
          amount={recipe.lactate}
        >
          <Field
            validate
            label="Sodium lactate solution (60%)"
            value={recipe.lactate}
            onChange={(lactate) => change({ lactate })}
            unit="g"
            min={0}
            max={10000}
            step={0.5}
            hint="60% retained sodium lactate and 40% water by mass."
          />
        </AdditiveSection>
        <AdditiveSection
          label="Other retained neutral additive"
          amount={recipe.fragrance}
        >
          <Field
            validate
            label="Other retained neutral additive"
            value={recipe.fragrance}
            onChange={(fragrance) => change({ fragrance })}
            unit="g"
            min={0}
            max={5000}
            step={0.5}
            hint="Use only an identified, nonvolatile material known not to react with alkali."
          />
          {recipe.fragrance === 0 && (
            <Note>
              This is a retained-mass placeholder, not a fragrance input. Do not
              enter fragrance or essential oils, oils, acids, milk, volatile
              materials, or ingredients with unknown or reactive chemistry. No
              effects are predicted.
            </Note>
          )}
        </AdditiveSection>
      </div>
      {(recipe.kaolin > 0 || recipe.oatmeal > 0) && (
        <Note tone="warning">
          Powder inventories are nominal retained-mass scenarios. Powder
          moisture and any extra dispersion water are not separately counted;
          oat constituents and reactions are not resolved. The calculated lye
          does not account for possible oat alkali demand. Record these
          limitations with the batch.
        </Note>
      )}
      {recipe.fragrance > 0 && (
        <Note tone="warning">
          This saved value uses a legacy field previously labeled Fragrance. The
          current model treats it as inert, nonvolatile retained mass. Check
          what material it represents before relying on the results; fragrance,
          essential oils, volatile or reactive ingredients are not supported.
        </Note>
      )}
      <ReferenceLink page="model" fragment="ingredient-notes">
        Ingredient grades & calculation notes →
      </ReferenceLink>
    </>
  );
}
