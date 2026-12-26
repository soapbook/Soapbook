import {
  Temperature,
  usePreferences,
  useReducedMotion,
} from "../../shared/PreferencesContext";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { IconButton } from "../../shared/ui";
import useTabState from "../../shared/useTabState";
import {
  Keyboard,
  MousePointer2,
  MousePointerClick,
  Play,
  Pause,
  SkipBack,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { fmt, inventory, timeline } from "../../domain/model";
import type { Calculation, Point } from "../../domain/model";

function sampleAt(
  calc: Calculation,
  points: Point[],
  hours: number,
  step: number,
) {
  const sample = points[hours / step];
  // Use the exact plotted inventory when it exists. Restored times can fall
  // between samples, and still use the full model at the specified time.
  return sample?.hours === hours ? sample : inventory(calc, hours);
}

export default function TimelineChart({
  calc,
  baseline,
  currentName = "Current recipe",
  baselineName = "Baseline",
  mode,
  hours,
  onTime,
  stateKey,
}: {
  calc: Calculation;
  baseline: Calculation | null;
  currentName?: string;
  baselineName?: string;
  mode: "making" | "curing";
  hours: number;
  onTime: (h: number) => void;
  stateKey: string;
}) {
  const reducedMotion = useReducedMotion();
  const { largerText } = usePreferences();
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.max(240, Math.round(entry.contentRect.width))),
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  // Keep SVG units near CSS pixels so labels and the marker stay legible.
  const height = Math.max(190, Math.min(270, Math.round(width * 0.33)));
  const left = largerText ? 76 : 64;
  const right = 26;
  const top = 42;
  const bottom = 34;
  const [playing, setPlaying] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);
  const [showBand, setShowBand] = useTabState(
    `${stateKey}.band`,
    true,
    z.boolean(),
  );
  const [showBaseline, setShowBaseline] = useTabState(
    `${stateKey}.baseline`,
    true,
    z.boolean(),
  );
  const points = useMemo(() => timeline(calc, mode), [calc, mode]);
  const comparison = useMemo(
    () => (baseline ? timeline(baseline, mode) : null),
    [baseline, mode],
  );
  const end = mode === "making" ? 72 : 1344;
  const tickHours = (mode === "making" ? 12 : 7 * 24) * (width < 410 ? 2 : 1);
  const { x, y, value, min, max, band, currentPath, comparisonPath } =
    useMemo(() => {
      const value = (p: Point) => (mode === "making" ? p.conversion : p.mass);
      const all = points
        .flatMap((p) => [value(p), value(p.slow), value(p.fast)])
        .concat(comparison?.map(value) ?? []);
      const min =
        mode === "making" ? 0 : Math.floor(Math.min(...all) / 100) * 100;
      const max =
        mode === "making" ? 100 : Math.ceil(Math.max(...all) / 100) * 100;
      const x = (h: number) => left + (h / end) * (width - left - right);
      const y = (v: number) =>
        height -
        bottom -
        ((v - min) / (max - min || 1)) * (height - top - bottom);
      const coordinate = (p: Point) =>
        `${x(p.hours).toFixed(2)},${y(value(p)).toFixed(2)}`;
      const path = (samples: Point[]) =>
        samples.map((p, i) => `${i ? "L" : "M"}${coordinate(p)}`).join(" ");
      const band =
        path(points.map((p) => p.slow)) +
        " " +
        points
          .slice()
          .reverse()
          .map((p) => `L${coordinate(p.fast)}`)
          .join(" ") +
        " Z";
      return {
        x,
        y,
        value,
        min,
        max,
        band,
        currentPath: path(points),
        comparisonPath: comparison ? path(comparison) : null,
      };
    }, [points, comparison, mode, end, width, height, left]);
  const step = mode === "making" ? 0.5 : 12;
  const inspectedHours = preview ?? hours;
  const active = sampleAt(calc, points, inspectedHours, step);
  const selected =
    preview === null ? active : sampleAt(calc, points, hours, step);
  const compared =
    baseline && comparison
      ? sampleAt(baseline, comparison, inspectedHours, step)
      : null;
  useEffect(() => {
    setPlaying(false);
    setPreview(null);
  }, [calc, mode]);
  useEffect(() => {
    if (!playing || reducedMotion) {
      if (playing) setPlaying(false);
      return;
    }
    const stopWhenHidden = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", stopWhenHidden);
    const timer = window.setTimeout(() => {
      if (hours >= end || document.hidden) setPlaying(false);
      else onTime(Math.min(end, hours + step));
    }, 160);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", stopWhenHidden);
    };
  }, [playing, hours, end, step, onTime, reducedMotion]);
  const selectTime = (time: number) => {
    setPlaying(false);
    setPreview(null);
    onTime(time);
  };
  const timeLabel = (h: number) => {
    const amount = mode === "making" ? h : h / 24;
    const label = fmt(amount, Number.isInteger(amount) ? 0 : 1);
    return mode === "making" ? `${label} h` : `Day ${label}`;
  };
  const pointerTime = (
    svg: SVGSVGElement,
    clientX: number,
    clientY: number,
  ) => {
    const matrix = svg.getScreenCTM();
    if (!matrix) return hours;
    const point = svg.createSVGPoint();
    point.x = clientX;
    point.y = clientY;
    const position = point.matrixTransform(matrix.inverse());
    const fraction = (position.x - left) / (width - left - right);
    const clamped = Math.max(0, Math.min(1, fraction));
    return Math.round((clamped * end) / step) * step;
  };
  const shownValue = (point: typeof active) =>
    `${fmt(value(point))}${mode === "making" ? "%" : " g"}`;
  const selectedValue = fmt(value(selected));
  const delta = compared ? value(active) - value(compared) : 0;
  const markerX = x(inspectedHours);
  const labelX = Math.min(width - 46, markerX);
  return (
    <div className="chart-wrap" ref={container}>
      <div className="chart-legend">
        <span>
          <i className="curve-key" aria-hidden="true" />
          {currentName}
        </span>
        {comparison && (
          <label className="chart-toggle">
            <input
              type="checkbox"
              aria-label="Show baseline curve"
              checked={showBaseline}
              onChange={(e) => setShowBaseline(e.target.checked)}
            />
            <i className="curve-key baseline" aria-hidden="true" />
            {baselineName}
          </label>
        )}
        <label className="chart-toggle">
          <input
            type="checkbox"
            aria-label="Show rate scenarios"
            checked={showBand}
            onChange={(e) => setShowBand(e.target.checked)}
          />
          0.5×–2× rate scenarios
        </label>
      </div>
      <svg
        className="interactive-timeline"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" && !playing)
            setPreview(pointerTime(e.currentTarget, e.clientX, e.clientY));
        }}
        onPointerLeave={() => setPreview(null)}
        onClick={(e) => {
          selectTime(pointerTime(e.currentTarget, e.clientX, e.clientY));
        }}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={
          mode === "making"
            ? "Illustrative oil conversion over the first 72 hours"
            : "Illustrative batch mass over 56 days of drying"
        }
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const v = min + ((max - min) * i) / 4;
          return (
            <g key={i}>
              <line
                className="grid-line"
                x1={left}
                x2={width - right}
                y1={y(v)}
                y2={y(v)}
              />
              <text
                className="axis"
                x={left - 10}
                y={y(v) + 4}
                textAnchor="end"
              >
                {mode === "curing" && v >= 10000
                  ? `${fmt(v / 1000, v % 1000 === 0 ? 0 : 1)}k`
                  : fmt(v, 0)}
                {mode === "making" ? "%" : ""}
              </text>
            </g>
          );
        })}
        {Array.from({ length: end / tickHours + 1 }, (_, i) => {
          const h = i * tickHours;
          return (
            <text
              key={i}
              className="axis"
              x={x(h)}
              y={height - 12}
              textAnchor="middle"
            >
              {Math.round(mode === "making" ? h : h / 24)}
              {h === end ? (mode === "making" ? " h" : " d") : ""}
            </text>
          );
        })}
        {showBand && <path d={band} fill="var(--series-band)" />}
        {comparisonPath && showBaseline && (
          <path
            d={comparisonPath}
            fill="none"
            stroke="var(--series-baseline)"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
        )}
        <path
          d={currentPath}
          fill="none"
          stroke="var(--series-current)"
          strokeWidth="2.5"
        />
        <line
          x1={markerX}
          x2={markerX}
          y1={32}
          y2={height - bottom}
          stroke="var(--series-current)"
          strokeDasharray="3 4"
        />
        <rect
          x={labelX - 38}
          y="6"
          width="76"
          height="24"
          rx="6"
          fill="var(--primary)"
        />
        <text x={labelX} y="22" textAnchor="middle" className="timeline-marker">
          {timeLabel(inspectedHours)}
        </text>
        <circle
          cx={markerX}
          cy={y(value(active))}
          r="5"
          fill="var(--series-current)"
          stroke="var(--paper)"
          strokeWidth="2"
        />
        {compared && showBaseline && (
          <circle
            cx={markerX}
            cy={y(value(compared))}
            r="5"
            fill="var(--paper)"
            stroke="var(--series-baseline)"
            strokeWidth="2"
          />
        )}
      </svg>
      <div className="timeline-inspector">
        <div className="inspector-heading">
          <strong>
            {preview === null ? "Selected" : "Preview"}:{" "}
            {timeLabel(inspectedHours)}
          </strong>
        </div>
        <div className="inspector-values">
          <div>
            <span>{currentName}</span>
            <strong>{shownValue(active)}</strong>
          </div>
          {compared && (
            <>
              <div>
                <span>{baselineName}</span>
                <strong>{shownValue(compared)}</strong>
              </div>
              <div>
                <span>Current − baseline</span>
                <strong>
                  {delta > 0 ? "+" : ""}
                  {fmt(delta)} {mode === "making" ? "percentage points" : "g"}
                </strong>
              </div>
            </>
          )}
        </div>
      </div>
      <ul className="chart-instructions" aria-label="Timeline controls">
        <li>
          <MousePointer2 size={14} aria-hidden="true" />
          Hover to inspect
        </li>
        <li>
          <MousePointerClick size={14} aria-hidden="true" />
          Tap or click to select
        </li>
        <li>
          <Keyboard size={14} aria-hidden="true" />
          Slider: arrow keys
        </li>
      </ul>
      <div
        className="timeline-transport"
        role="group"
        aria-label="Scenario playback"
      >
        <IconButton
          label="Return to timeline start"
          onClick={() => selectTime(0)}
        >
          <SkipBack size={15} aria-hidden="true" />
        </IconButton>
        <IconButton
          label={mode === "making" ? "Back 0.5 hours" : "Back 0.5 days"}
          disabled={hours <= 0}
          onClick={() => selectTime(Math.max(0, hours - step))}
        >
          <ChevronLeft size={15} aria-hidden="true" />
        </IconButton>
        <button
          type="button"
          className="button secondary small scenario-play"
          disabled={reducedMotion}
          data-playing={playing}
          onClick={() => {
            setPreview(null);
            if (!playing && hours >= end) onTime(0);
            setPlaying(!playing);
          }}
        >
          {playing ? (
            <Pause size={15} aria-hidden="true" />
          ) : (
            <Play size={15} aria-hidden="true" />
          )}
          {playing ? "Pause scenario" : "Play scenario"}
        </button>
        <IconButton
          label={mode === "making" ? "Forward 0.5 hours" : "Forward 0.5 days"}
          disabled={hours >= end}
          onClick={() => selectTime(Math.min(end, hours + step))}
        >
          <ChevronRight size={15} aria-hidden="true" />
        </IconButton>
      </div>
      {reducedMotion && (
        <p className="caption">
          Playback is off with reduced motion. Use the step buttons or slider to
          explore.
        </p>
      )}
      <div className="scrubber-head">
        <span>Timeline position</span>
        <strong>
          {mode === "making"
            ? `${fmt(hours, 1)} hours`
            : `Day ${fmt(hours / 24, 1)}`}{" "}
          <span>
            ·{" "}
            {mode === "making" ? (
              <>
                {selectedValue}% conversion ·{" "}
                <Temperature kelvin={selected.temperatureK} /> prescribed
              </>
            ) : (
              `${selectedValue} g remaining`
            )}
          </span>
        </strong>
      </div>
      <input
        className="time-slider"
        type="range"
        aria-label="Timeline position"
        min="0"
        max={end}
        step={mode === "making" ? 0.5 : 12}
        value={hours}
        aria-valuetext={`${timeLabel(hours)}, ${selectedValue}${mode === "making" ? "% oil conversion" : " grams remaining"}`}
        style={
          {
            "--range-progress": `${(hours / end) * 100}%`,
          } as React.CSSProperties
        }
        onChange={(e) => selectTime(Number(e.target.value))}
      />
      <div className="timeline-presets" aria-label="Timeline time points">
        {(mode === "making"
          ? [0, 6, 12, 24, 48, 72]
          : [0, 7, 14, 28, 42, 56].map((d) => d * 24)
        ).map((h) => (
          <button
            key={h}
            className="button secondary small"
            aria-pressed={hours === h}
            onClick={() => {
              selectTime(h);
            }}
          >
            {timeLabel(h)}
          </button>
        ))}
      </div>
      <p className="caption">
        {mode === "making"
          ? "Example reaction curve. It does not predict heat release or trace."
          : "Water loss does not show hardness or readiness for use."}{" "}
        Shading compares slower and faster rates.
      </p>
    </div>
  );
}
