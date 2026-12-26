import ReferenceLink, { Term } from "../shared/ReferenceLink";
import SectionTitle from "../shared/SectionTitle";
import { Temperature, usePreferences } from "../shared/PreferencesContext";
import { formatTemperature, toKelvin, fromKelvin } from "../domain/preferences";
import { useMemo, useState } from "react";
import { ArrowDownToLine, FlaskConical } from "lucide-react";
import {
  factors,
  makePlan,
  planExperiments,
  planCSV,
  isDoseFactor,
  plannerDesignDraftSchema,
} from "../domain/experiments";
import type { Design, Factor } from "../domain/experiments";
import {
  recipeSchema,
  type Recipe,
  type Experiment,
  type Project,
} from "../domain/schema";
import { z } from "zod";
import useTabState from "../shared/useTabState";
import { oils, oilById } from "../data/oils";
import { calculate, fmt } from "../domain/model";
import { Field, Note } from "../shared/ui";
import { download } from "../domain/storage";
import MeasurementGuide from "../shared/MeasurementGuide";
import { factorEvidence } from "../data/evidence";
import EvidenceLinks from "../shared/EvidenceLinks";
import Select from "../shared/Select";

export default function Planner({
  recipe,
  projects,
  remaining,
  onSave,
  onLoad,
  onOpenNotebook,
}: {
  onOpenNotebook: (ids: string[]) => void;
  recipe: Recipe;
  projects: Project[];
  remaining: number;
  onSave: (runs: Experiment[]) => void;
  onLoad: (r: Recipe, details: string) => void;
}) {
  const preferences = usePreferences();
  const [base, setBase] = useTabState("planner.base", recipe, recipeSchema);
  const [name, setName] = useTabState(
    "planner.name",
    "Reference blend trial",
    z.string().max(60),
  );
  const [notes, setNotes] = useTabState(
    "planner.notes",
    "",
    z.string().max(10000),
  );
  const defaultDesign: Design = {
    factor: "discount",
    levels: [3, 5, 7],
    oilMass: 500,
    blocks: 2,
    seed: 20260927,
    donor: recipe.oils.find((o) => o.grams > 0)?.id ?? "olive",
    recipient: "shea",
  };
  const [d, setDesign] = useTabState(
    "planner.design",
    defaultDesign,
    plannerDesignDraftSchema,
  );
  const [saveError, setSaveError] = useState("");
  const [savedIds, setSavedIds] = useTabState(
    "planner.saved",
    [] as string[],
    z.array(z.string().max(100)).max(30),
  );
  const saved = savedIds.length > 0;
  const [projectId, setProjectId] = useTabState<string | null>(
    "planner.project",
    null,
    z.string().max(100).nullable(),
  );
  const projectAvailable =
    projectId === null || projects.some((project) => project.id === projectId);
  const change = (patch: Partial<Design>) => {
    setDesign((x) => ({ ...x, ...patch }));
    setSavedIds([]);
    setSaveError("");
  };
  const result = useMemo(() => {
    try {
      return { runs: makePlan(base, d), error: "" };
    } catch (e) {
      return { runs: [], error: (e as Error).message };
    }
  }, [base, d]);
  const { runs } = result;
  const variants = [...new Map(runs.map((r) => [r.level, r])).values()].sort(
    (a, b) => a.level - b.level,
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Plan a controlled comparison</h1>
          <p>
            Change one ingredient or setting, then compare separately made
            batches.
          </p>
        </div>
      </div>
      <Note>
        Make a separate batch for each trial. Several bars from one batch do not
        count as repeats. Starter levels are examples, not recommended doses.{" "}
        <Term id="block">About blocks</Term>
      </Note>
      {JSON.stringify(base) !== JSON.stringify(recipe) && (
        <Note>
          The workbench differs from this saved planning snapshot. Use “Refresh
          from workbench” to plan from the current recipe.
        </Note>
      )}
      <div className="planner-grid">
        <section className="panel sheet">
          <div className="panel-heading">
            <SectionTitle icon="planner">Design your comparison</SectionTitle>
            <span className="tag">{runs.length} batches</span>
          </div>
          <div className="planner-source">
            <strong>Recipe snapshot: {base.name}</strong>
            <p>
              {base.method} process ·{" "}
              {fmt(
                base.oils.reduce((s, o) => s + o.grams, 0),
                0,
              )}{" "}
              g oils before scaling
            </p>
            <button
              className="button secondary small"
              onClick={() => {
                setBase(structuredClone(recipe));
                change({
                  donor: recipe.oils.find((o) => o.grams > 0)?.id ?? "olive",
                });
              }}
            >
              Refresh from workbench
            </button>
          </div>
          <label className="field">
            <span>Study name</span>
            <input
              aria-label="Study name"
              value={name}
              maxLength={60}
              onChange={(e) => {
                setName(e.target.value);
                setSavedIds([]);
              }}
            />
          </label>
          <label className="field">
            <span>Factor to vary</span>
            <Select
              label="Factor to vary"
              value={d.factor}
              onValueChange={(value) => {
                const factor = value as Factor;
                change({
                  factor,
                  levels: [...factors[factor].levels],
                  temperatureEntries:
                    factor === "temperature"
                      ? factors.temperature.levels.map((kelvin) => ({
                          value: fromKelvin(
                            kelvin,
                            preferences.temperatureUnits[0],
                          ),
                          unit: preferences.temperatureUnits[0],
                        }))
                      : undefined,
                });
              }}
            >
              {Object.entries(factors).map(([key, spec]) => (
                <option key={key} value={key}>
                  {spec.label}
                </option>
              ))}
            </Select>
          </label>
          {d.factor === "replacement" && (
            <div className="two-fields">
              <label className="field">
                <span>Replace oil</span>
                <Select
                  label="Replace oil"
                  value={d.donor}
                  onValueChange={(value) => change({ donor: value })}
                >
                  {[
                    ...new Set(
                      base.oils.filter((o) => o.grams > 0).map((o) => o.id),
                    ),
                  ].map((id) => (
                    <option key={id} value={id}>
                      {oilById(id).name}
                    </option>
                  ))}
                </Select>
              </label>
              <label className="field">
                <span>With oil</span>
                <Select
                  label="With oil"
                  value={d.recipient}
                  onValueChange={(value) => change({ recipient: value })}
                >
                  {oils.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </Select>
              </label>
            </div>
          )}
          <div className="three-fields">
            {d.levels.map((level, i) => (
              <Field
                key={i}
                validate
                label={`Level ${i + 1}`}
                value={level}
                temperatureEntry={d.temperatureEntries?.[i]}
                onTemperatureEntry={(entry) =>
                  change({
                    levels: d.levels.map((x, j) =>
                      i === j ? toKelvin(entry.value, entry.unit) : x,
                    ),
                    temperatureEntries: d.levels.map((_, j) =>
                      i === j
                        ? Number.isFinite(entry.value)
                          ? entry
                          : undefined
                        : d.temperatureEntries?.[j],
                    ),
                  })
                }
                onChange={(v) =>
                  change({ levels: d.levels.map((x, j) => (i === j ? v : x)) })
                }
                min={factors[d.factor].min}
                max={factors[d.factor].max}
                step={d.factor === "sodiumGluconate" ? 0.25 : 0.5}
                unit={factors[d.factor].unit}
              />
            ))}
          </div>
          <div className="recipe-actions">
            <button
              className="button small secondary"
              disabled={d.levels.length >= 5}
              onClick={() => change({ levels: [...d.levels, NaN] })}
            >
              Add level
            </button>
            <button
              className="button small secondary"
              disabled={d.levels.length <= 2}
              onClick={() =>
                change({
                  levels: d.levels.slice(0, -1),
                  temperatureEntries: d.temperatureEntries?.slice(0, -1),
                })
              }
            >
              Remove last level
            </button>
            <span className="caption">Use 2–5 distinct levels.</span>
          </div>
          <div className="two-fields">
            <Field
              label="Oils per batch"
              value={d.oilMass}
              onChange={(v) => change({ oilMass: v })}
              min={100}
              max={10000}
              unit="g"
            />
            <Field
              label="Independent blocks"
              definition="block"
              value={d.blocks}
              onChange={(v) => change({ blocks: v })}
              min={1}
              max={6}
            />
          </div>
          <Field
            label="Randomization seed"
            value={d.seed}
            onChange={(v) => change({ seed: v })}
            min={0}
            max={4294967295}
            hint="Same seed, same run order. Record any changes to the actual order."
          />
          <label className="field">
            <span>Controls and hypothesis</span>
            <textarea
              aria-label="Controls and hypothesis"
              value={notes}
              maxLength={4000}
              onChange={(e) => {
                setNotes(e.target.value);
                setSavedIds([]);
              }}
              placeholder="What do you expect to change? Define oil lots, mixing, mold geometry, storage and test methods."
            />
          </label>
          {result.error && (
            <div className="error" role="alert">
              {result.error}
            </div>
          )}
        </section>
        <div>
          <section className="panel sheet">
            <div className="panel-heading">
              <SectionTitle icon="workbench">Variant inputs</SectionTitle>
              <span className="tag">Calculated inputs</span>
            </div>
            <p className="caption">
              Other inputs stay fixed after scaling. Changing oil, discount or
              acid can also change lye and water amounts.
            </p>
            {d.factor === "temperature" && (
              <Note>
                Use starting temperature for cold process or hold temperature
                for hot process. Record actual temperatures; self-heating is not
                predicted.
              </Note>
            )}
            {d.factor === "replacement" && (
              <Note>
                Replace this % of total oils from{" "}
                {oilById(d.donor)?.name ?? "the original oil"}. New oil uses
                reference SAP; existing lot overrides stay in place.
              </Note>
            )}
            {isDoseFactor(d.factor) && (
              <Note>
                Dose is the weighed{" "}
                {d.factor === "salt"
                  ? "NaCl"
                  : d.factor === "citric"
                    ? base.acidForm + " citric acid"
                    : d.factor === "sodiumCitrate"
                      ? base.citrateForm + " trisodium citrate"
                      : d.factor === "sorbitol"
                        ? `sorbitol material (${base.sorbitolConcentration}% sorbitol)`
                        : "dry sodium gluconate"}{" "}
                mass as a percentage of total oils.
                {d.factor === "citric" &&
                  " Acid needs extra NaOH and its solution water."}{" "}
                {d.factor === "sodiumCitrate" &&
                  " Keep the salt form fixed; dihydrate adds water with the dose."}{" "}
                {d.factor === "sorbitol" &&
                  " Keep sorbitol content fixed. This is purchased material dose; its water also changes."}{" "}
              </Note>
            )}
            <p className="caption narrow-table-hint">
              Scroll the table to open a variant.
            </p>
            <div
              className="table-scroll"
              role="region"
              aria-label="Variant inputs table"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>NaOH reagent (g)</th>
                    <th>Added water (g)</th>
                    {isDoseFactor(d.factor) && <th>Factor dose (g)</th>}
                    <th>Review</th>
                  </tr>
                </thead>
                <tbody>
                  {variants.map((run) => {
                    const c = calculate(run.recipe);
                    return (
                      <tr key={run.level}>
                        <td>
                          {d.factor === "temperature" ? (
                            <Temperature
                              kelvin={run.level}
                              entry={run.recipe.temperatureEntry}
                            />
                          ) : (
                            <>
                              {run.level} {factors[d.factor].unit}
                            </>
                          )}
                        </td>
                        <td>{fmt(c.lye, 2)}</td>
                        <td>{fmt(c.water, 2)}</td>
                        {isDoseFactor(d.factor) && (
                          <td>{fmt(run.recipe[d.factor], 2)}</td>
                        )}
                        <td>
                          <button
                            className="text-button"
                            onClick={() => {
                              const level =
                                d.factor === "temperature"
                                  ? formatTemperature(
                                      run.level,
                                      [preferences.temperatureUnits[0]],
                                      run.recipe.temperatureEntry,
                                    )
                                  : `${run.level} ${factors[d.factor].unit}`;
                              const variant = `${factors[d.factor].label} ${level}`;
                              onLoad(
                                {
                                  ...run.recipe,
                                  name: `${(name.trim() || "Trial").slice(0, 97 - variant.length)} · ${variant}`,
                                },
                                `${variant} · ${fmt(d.oilMass)} g oils`,
                              );
                            }}
                          >
                            Open variant{" "}
                            {d.factor === "temperature"
                              ? formatTemperature(
                                  run.level,
                                  [preferences.temperatureUnits[0]],
                                  run.recipe.temperatureEntry,
                                )
                              : run.level}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="caption">
              Check each recipe and supplier data in the workbench before making
              a batch.
            </p>
          </section>
          <details className="panel factor-evidence hemmed">
            <summary>Study notes & measurement methods</summary>
            <p>
              <ReferenceLink page="manual" fragment="manual-experiment">
                How to plan and measure →
              </ReferenceLink>
            </p>

            <p>{factorEvidence[d.factor].rationale}</p>
            <dl>
              <dt>Control and record</dt>
              <dd>{factorEvidence[d.factor].controls}</dd>
              <dt>Suggested observations</dt>
              <dd>{factorEvidence[d.factor].measurements}</dd>
            </dl>
            <EvidenceLinks ids={factorEvidence[d.factor].sources} />
            <p className="caption">
              Saved plans and CSV exports include the rationale, controls,
              source links and each source’s model use. “Do not transfer” marks
              results that cannot supply model inputs.
            </p>
          </details>
          <section className="panel sheet">
            <div className="panel-heading">
              <SectionTitle icon="plan">Randomized run order</SectionTitle>
              <span className="tag">Within each block</span>
            </div>
            <div className="run-order">
              {runs.map((r) => (
                <div key={r.order}>
                  <span className="run-number">{r.order}</span>
                  <span>
                    Block {r.block}
                    <strong>
                      {d.factor === "temperature" ? (
                        <Temperature
                          kelvin={r.level}
                          entry={r.recipe.temperatureEntry}
                        />
                      ) : (
                        <>
                          {r.level} {factors[d.factor].unit}
                        </>
                      )}
                    </strong>
                  </span>
                </div>
              ))}
            </div>
            {d.blocks === 1 && (
              <p className="caption">
                One block gives one batch per level. Add blocks to assess
                batch-to-batch repeatability.
              </p>
            )}
            <label className="field">
              <span>Save batches to project</span>
              <Select
                label="Save batches to project"
                value={projectId ?? ""}
                onValueChange={(value) => {
                  setProjectId(value || null);
                  setSavedIds([]);
                  setSaveError("");
                }}
              >
                <option value="">Unassigned</option>
                {!projectAvailable && (
                  <option value={projectId!} disabled>
                    Unavailable project
                  </option>
                )}
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </Select>
              <small>Applies to every run in this save.</small>
            </label>
            {!projectAvailable && (
              <p className="error" role="alert">
                The selected project is no longer available. Choose a project or
                Unassigned before saving.
              </p>
            )}
            <div className="planner-actions">
              <button
                className="button primary"
                disabled={
                  !runs.length ||
                  saved ||
                  runs.length > remaining ||
                  !projectAvailable
                }
                onClick={() => {
                  try {
                    const batches = planExperiments(
                      runs,
                      d,
                      name,
                      notes,
                      projectId,
                    );
                    onSave(batches);
                    setSavedIds(batches.map((batch) => batch.id));
                    setSaveError("");
                  } catch (e) {
                    setSaveError((e as Error).message);
                  }
                }}
              >
                <FlaskConical size={16} />
                {saved ? "Saved to notebook" : "Save planned batches"}
              </button>
              <button
                className="button secondary"
                disabled={!runs.length}
                onClick={() =>
                  download(
                    "soapbook-experiment-plan.csv",
                    planCSV(runs, d, name, notes),
                    "text/csv",
                  )
                }
              >
                <ArrowDownToLine size={16} />
                Export plan
              </button>
            </div>
            <p className="caption">
              This draft stays in this tab when you reload. Save the runs or
              export the plan to keep it elsewhere.
            </p>
            {runs.length > remaining && (
              <div className="error" role="alert">
                Only {remaining} notebook slots remain. Export a backup before
                making room.
              </div>
            )}
            {saveError && (
              <div className="error" role="alert">
                {saveError}
              </div>
            )}
            {saved && (
              <div className="planner-saved">
                <p role="status">
                  Saved {runs.length} recipe snapshots, in run order. Open the
                  experiment notebook to record results.
                </p>
                <button
                  className="button secondary"
                  onClick={() => onOpenNotebook(savedIds)}
                >
                  Open saved batches
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
      <details className="measurement-reference">
        <summary>Measurement reference</summary>
        <MeasurementGuide />
      </details>
    </>
  );
}
