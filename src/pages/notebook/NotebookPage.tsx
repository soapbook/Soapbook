import SectionTitle from "../../shared/SectionTitle";
import { Temperature } from "../../shared/PreferencesContext";
import { useEffect, useMemo, useState } from "react";
import useTabState from "../../shared/useTabState";
import { tabId } from "../../app/tabState";
import {
  normalizeProjectScope,
  projectScope,
  scopeProjectId,
} from "../../app/navigation";
import { browseBatches } from "../../domain/notebook";
import { FlaskConical, Plus, Trash2, ArrowUpRight } from "lucide-react";
import type { Experiment, Project, Recipe } from "../../domain/schema";
import { measurementSchema } from "../../domain/schema";
import { calculate, fitDrying, fmt, MODEL_VERSION } from "../../domain/model";
import { Field, Note } from "../../shared/ui";
import QualityMeasurements from "./QualityMeasurements";
import MeasurementGuide from "../../shared/MeasurementGuide";
import Select from "../../shared/Select";
import { recordDate } from "../../shared/recordDate";
import DryingComparison from "./DryingComparison";
export default function Notebook({
  experiments,
  projects,
  initialProjectId,
  onProjectFilterChange,
  onChange,
  onLoad,
  onSaveRecipe,
  onWorkbench,
  selectedId,
  onSelect,
  query,
  onQueryChange,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  query: string;
  onQueryChange: (query: string) => void;
  onWorkbench: () => void;
  experiments: Experiment[];
  projects: Project[];
  initialProjectId?: string;
  onProjectFilterChange: (id: string) => void;
  onChange: (x: Experiment[]) => void;
  onLoad: (r: Recipe) => void;
  onSaveRecipe: (r: Recipe, notes: string, projectId?: string | null) => void;
}) {
  const validProject = (id: string) =>
    id === "all" ||
    id === "none" ||
    projects.some((p) => p.id === scopeProjectId(id) || p.id === id);
  const [storedProjectFilter, rememberProjectFilter] = useTabState(
    "notebook.project",
    "all",
    tabId.refine(validProject),
    initialProjectId && validProject(initialProjectId)
      ? initialProjectId
      : undefined,
  );
  const projectFilter = normalizeProjectScope(
    storedProjectFilter,
    projects.map((p) => p.id),
  );
  useEffect(() => {
    if (initialProjectId !== undefined)
      rememberProjectFilter(
        validProject(initialProjectId) ? initialProjectId : "all",
      );
  }, [initialProjectId, projects, rememberProjectFilter]);
  const setProjectFilter = (id: string) => {
    rememberProjectFilter(id);
    onProjectFilterChange(id);
  };
  const visible = useMemo(
    () =>
      browseBatches(
        experiments,
        query,
        projectFilter === "all"
          ? undefined
          : projectFilter === "none"
            ? null
            : scopeProjectId(projectFilter),
      ),
    [experiments, query, projectFilter],
  );
  const exp = visible.find((x) => x.id === selectedId) ?? visible[0];
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Batch records</h1>
          <p>Record batch readings and compare them with the drying chart.</p>
        </div>
        <div className="heading-actions">
          <span className="tag">{experiments.length} / 100 batches</span>
          <button className="button secondary" onClick={onWorkbench}>
            Return to workbench
          </button>
        </div>
      </div>
      <div className="notebook-filters">
        <label className="field">
          <span>Search batches</span>
          <input
            type="search"
            aria-label="Search batches"
            placeholder="Name or planned factor"
            value={query}
            maxLength={2000}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
        <label className="field">
          <span>Show batches in project</span>
          <Select
            label="Filter batches by project"
            value={projectFilter}
            onValueChange={setProjectFilter}
          >
            <option value="all">All projects</option>
            <option value="none">Unassigned</option>
            {projects.map((p) => (
              <option key={p.id} value={projectScope(p.id)}>
                {p.name}
              </option>
            ))}
          </Select>
        </label>
      </div>
      {!exp ? (
        <div className="empty-state hemmed">
          <FlaskConical size={36} />
          <h2>
            {experiments.length
              ? query.trim()
                ? "No matching batches"
                : "No batches in this project"
              : "No batch records"}
          </h2>
          <p>
            {experiments.length
              ? "Try another search or show all batches."
              : "Choose Record & open notebook in the workbench, or save batches from the planner."}
          </p>
          <button
            className="button secondary"
            onClick={
              experiments.length
                ? () => {
                    onQueryChange("");
                    setProjectFilter("all");
                  }
                : onWorkbench
            }
          >
            {experiments.length ? "Show all batches" : "Open workbench"}
          </button>
        </div>
      ) : (
        <div className="notebook-grid">
          <aside
            className="panel experiment-list hemmed"
            aria-labelledby="notebook-batches"
          >
            <div className="panel-heading">
              <SectionTitle id="notebook-batches" icon="notebook">
                Batches
              </SectionTitle>
              <span className="tag">
                {visible.length} of {experiments.length}
              </span>
            </div>
            {visible.map((e) => (
              <button
                key={e.id}
                className={`experiment-item ${e.id === exp.id ? "active" : ""}`}
                aria-pressed={e.id === exp.id}
                onClick={() => {
                  onSelect(e.id);
                }}
              >
                <span>{e.recipe.name}</span>
                <small>
                  {e.design &&
                    `Planned run ${e.design.order} · block ${e.design.block} · `}
                  {e.projectId
                    ? `${projects.find((p) => p.id === e.projectId)?.name ?? "Project"} · `
                    : ""}
                  {recordDate(e.created)} · {e.recipe.method} process ·{" "}
                  {e.measurements.length + e.quality.length} observations
                </small>
              </button>
            ))}
          </aside>
          <BatchRecord
            key={exp.id}
            exp={exp}
            projects={projects}
            experiments={experiments}
            onChange={onChange}
            onLoad={onLoad}
            onSaveRecipe={onSaveRecipe}
          />
        </div>
      )}
    </>
  );
}

function BatchRecord({
  exp,
  projects,
  experiments,
  onChange,
  onLoad,
  onSaveRecipe,
}: {
  exp: Experiment;
  projects: Project[];
  experiments: Experiment[];
  onChange: (experiments: Experiment[]) => void;
  onLoad: (recipe: Recipe, details?: string) => void;
  onSaveRecipe: (
    recipe: Recipe,
    notes: string,
    projectId?: string | null,
  ) => void;
}) {
  const [day, setDay] = useState(1),
    [mass, setMass] = useState(NaN),
    [note, setNote] = useState(""),
    [error, setError] = useState("");
  const [added, setAdded] = useState("");
  const [fit, setFit] = useState<ReturnType<typeof fitDrying> | null>(null);
  const [fitStale, setFitStale] = useState(false);
  const [fitError, setFitError] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const sameDay = exp.measurements.some(
    (reading) => reading.id !== editing && reading.day === day,
  );
  const resetReading = () => {
    setMass(NaN);
    setNote("");
    setEditing(null);
  };
  const [deleteError, setDeleteError] = useState("");
  const update = (change: Partial<Experiment>) => {
    try {
      onChange(
        experiments.map((e) => (e.id === exp.id ? { ...e, ...change } : e)),
      );
      if (change.measurements) {
        if (fit) setFitStale(true);
        setFit(null);
        setFitError("");
        setAdded("");
      }
      setError("");
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  };
  const add = () => {
    setAdded("");
    if (!editing && exp.measurements.length >= 500) {
      setError(
        "This experiment has reached the 500-measurement limit. Export a backup before removing observations.",
      );
      return;
    }
    const parsed = measurementSchema.safeParse({
      id: editing ?? crypto.randomUUID(),
      day,
      mass,
      note,
    });
    if (!parsed.success) {
      setError("Enter a day from 0–180 and a positive whole-batch mass.");
      return;
    }
    if (
      exp.measurements.some(
        (reading) =>
          reading.id !== editing &&
          reading.day === day &&
          reading.mass === mass &&
          reading.note === note,
      ) &&
      !window.confirm(
        "An identical day, mass and note already exist. Keep both observations?",
      )
    )
      return;
    if (
      update({
        measurements: [
          ...exp.measurements.filter((reading) => reading.id !== editing),
          parsed.data,
        ].sort((a, b) => a.day - b.day),
      })
    ) {
      resetReading();
      setAdded(
        `${editing ? "Updated" : "Added"} day ${fmt(parsed.data.day)} whole-batch reading: ${fmt(parsed.data.mass, 2)} g.`,
      );
    }
  };
  return (
    <div>
      <section className="panel sheet">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">RECIPE SNAPSHOT</span>
            <h2>{exp.recipe.name}</h2>
          </div>
          <button
            className="button secondary"
            onClick={() => onLoad(exp.recipe)}
          >
            Load recipe <ArrowUpRight size={15} />
          </button>
        </div>
        <div className="recipe-actions">
          <button
            className="text-button"
            onClick={() => onSaveRecipe(exp.recipe, exp.notes, exp.projectId)}
          >
            Save a copy to recipe library <Plus size={15} />
          </button>
          <button
            className="button small secondary"
            onClick={() => {
              if (
                !window.confirm(
                  `Delete batch “${exp.recipe.name}”, its notes, ${exp.measurements.length} drying observations and ${exp.quality.length} quality observations? Export a backup first if you need to keep this record. This cannot be undone.`,
                )
              )
                return;
              try {
                onChange(experiments.filter((record) => record.id !== exp.id));
              } catch (error) {
                setDeleteError((error as Error).message);
              }
            }}
          >
            <Trash2 size={15} aria-hidden="true" /> Delete batch
          </button>
        </div>
        {deleteError && (
          <div className="error" role="alert">
            {deleteError}
          </div>
        )}
        <p className="caption">
          Recorded model: {exp.modelVersion ?? "not recorded (legacy)"} ·
          Calculations use {MODEL_VERSION}.
        </p>
        <label className="field">
          <span>Batch project</span>
          <Select
            label="Batch project"
            value={exp.projectId ?? ""}
            onValueChange={(value) => update({ projectId: value || null })}
          >
            <option value="">Unassigned</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </label>
        {exp.design && (
          <p className="caption">
            Planned run {exp.design.order} · Block {exp.design.block} ·{" "}
            {exp.design.factor}:{" "}
            {exp.design.unit === "K" || exp.design.unit === "°C" ? (
              <Temperature
                kelvin={
                  exp.design.unit === "°C"
                    ? exp.design.level + 273.15
                    : exp.design.level
                }
                entry={exp.recipe.temperatureEntry}
              />
            ) : (
              <>
                {exp.design.level} {exp.design.unit}
              </>
            )}{" "}
            · Seed {exp.design.seed}
          </p>
        )}
        <div className="snapshot-summary">
          <span>
            {fmt(
              exp.recipe.oils.reduce((s, o) => s + o.grams, 0),
              0,
            )}{" "}
            g oils
          </span>
          <span>{exp.recipe.discount}% target discount</span>
          <span>
            <Temperature
              kelvin={exp.recipe.temperatureK}
              entry={exp.recipe.temperatureEntry}
            />
          </span>
          <span>{exp.recipe.halfLife} d drying half-life</span>
        </div>
        <label className="field">
          <span>Batch notes & conditions</span>
          <textarea
            aria-label="Batch notes and conditions"
            placeholder="Record oil lots, actual temperature, mixing, humidity, airflow, bar geometry, and any material lost…"
            value={exp.notes}
            onChange={(e) => update({ notes: e.target.value.slice(0, 10000) })}
          />
        </label>
      </section>
      <section className="panel sheet">
        <div className="panel-heading">
          <SectionTitle icon="measure">Drying observations</SectionTitle>
          <span className="tag">Measured</span>
        </div>
        <Note>
          Weigh the same whole batch without its mold. Day 0 is mixing; drying
          starts at unmolding. Keep individual-bar readings separate.
        </Note>
        <form
          id="drying-reading-form"
          className="measurement-form"
          aria-label="Add drying observation"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            add();
          }}
        >
          <Field
            label="Day since mixing"
            value={day}
            onChange={setDay}
            min={0}
            max={180}
            step={0.5}
          />
          <Field
            label="Whole-batch mass"
            value={mass}
            onChange={setMass}
            min={0.001}
            max={200000}
            step={0.1}
            unit="g"
          />
          <label className="field">
            <span>Observation</span>
            <input
              aria-label="Measurement note"
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 1000))}
              placeholder="Optional note"
            />
          </label>
          <button type="submit" className="button secondary add-measure">
            {!editing && <Plus size={16} aria-hidden="true" />}{" "}
            {editing
              ? "Save correction"
              : sameDay
                ? "Add same-day replicate"
                : "Add reading"}
          </button>
          {editing && (
            <button
              type="button"
              className="text-button"
              onClick={() => {
                resetReading();
                setError("");
              }}
            >
              Cancel correction
            </button>
          )}
        </form>
        {added && (
          <p className="observation-status" role="status">
            {added}
          </p>
        )}
        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
        {exp.measurements.length ? (
          <>
            <p className="caption narrow-table-hint">
              Scroll the table for notes and reading actions.
            </p>
            <div
              className="table-scroll"
              role="region"
              aria-label="Drying observations table"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Mass (g)</th>
                    <th>Observation</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {exp.measurements.map((m) => (
                    <tr key={m.id}>
                      <td className="observation-number">{fmt(m.day)}</td>
                      <td className="observation-number">{fmt(m.mass)}</td>
                      <td>{m.note || "—"}</td>
                      <td>
                        <button
                          className="text-button"
                          aria-label={`Edit day ${m.day} reading at ${m.mass} g`}
                          onClick={() => {
                            setEditing(m.id);
                            setDay(m.day);
                            setMass(m.mass);
                            setNote(m.note);
                            setAdded("");
                            setError("");
                            document
                              .querySelector<HTMLInputElement>(
                                "#drying-reading-form input",
                              )
                              ?.focus();
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="icon-button"
                          aria-label={`Remove day ${m.day} measurement`}
                          onClick={() => {
                            if (
                              !window.confirm(
                                `Remove the day ${m.day} drying observation and its note? This cannot be undone.`,
                              )
                            )
                              return;
                            const removed = update({
                              measurements: exp.measurements.filter(
                                (x) => x.id !== m.id,
                              ),
                            });
                            if (removed && editing === m.id) resetReading();
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="muted">
            No measurements yet. Record at least three distinct times at or
            after unmolding, spanning at least two days, to fit drying.
          </p>
        )}
        <div className="fit-row">
          <button
            className="button primary"
            onClick={() => {
              try {
                setFit(fitDrying(exp.recipe, exp.measurements));
                setFitStale(false);
                setFitError("");
              } catch (e) {
                setFitError((e as Error).message);
              }
            }}
          >
            {fitStale ? "Refit drying half-life" : "Fit drying half-life"}
          </button>
          <span className="caption">
            Recipe floor fixed at {exp.recipe.waterFloor}% of initial water.
          </span>
        </div>
        {fitError && (
          <p className="error" role="alert">
            {fitError}
          </p>
        )}
        {fitStale && (
          <p className="caption" role="status">
            Readings changed. Refit to update the comparison curve.
          </p>
        )}
        {fit && (
          <div className="fit-result">
            <strong>Fitted half-life: {fmt(fit.halfLife, 2)} days</strong>
            <p>
              RMSE {fmt(fit.rmse, 2)} g · {fit.n} observations ·{" "}
              {fit.boundary
                ? "Fit reaches a search boundary; revise assumptions."
                : "Fit describes these observations; it is not independent validation."}
            </p>
            <button
              className="button secondary"
              onClick={() =>
                onLoad(
                  {
                    ...exp.recipe,
                    halfLife: Number(fit.halfLife.toFixed(3)),
                  },
                  `Batch snapshot with a fitted drying half-life of ${fmt(fit.halfLife, 2)} days · floor stays at ${exp.recipe.waterFloor}%`,
                )
              }
            >
              Review fitted recipe for workbench <ArrowUpRight size={15} />
            </button>
          </div>
        )}
        <DryingComparison
          recipe={exp.recipe}
          measurements={exp.measurements}
          fittedHalfLife={fit?.halfLife}
        />
      </section>
      <QualityMeasurements
        key={exp.id}
        observations={exp.quality}
        onChange={(quality) => update({ quality })}
      />
      <details className="measurement-reference">
        <summary>Measurement reference</summary>
        <MeasurementGuide />
      </details>
      <section className="panel quiet hemmed">
        <SectionTitle icon="measure">
          Suggested drying measurements
        </SectionTitle>
        <p>
          Try whole-batch readings at unmolding and days 3, 7, 14, 21, 28 and
          42. Keep bar shape and storage consistent; test hardness or wash loss
          separately.
        </p>
        <p className="caption">
          A mass fit cannot recover reaction kinetics, alkali excess, or crystal
          structure. Initial modeled batch mass:{" "}
          {(() => {
            try {
              return fmt(calculate(exp.recipe).initialMass) + " g";
            } catch {
              return "outside model domain";
            }
          })()}
          .
        </p>
      </section>
    </div>
  );
}
