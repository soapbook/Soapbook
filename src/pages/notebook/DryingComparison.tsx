import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Measurement, Recipe } from "../../domain/schema";
import { dryingComparison } from "../../domain/notebook";
import { fmt } from "../../domain/model";
import Select from "../../shared/Select";
import { usePreferences } from "../../shared/PreferencesContext";

export default function DryingComparison({
  recipe,
  measurements,
  fittedHalfLife,
}: {
  recipe: Recipe;
  measurements: Measurement[];
  fittedHalfLife?: number;
}) {
  const id = useId();
  const { largerText } = usePreferences();
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [readingId, setReadingId] = useState("");
  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.max(240, Math.round(entry.contentRect.width))),
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  const result = useMemo(() => {
    try {
      return {
        data: dryingComparison(recipe, measurements, fittedHalfLife),
        error: "",
      };
    } catch (error) {
      return { data: null, error: (error as Error).message };
    }
  }, [recipe, measurements, fittedHalfLife]);
  const { data } = result;
  const active =
    data?.readings.find((reading) => reading.id === readingId) ??
    data?.readings.at(-1);
  const height = 250,
    left = largerText ? 88 : 76,
    right = 18,
    top = 30,
    bottom = 44;
  const masses = data
    ? [
        ...data.points.flatMap((point) => [
          point.scenario,
          ...(point.fitted === null ? [] : [point.fitted]),
        ]),
        ...data.readings.map((reading) => reading.mass),
      ]
    : [0];
  const low = Math.min(...masses),
    high = Math.max(...masses);
  const padding = Math.max((high - low) * 0.12, high * 0.005, 0.1);
  const min = Math.max(0, low - padding),
    max = high + padding;
  const x = (day: number) =>
    left + (day / (data?.endDay ?? 56)) * (width - left - right);
  const y = (mass: number) =>
    height - bottom - ((mass - min) / (max - min)) * (height - top - bottom);
  const path = (key: "scenario" | "fitted") =>
    data?.points
      .map(
        (point, index) =>
          `${index ? "L" : "M"}${x(point.day).toFixed(2)},${y(point[key] ?? point.scenario).toFixed(2)}`,
      )
      .join(" ");
  const tickCount = width < 420 ? 2 : 4;
  return (
    <div className="drying-comparison" ref={container}>
      <h3 id={`${id}-title`}>Drying comparison</h3>
      <p className="caption" id={`${id}-description`}>
        Dots are whole-batch readings. Lines use the recipe&apos;s assumed
        initial mass, unmolding time and water floor. They extend beyond the
        readings; a fit describes these data and does not validate cure
        completion.
      </p>
      {!data ? (
        <p className="error" role="status">
          Chart unavailable: {result.error} Your observations are kept.
        </p>
      ) : (
        <>
          <div className="drying-legend">
            <span>
              <i className="drying-key measured" aria-hidden="true" />
              Measured
            </span>
            <span>
              <i className="drying-key scenario" aria-hidden="true" />
              Recipe scenario · {fmt(recipe.halfLife)} d half-life
            </span>
            {fittedHalfLife !== undefined && (
              <span>
                <i className="drying-key fitted" aria-hidden="true" />
                Fitted · {fmt(fittedHalfLife, 2)} d half-life
              </span>
            )}
          </div>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-labelledby={`${id}-title ${id}-description`}
          >
            <text x={left} y={16} className="drying-axis">
              Whole-batch mass · g
            </text>
            {Array.from({ length: 5 }, (_, index) => {
              const mass = min + ((max - min) * index) / 4;
              return (
                <g key={index}>
                  <line
                    className="grid-line"
                    x1={left}
                    x2={width - right}
                    y1={y(mass)}
                    y2={y(mass)}
                  />
                  <text
                    x={left - 10}
                    y={y(mass) + 4}
                    textAnchor="end"
                    className="drying-axis"
                  >
                    {fmt(mass, max - min < 10 ? 2 : 0)}
                  </text>
                </g>
              );
            })}
            {Array.from({ length: tickCount + 1 }, (_, index) => {
              const day = (data.endDay * index) / tickCount;
              return (
                <text
                  key={index}
                  x={x(day)}
                  y={height - bottom + 21}
                  textAnchor="middle"
                  className="drying-axis"
                >
                  {fmt(day, Number.isInteger(day) ? 0 : 1)}
                </text>
              );
            })}
            <text
              x={(left + width - right) / 2}
              y={height - 3}
              textAnchor="middle"
              className="drying-axis"
            >
              Day since mixing
            </text>
            <path d={path("scenario")} className="drying-curve scenario" />
            {fittedHalfLife !== undefined && (
              <path d={path("fitted")} className="drying-curve fitted" />
            )}
            {data.readings.map((reading) => (
              <g
                key={reading.id}
                className="drying-reading"
                onClick={() => setReadingId(reading.id)}
              >
                <title>
                  Day {reading.day}: {fmt(reading.mass)} g
                  {reading.note ? ` · ${reading.note}` : ""}
                </title>
                <circle
                  cx={x(reading.day)}
                  cy={y(reading.mass)}
                  r={12}
                  className="drying-hit"
                />
                <circle
                  cx={x(reading.day)}
                  cy={y(reading.mass)}
                  r={active?.id === reading.id ? 6 : 4}
                  className={
                    active?.id === reading.id
                      ? "drying-dot active"
                      : "drying-dot"
                  }
                />
              </g>
            ))}
          </svg>
          {active ? (
            <>
              <label className="field">
                <span>Inspect a reading</span>
                <Select
                  label="Inspect drying observation"
                  value={active.id}
                  onValueChange={setReadingId}
                >
                  {data.readings.map((reading, index) => (
                    <option key={reading.id} value={reading.id}>
                      Reading {index + 1} · Day {reading.day} ·{" "}
                      {fmt(reading.mass)} g
                    </option>
                  ))}
                </Select>
              </label>
              <div
                className="drying-reading-values"
                aria-live="polite"
                aria-atomic="true"
              >
                <dl>
                  <div>
                    <dt>Measured</dt>
                    <dd>{fmt(active.mass, 2)} g</dd>
                  </div>
                  <div>
                    <dt>Recipe scenario</dt>
                    <dd>{fmt(active.scenario, 2)} g</dd>
                  </div>
                  <div>
                    <dt>Measured − recipe</dt>
                    <dd>{fmt(active.mass - active.scenario, 2)} g</dd>
                  </div>
                  {active.fitted !== null && (
                    <>
                      <div>
                        <dt>Fitted scenario</dt>
                        <dd>{fmt(active.fitted, 2)} g</dd>
                      </div>
                      <div>
                        <dt>Measured − fitted</dt>
                        <dd>{fmt(active.mass - active.fitted, 2)} g</dd>
                      </div>
                    </>
                  )}
                </dl>
                {active.note && <p>{active.note}</p>}
              </div>
              <p className="caption">
                Select a dot or choose a reading above. Differences are measured
                minus scenario mass at that exact day, in grams.
              </p>
            </>
          ) : (
            <p className="caption">
              Add a whole-batch reading to compare it with the recipe scenario.
            </p>
          )}
        </>
      )}
    </div>
  );
}
