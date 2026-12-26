import OilIcon from "../../shared/OilIcon";
import { useId, useState } from "react";
import OilBlendHandles from "./OilBlendAdjustment";
import BarDetailsToggle from "../../shared/BarDetailsToggle";
import { Plus, X } from "lucide-react";
import type { Recipe } from "../../domain/schema";
import { recipeSchema } from "../../domain/schema";
import { oils, oilById } from "../../data/oils";
import { fmt } from "../../domain/model";
import type { Calculation } from "../../domain/model";
import { External, Field, Note } from "../../shared/ui";
import Select from "../../shared/Select";
import { oilColor } from "../../shared/palette";
import { Term } from "../../shared/ReferenceLink";

type OilAlkaliEditorProps = {
  recipe: Recipe;
  calculation: Calculation | null;
  change: (patch: Partial<Recipe>) => void;
  updateOil: (index: number, patch: Partial<Recipe["oils"][number]>) => void;
};

export default function OilAlkaliEditor({
  recipe,
  calculation,
  change,
  updateOil,
}: OilAlkaliEditorProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [showBars, setShowBars] = useState(false);
  const rowsId = useId();
  const [dragOils, setDragOils] = useState<Recipe["oils"] | null>(null);
  const shownOils = dragOils ?? recipe.oils;
  const noOilMass = recipe.oils.every((oil) => oil.grams === 0);
  const calculatedMode = recipe.lyeMode === "calculated";
  const [focusedAlkali, setFocusedAlkali] = useState<
    "discount" | "manualLye" | null
  >(null);
  const active = preview ?? selected;
  const activeOil = active === null ? null : shownOils[active];
  const selectOil = (index: number) =>
    setSelected(selected === index ? null : index);
  return (
    <>
      <div className="section-label">
        <span>Oil blend</span>
        <span>Weight (g)</span>
      </div>
      {noOilMass && (
        <small
          className="field-error"
          role="alert"
          id={`${rowsId}-total-error`}
        >
          Enter a positive weight for at least one oil.
        </small>
      )}
      {calculation && (
        <div className="blend-overview">
          <div
            className="blend-strip"
            role="group"
            aria-label="Oil blend by mass"
          >
            {shownOils.map(
              (o, i) =>
                o.grams > 0 && (
                  <span
                    key={i}
                    className={`blend-segment${active === i ? " is-active" : ""}`}
                    aria-hidden="true"
                    style={{
                      width: `${(o.grams / calculation.totalOil) * 100}%`,
                      background: oilColor(o.id),
                    }}
                  >
                    {o.grams / calculation.totalOil >= 0.08 && (
                      <span aria-hidden="true">{i + 1}</span>
                    )}
                  </span>
                ),
            )}
            <OilBlendHandles
              oils={shownOils}
              onPreview={(oils, index) => {
                setDragOils(oils);
                setSelected(index);
                setPreview(null);
              }}
              onCommit={(oils) => {
                change({ oils });
                setDragOils(null);
              }}
              onCancel={() => setDragOils(null)}
              onInspect={setSelected}
            />
          </div>
          <p className="caption blend-drag-hint">
            Drag dividers to rebalance at a fixed total. Use ← → for 0.1 g or
            Shift + ← → for 1 g.
          </p>
          <p className="blend-readout">
            {activeOil && active !== null ? (
              <>
                <span>
                  {active + 1}. {oilById(activeOil.id).name}
                </span>
                <span>
                  {fmt(activeOil.grams)} g ·{" "}
                  {fmt((activeOil.grams / calculation.totalOil) * 100)}%
                </span>
              </>
            ) : (
              "Select a number to inspect an oil."
            )}
          </p>
          <BarDetailsToggle
            expanded={showBars}
            onToggle={() => setShowBars(!showBars)}
            controls={rowsId}
          />
        </div>
      )}
      <div className="oil-rows" id={rowsId}>
        {shownOils.map((o, i) => (
          <div
            className={`oil-row-wrap${active === i ? " oil-row-active" : ""}`}
            key={i}
          >
            <div className="oil-row">
              <button
                className="oil-index"
                aria-label={`Inspect oil ${i + 1}: ${oilById(o.id).name}`}
                aria-description={
                  calculation
                    ? `${fmt(o.grams)} g, ${fmt((o.grams / calculation.totalOil) * 100)}% of oils`
                    : undefined
                }
                aria-pressed={selected === i}
                onClick={() => selectOil(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPreview(i);
                }}
                onPointerLeave={() => setPreview(null)}
                onFocus={() => setPreview(i)}
                onBlur={() => setPreview(null)}
              >
                {i + 1}
              </button>
              <Select
                label={`Oil ${i + 1}`}
                value={o.id}
                renderIcon={(id) => <OilIcon id={id} />}
                onValueChange={(value) =>
                  updateOil(i, {
                    id: value,
                    sap: null,
                  })
                }
              >
                {oils.map((oil) => (
                  <option key={oil.id} value={oil.id}>
                    {oil.name}
                  </option>
                ))}
              </Select>
              <input
                aria-label={`Oil ${i + 1} grams`}
                aria-invalid={
                  !Number.isFinite(o.grams) ||
                  o.grams < 0 ||
                  o.grams > 100000 ||
                  noOilMass ||
                  undefined
                }
                aria-describedby={
                  noOilMass
                    ? `${rowsId}-total-error`
                    : !Number.isFinite(o.grams) ||
                        o.grams < 0 ||
                        o.grams > 100000
                      ? `${rowsId}-mass-${i}-error`
                      : undefined
                }
                type="number"
                min="0"
                max="100000"
                step="1"
                value={Number.isFinite(o.grams) ? o.grams : ""}
                onChange={(e) =>
                  updateOil(i, {
                    grams: e.target.value === "" ? NaN : Number(e.target.value),
                  })
                }
              />
              <button
                className="icon-button"
                aria-label={`Remove oil ${i + 1}`}
                disabled={recipe.oils.length === 1}
                onClick={() => {
                  setSelected(null);
                  setPreview(null);
                  change({ oils: recipe.oils.filter((_, j) => j !== i) });
                }}
              >
                <X size={15} />
              </button>
            </div>
            {(!Number.isFinite(o.grams) || o.grams < 0 || o.grams > 100000) && (
              <small
                className="field-error"
                role="alert"
                id={`${rowsId}-mass-${i}-error`}
              >
                Enter a weight from 0 to 100,000 g.
              </small>
            )}
            {calculation && showBars && (
              <div className="oil-share">
                <div className="share-track" aria-hidden="true">
                  <span
                    style={{
                      width: `${(o.grams / calculation.totalOil) * 100}%`,
                    }}
                  />
                </div>
                <span>
                  {fmt((o.grams / calculation.totalOil) * 100)}% of oils
                </span>
              </div>
            )}
            <details className="sap-detail">
              <summary>
                {calculation && !showBars && (
                  <>{fmt((o.grams / calculation.totalOil) * 100)}% of oils · </>
                )}
                SAP {o.sap ?? (oilById(o.id).sap[0] + oilById(o.id).sap[1]) / 2}{" "}
                mg KOH/g
              </summary>
              <p>
                {oilById(o.id).note} Reference range{" "}
                {oilById(o.id).sap.join("–")} mg KOH/g.{" "}
                <External href={oilById(o.id).source}>Source</External>
              </p>
              <label className="field">
                <span>Supplier SAP override (mg KOH/g)</span>
                <input
                  type="number"
                  aria-label={`Oil ${i + 1} SAP override`}
                  aria-invalid={
                    (o.sap !== null && (o.sap < 50 || o.sap > 350)) || undefined
                  }
                  aria-describedby={
                    o.sap !== null && (o.sap < 50 || o.sap > 350)
                      ? `${rowsId}-sap-${i}-error`
                      : undefined
                  }
                  min="50"
                  max="350"
                  step="0.1"
                  value={o.sap ?? ""}
                  placeholder="Use reference midpoint"
                  onChange={(e) =>
                    updateOil(i, {
                      sap:
                        e.target.value === "" ? null : Number(e.target.value),
                    })
                  }
                />
                {o.sap !== null && (o.sap < 50 || o.sap > 350) && (
                  <small
                    className="field-error"
                    role="alert"
                    id={`${rowsId}-sap-${i}-error`}
                  >
                    Enter a value from 50 to 350 or clear it to use the
                    reference midpoint.
                  </small>
                )}
              </label>
              <small>
                An override is treated as exact for this sensitivity
                calculation. The illustrative fatty-acid profile stays
                unchanged.
              </small>
            </details>
          </div>
        ))}
      </div>
      <button
        className="text-button"
        disabled={recipe.oils.length >= 20}
        onClick={() =>
          change({
            oils: [
              ...recipe.oils,
              {
                id:
                  oils.find((o) => !recipe.oils.some((x) => x.id === o.id))
                    ?.id ?? "olive",
                grams: 0,
                sap: null,
              },
            ],
          })
        }
      >
        <Plus size={15} />
        Add oil
      </button>
      <div className="oil-total">
        <span>Total oils</span>
        <strong>
          {calculation ? fmt(calculation.totalOil, 0) : "—"} <small>g</small>
        </strong>
      </div>
      <div className="section-label">
        <span>Alkali & water</span>
      </div>
      <label className="field">
        <span>Alkali entry</span>
        <Select
          label="Alkali entry"
          value={recipe.lyeMode}
          onValueChange={(value) =>
            change({
              lyeMode: value as Recipe["lyeMode"],
            })
          }
        >
          <option value="calculated">Calculate from lye discount</option>
          <option value="manual">Enter weighed NaOH reagent</option>
        </Select>
      </label>
      <div className="two-fields">
        {(calculatedMode ||
          focusedAlkali === "discount" ||
          !recipeSchema.shape.discount.safeParse(recipe.discount).success) && (
          <Field
            validate
            label="Lye discount"
            definition="lye-discount"
            value={recipe.discount}
            onChange={(discount) => change({ discount })}
            unit="%"
            min={-10}
            max={30}
            step={0.5}
            hint={
              calculatedMode
                ? undefined
                : "Correct this saved discount to keep it available for calculated mode."
            }
            onFocus={() => setFocusedAlkali("discount")}
            onBlur={() => setFocusedAlkali(null)}
          />
        )}
        {(!calculatedMode ||
          focusedAlkali === "manualLye" ||
          !recipeSchema.shape.manualLye.safeParse(recipe.manualLye)
            .success) && (
          <Field
            validate
            label="NaOH reagent"
            value={recipe.manualLye}
            onChange={(manualLye) => change({ manualLye })}
            unit="g"
            min={0}
            max={50000}
            step={0.1}
            hint={
              calculatedMode
                ? "Correct this saved reagent amount to keep it available for manual mode."
                : undefined
            }
            onFocus={() => setFocusedAlkali("manualLye")}
            onBlur={() => setFocusedAlkali(null)}
          />
        )}
        <Field
          validate
          label="NaOH purity"
          definition="naoh-purity"
          value={recipe.purity}
          onChange={(purity) => change({ purity })}
          unit="%"
          min={50}
          max={100}
          step={0.1}
        />
      </div>
      {recipe.lyeMode === "calculated" && recipe.discount < 0 && (
        <Note tone="warning">
          A negative setting increases calculated NaOH above the midpoint
          oil-demand estimate. It can leave NaOH unconsumed in the model; this
          calculation is not a safety check.
        </Note>
      )}
      <Field
        validate
        label="Lye solution concentration"
        definition="lye-concentration"
        value={recipe.concentration}
        onChange={(concentration) => change({ concentration })}
        unit="%"
        min={15}
        max={50}
        step={0.5}
        hint="Active NaOH ÷ (active NaOH + added water), by mass. Ingredient-solution water is separate."
      />
      {calculation && (
        <div className="lye-summary">
          <div>
            <span>NaOH reagent</span>
            <strong>
              {fmt(calculation.lye)} <small>g</small>
            </strong>
          </div>
          <div>
            <span>Added water</span>
            <strong>
              {fmt(calculation.water)} <small>g</small>
            </strong>
          </div>
        </div>
      )}
      <p className="caption">
        Check your supplier’s <Term id="sap">SAP value</Term> and purity. A lye
        discount does not measure final superfat.
      </p>
    </>
  );
}
