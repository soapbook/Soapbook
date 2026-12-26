import { useState } from "react";
import { ArrowDownToLine } from "lucide-react";
import { fmt } from "../../domain/model";
import type { Experiment } from "../../domain/schema";
import { download } from "../../domain/storage";
import {
  compareStudy,
  studyComparisonCSV,
  type StudyComparison as Comparison,
} from "../../domain/studyComparison";
import Select from "../../shared/Select";
import StudyLevel from "./StudyLevel";

const grams = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 });

function dayLabel(day: number) {
  return `Day ${day}`;
}

function DaySelect({
  label,
  days,
  value,
  onChange,
}: {
  label: string;
  days: number[];
  value: number;
  onChange: (day: number) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <Select
        label={label}
        value={String(value)}
        onValueChange={(day) => onChange(Number(day))}
      >
        {days.map((day) => (
          <option key={day} value={day}>
            {dayLabel(day)}
          </option>
        ))}
      </Select>
    </label>
  );
}

function resultLabel(value: number, change: boolean) {
  if (!change) return `${grams.format(value)} g`;
  const percent =
    value !== 0 && Math.abs(value) < 0.005
      ? Number(value.toPrecision(2))
      : fmt(value, 2);
  return `${value > 0 ? "+" : ""}${percent}%`;
}

function LevelComparison({ data }: { data: Comparison }) {
  const { fromDay, extent, groups } = data;
  const label = (value: number) => resultLabel(value, fromDay !== null);
  if (!extent)
    return (
      <p className="note" role="status">
        No run has a mass at both ages. Choose another pair of days or record
        the missing readings.
      </p>
    );
  const { min, max } = extent;
  const position = (value: number) =>
    min === max ? 50 : (100 * (value - min)) / (max - min);
  return (
    <div className="study-plot">
      <div className="study-plot-heading">
        <h3>
          {fromDay === null ? "Whole-batch mass" : "Mass change"} ·{" "}
          {data.factor}
        </h3>
        <span className="caption" role="status">
          {data.included} of {data.rows.length}{" "}
          {data.rows.length === 1 ? "run" : "runs"}{" "}
          {fromDay === null ? "measured" : "paired"}
        </span>
      </div>
      <div className="study-plot-legend caption">
        <span>Run</span>
        <span>Level mean</span>
      </div>
      <ul>
        {groups.map(({ level, representative, total, values, stats }) => (
          <li key={level}>
            <div>
              <strong>
                <StudyLevel run={representative} />
              </strong>
              <small>
                {values.length} of {total} {total === 1 ? "run" : "runs"}
              </small>
            </div>
            <div className="study-track" aria-hidden="true">
              {stats && (
                <>
                  <span
                    className="study-range"
                    style={{
                      left: position(stats.min) + "%",
                      width: position(stats.max) - position(stats.min) + "%",
                    }}
                  />
                  {values.map((value, i) => (
                    <span
                      key={i}
                      className="study-dot"
                      style={{ left: position(value) + "%" }}
                    />
                  ))}
                  <span
                    className="study-mean"
                    style={{ left: position(stats.mean) + "%" }}
                  />
                </>
              )}
            </div>
            <div className="study-estimate">
              {stats ? (
                <>
                  <strong>
                    <span className="visually-hidden">Mean </span>
                    {label(stats.mean)}
                  </strong>
                  <small>
                    {values.length === 1
                      ? "One run"
                      : stats.min === stats.max
                        ? "Same across runs"
                        : `${label(stats.min)} to ${label(stats.max)}`}
                  </small>
                </>
              ) : (
                <small>
                  {fromDay === null ? "No reading" : "No paired readings"}
                </small>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="study-axis caption" aria-hidden="true">
        <div>
          {min !== max && <span>{label(min)}</span>}
          <span>{label(max)}</span>
        </div>
      </div>
    </div>
  );
}

function ReadingCell({
  label,
  reading,
}: {
  label: string;
  reading: Comparison["rows"][number]["to"];
}) {
  const { grams: mass, count } = reading;
  return (
    <td>
      <span className="study-mobile-label" aria-hidden="true">
        {label}
      </span>
      <span>
        {mass === null ? "Missing" : count === 1 ? mass : grams.format(mass)}
        {count > 1 && <small>{count} readings</small>}
      </span>
    </td>
  );
}

function RunTable({ data }: { data: Comparison }) {
  const { fromDay, day } = data;
  const fromLabel = fromDay === null ? "" : `${dayLabel(fromDay)} (g)`;
  const toLabel = `${dayLabel(day)} (g)`;
  return (
    <details className="study-run-table">
      <summary>Readings by run</summary>
      <div
        className="table-scroll"
        role="region"
        aria-label="Study readings by run"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Run</th>
              <th scope="col">{data.factor}</th>
              {fromDay !== null && <th scope="col">{fromLabel}</th>}
              <th scope="col">{toLabel}</th>
              {fromDay !== null && <th scope="col">Change</th>}
            </tr>
          </thead>
          <tbody>
            {data.rows.map(({ run, from, to, value }) => (
              <tr key={run.id}>
                <th scope="row">
                  <span className="study-mobile-label" aria-hidden="true">
                    Run{" "}
                  </span>
                  {run.design!.order}
                  <small>Block {run.design!.block}</small>
                </th>
                <td>
                  <StudyLevel run={run} />
                </td>
                {from && <ReadingCell reading={from} label={fromLabel} />}
                <ReadingCell reading={to} label={toLabel} />
                {from && (
                  <td>
                    <span className="study-mobile-label" aria-hidden="true">
                      Change
                    </span>
                    {value === null ? "—" : resultLabel(value, true)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default function StudyComparison({
  runs,
  days,
}: {
  runs: Experiment[];
  days: number[];
}) {
  const [change, setChange] = useState(days.length > 1);
  const [start, setStart] = useState(days[0]);
  const [end, setEnd] = useState(days.at(-1)!);
  const [exportFailed, setExportFailed] = useState(false);
  // A correction or a deleted reading can remove an age while this panel is open.
  const starts = days.slice(0, -1);
  const paired = change && starts.length > 0;
  const fromDay = paired ? (starts.includes(start) ? start : starts[0]) : null;
  const ends = fromDay === null ? days : days.filter((day) => day > fromDay);
  const day = ends.includes(end) ? end : ends.at(-1)!;
  const data = compareStudy(runs, day, fromDay);
  if (!data)
    return (
      <p className="note">
        These runs have conflicting study settings or repeated assignments.
        Check the factor, unit and seed, then check for duplicate run numbers or
        repeated levels within a block. Individual records remain available.
      </p>
    );
  return (
    <div className="study-comparison">
      <div className="study-controls">
        <div
          className="segmented"
          role="group"
          aria-label="Compare whole-batch measurements"
        >
          <button
            type="button"
            className={!paired ? "active" : ""}
            aria-pressed={!paired}
            onClick={() => setChange(false)}
          >
            Mass (g)
          </button>
          <button
            type="button"
            className={paired ? "active" : ""}
            aria-pressed={paired}
            onClick={() => setChange(true)}
            disabled={days.length < 2}
          >
            Change (%)
          </button>
        </div>
        {fromDay !== null && (
          <DaySelect
            label="Starting day"
            days={starts}
            value={fromDay}
            onChange={setStart}
          />
        )}
        <DaySelect
          label={paired ? "Ending day" : "Age since mixing"}
          days={ends}
          value={day}
          onChange={setEnd}
        />
        <button
          className="button secondary small"
          onClick={() => {
            try {
              download(
                "soapbook-study-runs.csv",
                studyComparisonCSV(data),
                "text/csv",
              );
              setExportFailed(false);
            } catch {
              setExportFailed(true);
            }
          }}
        >
          <ArrowDownToLine size={16} aria-hidden="true" />
          Export runs CSV
        </button>
      </div>
      {exportFailed && (
        <p className="error" role="alert">
          Could not prepare the CSV. Check browser downloads and try again.
        </p>
      )}
      <LevelComparison data={data} />
      <p className="caption">
        {paired
          ? "Change is relative to each run’s mass on the starting day. Negative values indicate mass loss, which can include handling losses. Only runs weighed on both days contribute."
          : "Each run contributes its measured whole-batch mass on the selected day. Starting masses can differ."}{" "}
        Same-day repeats are averaged within each run.{" "}
        {days.length < 2 && "Record another day to compare changes."}
      </p>
      <RunTable data={data} />
    </div>
  );
}
