import { useId, useMemo, useState } from "react";
import { ChartNoAxesCombined, PencilLine } from "lucide-react";
import { studyReadingDraft } from "../../app/tabState";
import { addStudyReadings } from "../../domain/notebook";
import { studyDays } from "../../domain/studyComparison";
import type { Experiment } from "../../domain/schema";
import SectionTitle from "../../shared/SectionTitle";
import { Field } from "../../shared/ui";
import useTabState from "../../shared/useTabState";
import StudyComparison from "./StudyComparison";
import StudyLevel from "./StudyLevel";

export default function StudyReadings({
  studyId,
  runs,
  experiments,
  onChange,
}: {
  studyId: string;
  runs: Experiment[];
  experiments: Experiment[];
  onChange: (experiments: Experiment[]) => void;
}) {
  const id = useId();
  const [view, setView] = useState<"record" | "compare" | null>(null);
  const days = useMemo(() => studyDays(runs), [runs]);
  const [draft, setDraft] = useTabState(
    `notebook.study.${JSON.stringify(studyId)}.readings`,
    { day: 1, massDay: null, masses: [] },
    studyReadingDraft,
  );
  const day = draft.day ?? NaN;
  const masses = new Map(draft.masses);
  const hasMasses = runs.some((batch) => Boolean(masses.get(batch.id)));
  const validDay = day >= 0 && day <= 180;
  const differentDay = hasMasses && draft.day !== draft.massDay;
  const canEnterMass = validDay && !differentDay;
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const save = (form: HTMLFormElement) => {
    if (!canEnterMass || !hasMasses) return;
    setStatus("");
    setError("");
    try {
      const entered = new Map(
        runs.map((batch) => [batch.id, masses.get(batch.id) ?? ""]),
      );
      const result = addStudyReadings(experiments, studyId, day, entered);
      if (!result.count) return;
      onChange(result.experiments);
      setDraft({ day, massDay: null, masses: [] });
      form.querySelector("input")?.focus();
      setStatus(
        `Added day ${day} readings for ${result.count} ${result.count === 1 ? "batch" : "batches"}.`,
      );
    } catch (error) {
      setError((error as Error).message);
    }
  };

  return (
    <section className="panel study-readings">
      <div className="study-heading">
        <div>
          <SectionTitle icon="comparison">Study mass readings</SectionTitle>
          <div className="caption">
            {runs.length} {runs.length === 1 ? "run" : "runs"} · {days.length}{" "}
            recorded {days.length === 1 ? "day" : "days"}
            {hasMasses && " · Unsaved entries"}
          </div>
        </div>
        <div className="study-actions">
          <button
            className={`button small ${view === "record" ? "primary" : "secondary"}`}
            aria-expanded={view === "record"}
            aria-controls={id + "-record"}
            onClick={() => setView(view === "record" ? null : "record")}
          >
            <PencilLine size={15} aria-hidden="true" /> Record masses
          </button>
          <button
            className={`button small ${view === "compare" ? "primary" : "secondary"}`}
            aria-expanded={view === "compare"}
            aria-controls={id + "-compare"}
            onClick={() => setView(view === "compare" ? null : "compare")}
          >
            <ChartNoAxesCombined size={16} aria-hidden="true" /> Compare runs
          </button>
        </div>
      </div>
      <div id={id + "-compare"} hidden={view !== "compare"}>
        {view === "compare" &&
          (days.length ? (
            <>
              <p className="caption">
                Includes the whole study across projects and searches. Only
                saved readings are used.
              </p>
              <StudyComparison runs={runs} days={days} />
            </>
          ) : (
            <p className="caption">
              Use Record masses to save whole-batch readings at a common age.
              Weigh the same batches again to compare changes.
            </p>
          ))}
      </div>
      <form
        id={id + "-record"}
        hidden={view !== "record"}
        aria-label="Study mass readings"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          save(event.currentTarget);
        }}
      >
        <p className="caption">
          Compare whole-batch masses at the same age across all runs in this
          study. Leave unweighed batches blank. Open an individual batch to add
          a note, make a correction or record a replicate.
        </p>
        <Field
          label="Study day since mixing"
          value={day}
          onChange={(value) => {
            setDraft((current) => ({
              ...current,
              day: Number.isFinite(value) ? value : null,
            }));
            setStatus("");
            setError("");
          }}
          min={0}
          max={180}
          step={0.5}
          validate
        />
        {differentDay && (
          <div className="note">
            <div>
              <p role="status">
                {draft.massDay === null
                  ? "The entered masses need a day since mixing."
                  : `Unsaved masses are assigned to day ${draft.massDay}.`}
              </p>
              <div className="recipe-actions">
                {draft.massDay !== null && (
                  <button
                    type="button"
                    className="button small secondary"
                    onClick={(event) => {
                      setDraft((current) => ({
                        ...current,
                        day: current.massDay,
                      }));
                      event.currentTarget.form?.querySelector("input")?.focus();
                    }}
                  >
                    Return to day {draft.massDay}
                  </button>
                )}
                {validDay && (
                  <button
                    type="button"
                    className="button small secondary"
                    onClick={(event) => {
                      setDraft((current) => ({ ...current, massDay: day }));
                      event.currentTarget.form?.querySelector("input")?.focus();
                    }}
                  >
                    Use entered masses for day {day}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
        {status && (
          <p className="observation-status" role="status">
            {status}
          </p>
        )}
        <table>
          <thead>
            <tr>
              <th scope="col">Run</th>
              <th scope="col">{runs[0].design!.factor}</th>
              <th scope="col">Mass (g)</th>
            </tr>
          </thead>
          <tbody>
            {runs.map((batch) => {
              const design = batch.design!;
              const readings = batch.measurements.filter(
                (reading) => reading.day === day,
              );
              const mass = canEnterMass ? (masses.get(batch.id) ?? "") : "";
              return (
                <tr key={batch.id}>
                  <th scope="row">
                    {design.order}
                    <small>Block {design.block}</small>
                  </th>
                  <td>
                    <StudyLevel run={batch} />
                  </td>
                  <td>
                    {readings.length > 0 && (
                      <span className="observation-number">
                        {readings.map((reading) => reading.mass).join(", ")}
                      </span>
                    )}
                    {!mass && batch.measurements.length >= 500 ? (
                      <small>Reading limit reached</small>
                    ) : (
                      (!readings.length || mass) && (
                        <div className="field">
                          <input
                            type="number"
                            inputMode="decimal"
                            min={0.001}
                            max={200000}
                            step="any"
                            aria-label={`Run ${design.order} whole-batch mass`}
                            disabled={!canEnterMass}
                            value={mass}
                            onChange={(event) => {
                              const value = event.target.value.slice(0, 64);
                              setDraft((current) => {
                                const entries = new Map(current.masses);
                                if (value) entries.set(batch.id, value);
                                else entries.delete(batch.id);
                                return {
                                  ...current,
                                  massDay: day,
                                  masses: [...entries].filter(([id]) =>
                                    runs.some((run) => run.id === id),
                                  ),
                                };
                              });
                              setStatus("");
                              setError("");
                            }}
                          />
                        </div>
                      )
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <button
          type="submit"
          className="button primary"
          disabled={!canEnterMass || !hasMasses}
        >
          Save study readings
        </button>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
