import MethodLabel from "../../shared/MethodLabel";
import { usePreferences } from "../../shared/PreferencesContext";
import { formatTemperature, toKelvin } from "../../domain/preferences";
import type { Recipe } from "../../domain/schema";
import { recipeSchema } from "../../domain/schema";
import { Field } from "../../shared/ui";
import ReferenceLink from "../../shared/ReferenceLink";
import { useState } from "react";

export default function ProcessEditor({
  recipe,
  change,
}: {
  recipe: Recipe;
  change: (patch: Partial<Recipe>) => void;
}) {
  const preferences = usePreferences();
  const hot = recipe.method === "hot";
  const [holdFocused, setHoldFocused] = useState(false);
  return (
    <>
      <div className="section-label">
        <span>MAKING CONDITIONS</span>
      </div>
      <div className="segmented">
        <button
          className={recipe.method === "cold" ? "active" : ""}
          onClick={() =>
            change({
              method: "cold",
              temperatureK: 313.15,
              temperatureEntry: { value: 40, unit: "C" },
            })
          }
        >
          <MethodLabel method="cold" />
        </button>
        <button
          className={recipe.method === "hot" ? "active" : ""}
          onClick={() =>
            change({
              method: "hot",
              temperatureK: 343.15,
              temperatureEntry: { value: 70, unit: "C" },
            })
          }
        >
          <MethodLabel method="hot" />
        </button>
      </div>
      <div className="two-fields">
        <Field
          validate
          label={
            recipe.method === "hot"
              ? "Held temperature"
              : "Starting temperature"
          }
          value={recipe.temperatureK}
          temperatureEntry={recipe.temperatureEntry}
          onTemperatureEntry={(temperatureEntry) =>
            change({
              temperatureEntry,
              temperatureK: toKelvin(
                temperatureEntry.value,
                temperatureEntry.unit,
              ),
            })
          }
          onChange={(temperatureK) => change({ temperatureK })}
          unit="K"
          min={288.15}
          max={368.15}
        />
        <Field
          validate
          label="Ambient temperature"
          value={recipe.ambientK}
          temperatureEntry={recipe.ambientEntry}
          onTemperatureEntry={(ambientEntry) =>
            change({
              ambientEntry,
              ambientK: toKelvin(ambientEntry.value, ambientEntry.unit),
            })
          }
          onChange={(ambientK) => change({ ambientK })}
          unit="K"
          min={278.15}
          max={313.15}
        />
      </div>
      {(hot ||
        holdFocused ||
        !recipeSchema.shape.holdHours.safeParse(recipe.holdHours).success) && (
        <Field
          validate
          label="Heated hold"
          value={recipe.holdHours}
          onChange={(holdHours) => change({ holdHours })}
          unit="h"
          min={0}
          max={12}
          step={0.5}
          hint={
            hot
              ? undefined
              : "Correct this saved hold time to keep it available for hot process."
          }
          onFocus={() => setHoldFocused(true)}
          onBlur={() => setHoldFocused(false)}
        />
      )}
      <Field
        validate
        label="Unmolding / drying start"
        value={recipe.unmoldHours}
        onChange={(unmoldHours) => change({ unmoldHours })}
        unit="h"
        min={0}
        max={168}
      />
      <p className="caption">
        Charts follow your entered temperatures; they do not predict
        self-heating or cooking water loss.
      </p>
      <details className="chart-assumptions">
        <summary>Chart assumptions</summary>
        <p className="caption">
          Adjust the example curves here.{" "}
          <ReferenceLink page="model" fragment="reaction-notes">
            How the charts work
          </ReferenceLink>
        </p>
        <Field
          validate
          label="Cooling time constant"
          definition="cooling-time"
          value={recipe.coolingHours}
          onChange={(coolingHours) => change({ coolingHours })}
          unit="h"
          min={0.25}
          max={48}
          step={0.25}
        />
        <div className="section-label">
          <span>REACTION SCENARIO</span>
          <span className="assumption">Example curve</span>
        </div>
        <Field
          validate
          label="Time to 95% of reaction limit"
          definition="t95"
          hint={`Reference temperature: ${formatTemperature(313.15, preferences.temperatureUnits)}`}
          value={recipe.t95}
          onChange={(t95) => change({ t95 })}
          unit="h"
          min={0.25}
          max={96}
          step={0.25}
        />
        <Field
          validate
          label="Assumed activation energy"
          definition="activation-energy"
          value={recipe.activation}
          onChange={(activation) => change({ activation })}
          unit="kJ/mol"
          min={0}
          max={100}
        />
        <div className="section-label">
          <span>DRYING SCENARIO</span>
          <span className="assumption">Example curve</span>
        </div>
        <Field
          validate
          label="Drying half-life"
          definition="drying-half-life"
          value={recipe.halfLife}
          onChange={(halfLife) => change({ halfLife })}
          unit="days"
          min={0.5}
          max={100}
          step={0.5}
        />
        <Field
          validate
          label="Residual water floor"
          definition="water-floor"
          value={recipe.waterFloor}
          onChange={(waterFloor) => change({ waterFloor })}
          unit="%"
          min={0}
          max={50}
          hint="% of initial batch water, not % of the finished bar."
        />
      </details>
    </>
  );
}
