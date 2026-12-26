import ReferenceLink, { Term } from "../../shared/ReferenceLink";
import IngredientName from "../../shared/IngredientName";
import SectionTitle from "../../shared/SectionTitle";
import { useId, useMemo, useState } from "react";
import { z } from "zod";
import useTabState from "../../shared/useTabState";
import BarDetailsToggle from "../../shared/BarDetailsToggle";
import MassAccounting from "./MassAccounting";
import { componentColor, profileColors } from "../../shared/palette";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  GitCompareArrows,
  X,
  Table2,
} from "lucide-react";
import { Note } from "../../shared/ui";
import TimelineChart from "./TimelineChart";
import { endpoint, exportCSV, fmt, inventory } from "../../domain/model";
import type { Calculation } from "../../domain/model";
import { download } from "../../domain/storage";

export default function ResultsPanel({
  calc,
  baseline,
  baselineName = "Pinned baseline",
  currentName,
  clearBaseline,
  mode,
  hours,
  setHours,
  setMode,
  onModel,
  stateKey = "workbench.results",
}: {
  calc: Calculation;
  baseline: Calculation | null;
  baselineName?: string;
  currentName?: string;
  clearBaseline: () => void;
  mode: "making" | "curing";
  hours: number;
  setHours: (h: number) => void;
  setMode: (m: "making" | "curing") => void;
  onModel?: () => void;
  stateKey?: string;
}) {
  const [compositionUnit, setCompositionUnit] = useTabState(
    `${stateKey}.unit`,
    "g",
    z.enum(["g", "%"]),
  );
  const [showBars, setShowBars] = useTabState(
    `${stateKey}.bars`,
    false,
    z.boolean(),
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const rowsId = useId();
  const active = preview ?? selected;
  const selectComponent = (name: string) =>
    setSelected(selected === name ? null : name);
  const compositionValue = (mass: number, total: number) =>
    fmt(compositionUnit === "g" ? mass : total ? (mass / total) * 100 : 0);
  const p = inventory(calc, hours),
    end = endpoint(calc),
    base = baseline ? inventory(baseline, hours) : null;
  const tablePoints = useMemo(
    () =>
      (mode === "making"
        ? [0, 1, 4, 8, 12, 24, 48, 72]
        : [0, 1, 3, 7, 14, 21, 28, 42, 56].map((day) => day * 24)
      ).map((time) => inventory(calc, time)),
    [calc, mode],
  );
  const activeComponent = p.components.find((c) => c.name === active);
  const freeRisk = Math.max(...calc.range.map((r) => r.freeNaoh));
  return (
    <div className="results-sheet sheet">
      {baseline && (
        <div className="baseline-banner">
          <GitCompareArrows size={17} />
          <span>
            Comparing with <strong>{baseline.r.name}</strong>
            <span className="baseline-conditions">
              {baseline.r.lyeMode === "manual"
                ? "Manual NaOH"
                : `${baseline.r.discount}% discount`}
              , {fmt(baseline.totalOil)} g oils
            </span>
          </span>
          <button
            className="icon-button"
            aria-label="Clear baseline"
            onClick={clearBaseline}
          >
            <X size={15} />
          </button>
        </div>
      )}
      <div className="metrics">
        <div className="metric">
          <span>
            <Term id="conversion">Oil conversion limit</Term>
          </span>
          <strong>
            {fmt(calc.limit * 100)}
            <small>%</small>
          </strong>
          <span>Based on available lye</span>
        </div>
        <div className="metric">
          <span>
            Calculated <Term id="soap-salts">soap salts</Term>
          </span>
          <strong>
            {fmt(end.soap, 0)}
            <small>g</small>
          </strong>
          <span>If the reaction reaches its limit</span>
        </div>
        <div className="metric">
          <span>Initial batch mass</span>
          <strong>
            {fmt(calc.initialMass, 0)}
            <small>g</small>
          </strong>
          <span>Before evaporation</span>
        </div>
      </div>
      <details className="results-reading-help">
        <summary>What do these results mean?</summary>
        <dl>
          <div>
            <dt>Oil conversion limit</dt>
            <dd>
              The maximum share of oil the available lye could react with, using
              the selected oil values. It is not a measured result.
            </dd>
          </div>
          <div>
            <dt>Calculated soap salts</dt>
            <dd>
              The estimated soap mass if the reaction reaches that limit. The
              finished bar also contains other material, including water.
            </dd>
          </div>
          <div>
            <dt>Initial batch mass</dt>
            <dd>
              The sum of entered ingredients before anything evaporates or is
              removed.
            </dd>
          </div>
        </dl>
        <p>
          The time curves use adjustable assumptions. Add your own observations
          in the notebook; a curve does not establish when soap is ready to use.
        </p>
        <ReferenceLink page="learn" fragment="learn-numbers">
          Learn to read the results →
        </ReferenceLink>
      </details>
      {freeRisk > 0.01 && (
        <Note tone="warning">
          At the low-demand end of the selected SAP range, the limiting reaction
          leaves up to <strong>{fmt(freeRisk, 2)} g NaOH</strong> unconsumed in
          the model. This is a theoretical balance, not an analytical
          free-alkali test or safety assessment. Curing time does not establish
          whether a bar is safe to use.
        </Note>
      )}
      <section
        className="panel timeline-panel"
        id="recipe-timeline"
        tabIndex={-1}
      >
        <div className="panel-heading">
          <div>
            <SectionTitle icon="timeline">Making & drying</SectionTitle>
            <p className="chart-label">
              {mode === "making"
                ? "Oil conversion (%)"
                : "Remaining batch mass (g)"}
              <span className="assumption">Example curve</span>
            </p>
          </div>
          <div className="segmented">
            <button
              aria-pressed={mode === "making"}
              className={mode === "making" ? "active" : ""}
              onClick={() => setMode("making")}
            >
              Making · 72 h
            </button>
            <button
              aria-pressed={mode === "curing"}
              className={mode === "curing" ? "active" : ""}
              onClick={() => setMode("curing")}
            >
              Curing · 56 d
            </button>
          </div>
        </div>
        <TimelineChart
          stateKey={stateKey}
          key={mode}
          calc={calc}
          baseline={baseline}
          currentName={currentName}
          baselineName={baselineName}
          mode={mode}
          hours={hours}
          onTime={setHours}
        />
        <details className="data-table">
          <summary>
            <Table2 size={14} aria-hidden="true" /> Timeline table
          </summary>
          <div
            className="table-scroll"
            role="region"
            aria-label="Timeline data table"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th>{mode === "making" ? "Hour" : "Day"}</th>
                  <th>Conversion</th>
                  <th>Mass (g)</th>
                  <th>Water (g)</th>
                </tr>
              </thead>
              <tbody>
                {tablePoints.map((q) => (
                  <tr key={q.hours}>
                    <td>{mode === "making" ? q.hours : q.hours / 24}</td>
                    <td>{fmt(q.conversion)}%</td>
                    <td>{fmt(q.mass)}</td>
                    <td>{fmt(q.water)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <button
          className="text-button export-csv"
          onClick={() =>
            download(
              `soapbook-${mode}-${baseline ? "comparison" : "timeline"}.csv`,
              exportCSV(calc, mode, baseline),
              "text/csv",
            )
          }
        >
          <ArrowDownToLine size={15} aria-hidden="true" />
          {mode === "making" ? "72-hour making" : "56-day curing"}
          {baseline ? " comparison" : " timeline"} · CSV
        </button>
      </section>
      <section className="panel inventory-panel">
        <div className="panel-heading">
          <div>
            <SectionTitle icon="composition">Batch composition</SectionTitle>
          </div>
          <span className="tag">
            {mode === "making"
              ? `${fmt(hours)} hours`
              : `Day ${fmt(hours / 24)}`}
          </span>
        </div>
        <p className="caption composition-summary">
          Mass still in the batch · {fmt(p.mass)} g
          {base && " · Expand for baseline comparison"}
        </p>
        <div className="blend-overview">
          <div className="blend-strip" aria-hidden="true">
            {p.components.map(
              (c, i) =>
                c.mass > 0 && (
                  <span
                    key={c.name}
                    className={`blend-segment${active === c.name ? " is-active" : ""}`}
                    style={{
                      width: `${(c.mass / p.mass) * 100}%`,
                      background: componentColor(c.name),
                    }}
                  >
                    {c.mass / p.mass >= 0.08 && (
                      <span aria-hidden="true">{i + 1}</span>
                    )}
                  </span>
                ),
            )}
          </div>
          <div
            className="composition-key"
            role="group"
            aria-label="Component key"
            hidden={showBars}
          >
            {p.components.map(
              (c, i) =>
                c.mass > 0 && (
                  <button
                    key={c.name}
                    className={active === c.name ? "is-active" : ""}
                    aria-label={`Inspect ${c.name}`}
                    aria-description={`${fmt(c.mass)} g, ${fmt((c.mass / p.mass) * 100)}% of retained mass`}
                    aria-pressed={selected === c.name}
                    onClick={() => selectComponent(c.name)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setPreview(c.name);
                    }}
                    onPointerLeave={() => setPreview(null)}
                    onFocus={() => setPreview(c.name)}
                    onBlur={() => setPreview(null)}
                  >
                    <span className="component-number" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>{c.name}</span>
                    <span className="key-share">
                      {fmt((c.mass / p.mass) * 100)}%
                    </span>
                  </button>
                ),
            )}
          </div>
          <p className="blend-readout">
            <span>
              {activeComponent
                ? `${p.components.indexOf(activeComponent) + 1}. ${activeComponent.name}`
                : "Select a component"}
            </span>
            <span>
              {activeComponent
                ? `${fmt(activeComponent.mass)} g · ${fmt((activeComponent.mass / p.mass) * 100)}%`
                : "to inspect its share."}
            </span>
          </p>
          <BarDetailsToggle
            expanded={showBars}
            onToggle={() => setShowBars(!showBars)}
            controls={rowsId}
            label="Bars & table"
          />
        </div>
        <div id={rowsId} hidden={!showBars}>
          <div className="composition-controls">
            <div className="segmented" aria-label="Composition display units">
              <button
                className={compositionUnit === "g" ? "active" : ""}
                aria-pressed={compositionUnit === "g"}
                onClick={() => setCompositionUnit("g")}
              >
                Grams
              </button>
              <button
                className={compositionUnit === "%" ? "active" : ""}
                aria-pressed={compositionUnit === "%"}
                onClick={() => setCompositionUnit("%")}
              >
                % retained mass
              </button>
            </div>
            <p className="caption">
              {compositionUnit === "%"
                ? "Percentages use each recipe’s mass at this time. Rounding may keep the total from reaching 100%."
                : "Amounts at the selected time; bars show each component’s share of the remaining mass."}
            </p>
          </div>
          <div
            className="inventory-table"
            role="table"
            aria-label="Retained batch composition"
          >
            <div className="inventory-table-header" role="row">
              <span role="columnheader">Component</span>
              <span role="columnheader">Current / {compositionUnit}</span>
              {base && (
                <span role="columnheader">Baseline / {compositionUnit}</span>
              )}
            </div>
            {p.components
              .filter(
                (c) =>
                  c.mass > 0.00001 ||
                  base?.components.some(
                    (b) => b.name === c.name && b.mass > 0.00001,
                  ),
              )
              .map((c) => (
                <div
                  key={c.name}
                  className={`inventory-line${active === c.name ? " inventory-line-active" : ""}`}
                  role="row"
                >
                  <span className="inventory-component" role="rowheader">
                    <button
                      className="component-inspect"
                      aria-label={`Inspect ${c.name}`}
                      aria-pressed={selected === c.name}
                      onClick={() => selectComponent(c.name)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") setPreview(c.name);
                      }}
                      onPointerLeave={() => setPreview(null)}
                      onFocus={() => setPreview(c.name)}
                      onBlur={() => setPreview(null)}
                    >
                      <span className="component-number" aria-hidden="true">
                        {p.components.indexOf(c) + 1}
                      </span>
                      {c.name}
                    </button>
                    {showBars && (
                      <span className="share-track" aria-hidden="true">
                        <span
                          style={{
                            width: `${(c.mass / p.mass) * 100}%`,
                            background: componentColor(c.name),
                          }}
                        />
                      </span>
                    )}
                  </span>
                  <strong role="cell">
                    {compositionValue(c.mass, p.mass)}
                  </strong>
                  {base && (
                    <span role="cell">
                      {compositionValue(
                        base.components.find((b) => b.name === c.name)!.mass,
                        base.mass,
                      )}
                    </span>
                  )}
                </div>
              ))}
            <div className="inventory-line total" role="row">
              <span role="rowheader">Total retained</span>
              <strong role="cell">{compositionValue(p.mass, p.mass)}</strong>
              {base && (
                <span role="cell">
                  {compositionValue(base.mass, base.mass)}
                </span>
              )}
            </div>
          </div>
        </div>
        <MassAccounting
          current={p}
          baseline={base}
          currentName={currentName}
          baselineName={baselineName}
        />
        <div className="mass-check">
          <Check size={14} />
          <span>
            Mass accounted for: {fmt(p.mass + p.evaporated)} g of{" "}
            {fmt(calc.initialMass)} g input
          </span>
        </div>
        <p className="caption">
          <Term id="residual-oil">Residual oil</Term> is a combined estimate.
          Calculated NaOH is not a <Term id="ph">pH</Term> result.
        </p>
      </section>
      <section className="panel">
        <div className="panel-heading">
          <SectionTitle icon="oils">Oil data summary</SectionTitle>
          {onModel && (
            <button className="text-button" onClick={onModel}>
              Model notes <ArrowRight size={14} />
            </button>
          )}
        </div>
        <p className="caption ingredient-summary-label">Input oil blend</p>
        <ul
          className="ingredient-summary"
          aria-label="Current formulation oils by input mass"
        >
          {calc.r.oils.map((o, i) => (
            <li key={i}>
              <IngredientName id={o.id} /> <span>{fmt(o.grams)} g</span>
            </li>
          ))}
        </ul>
        <div className="two-fields">
          <div className="insight">
            <span>Oil lye requirement · no discount</span>
            <strong>
              {fmt(calc.lowDemand)}–{fmt(calc.highDemand)} g
            </strong>
            <small>Pure NaOH for oils, before acid</small>
          </div>
          <div className="insight">
            <span>Residual oil range at reaction limit</span>
            <strong>
              {fmt(Math.min(...calc.range.map((r) => r.residualOil)))}–
              {fmt(Math.max(...calc.range.map((r) => r.residualOil)))} g
            </strong>
            <small>Entered lye, reference SAP limits</small>
          </div>
        </div>
        <details className="profile-details">
          <summary>Illustrative fatty-acid profile</summary>
          <p className="caption">
            Example blend composition, not a batch assay or bar-quality score.{" "}
            <Term id="fatty-acid">What is a fatty acid?</Term>
          </p>
          {calc.profile.map((f, i) => (
            <div className="profile-line" key={f.name}>
              <span>{f.name}</span>
              <div>
                <i
                  style={{
                    width: `${f.percent}%`,
                    background: profileColors[i],
                  }}
                />
              </div>
              <strong>{fmt(f.percent)}%</strong>
            </div>
          ))}
        </details>
      </section>
    </div>
  );
}
