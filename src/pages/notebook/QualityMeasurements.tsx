import SectionTitle from "../../shared/SectionTitle";
import { useState } from "react";
import { qualityDraft, selectQualityTest } from "../../domain/notebook";
import { Plus, Trash2 } from "lucide-react";
import { qualityMetrics, qualitySchema } from "../../domain/schema";
import type { QualityObservation } from "../../domain/schema";
import { Field, Note } from "../../shared/ui";
import Select from "../../shared/Select";
import useTabState from "../../shared/useTabState";

export default function QualityMeasurements({
  tabGroup,
  observations,
  onChange,
}: {
  tabGroup: string;
  observations: QualityObservation[];
  onChange: (x: QualityObservation[]) => void;
}) {
  const [draft, setDraft] = useTabState(
    `${tabGroup}.quality`,
    { metric: "penetration", day: 28, value: null, sample: "", method: "" },
    qualityDraft,
  );
  const { metric, sample, method } = draft;
  const day = draft.day ?? NaN;
  const value = draft.value ?? NaN;
  const updateDraft = (patch: Partial<typeof draft>) =>
    setDraft((current) => ({ ...current, ...patch }));
  const [error, setError] = useState("");
  const [added, setAdded] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const missingSample = submitted && !sample.trim();
  const missingMethod = submitted && !method.trim();
  const add = () => {
    setAdded("");
    setSubmitted(true);
    if (observations.length >= 500) {
      setError(
        "The 500-observation limit has been reached. Export a backup before removing records.",
      );
      return;
    }
    const parsed = qualitySchema.safeParse({
      id: crypto.randomUUID(),
      day,
      metric,
      value,
      sample,
      method,
    });
    if (!parsed.success) {
      setError("");
      return;
    }
    if (commit([...observations, parsed.data].sort((a, b) => a.day - b.day))) {
      updateDraft({ value: null });
      setSubmitted(false);
      setAdded(
        `Added day ${parsed.data.day} ${qualityMetrics[metric].label} observation for ${parsed.data.sample}: ${parsed.data.value} ${qualityMetrics[metric].unit}.`,
      );
    }
  };
  const commit = (next: QualityObservation[]) => {
    setAdded("");
    try {
      onChange(next);
      setError("");
      return true;
    } catch (error) {
      setError((error as Error).message);
      return false;
    }
  };
  return (
    <section className="panel sheet">
      <div className="panel-heading">
        <SectionTitle icon="measure">Quality observations</SectionTitle>
        <span className="tag">Measured · separate from drying</span>
      </div>
      <Note>
        Compare readings taken with the same method and conditions. These
        records do not assign a quality score or pass/fail result.
      </Note>
      <form
        className="quality-form"
        aria-label="Add quality observation"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
      >
        <label className="field">
          <span>Measurement type</span>
          <Select
            label="Measurement type"
            value={metric}
            onValueChange={(value) => {
              setDraft((current) =>
                selectQualityTest(
                  current,
                  qualitySchema.shape.metric.parse(value),
                ),
              );
              setSubmitted(false);
              setAdded("");
              setError("");
            }}
          >
            {Object.entries(qualityMetrics).map(([id, m]) => (
              <option key={id} value={id}>
                {m.label}
              </option>
            ))}
          </Select>
        </label>
        {metric === "penetration" && (
          <p className="caption">
            Enter depth in mm under a fixed load. Record the probe, load and
            dwell time. Keep impression diameters and hardness numbers in batch
            notes.
          </p>
        )}
        {metric === "force" && (
          <p className="caption">
            Enter newtons at a stated depth. Record probe, speed and sample
            temperature. Verify any reading labeled g before converting it. Keep
            peak force and penetration work in batch notes.
          </p>
        )}
        {metric === "dryingLoss" && (
          <p className="caption">
            Use % of initial sample mass and record drying temperature, time and
            endpoint. Oven loss may include more than water; it stays separate
            from the batch drying fit.
          </p>
        )}
        {(metric === "freeAlkali" || metric === "freeAlkaliNa2O") && (
          <p className="caption">
            Use the lab’s reporting basis. Soapbook stores % NaOH and % Na₂O
            equivalent separately without conversion. Keep KOH results and total
            alkali in batch notes. Record pH separately.
          </p>
        )}
        <div className="two-fields">
          <Field
            validate={submitted}
            label="Quality measurement day"
            value={day}
            onChange={(day) =>
              updateDraft({ day: Number.isFinite(day) ? day : null })
            }
            min={0}
            max={180}
            step={0.5}
          />
          <Field
            validate={submitted}
            label="Measured value"
            value={value}
            onChange={(value) =>
              updateDraft({ value: Number.isFinite(value) ? value : null })
            }
            min={0}
            max={qualityMetrics[metric].max}
            step={0.01}
            unit={qualityMetrics[metric].unit}
          />
        </div>
        <label className="field">
          <span>Sample ID</span>
          <input
            aria-label="Sample ID"
            aria-invalid={missingSample || undefined}
            aria-describedby={
              missingSample ? "quality-sample-error" : undefined
            }
            value={sample}
            onChange={(event) => updateDraft({ sample: event.target.value })}
            maxLength={100}
            placeholder="Batch/bar or laboratory sample identifier"
          />
          {missingSample && (
            <small
              className="field-error"
              role="alert"
              id="quality-sample-error"
            >
              Enter a sample ID.
            </small>
          )}
        </label>
        <label className="field">
          <span>Test method and conditions</span>
          <textarea
            aria-label="Test method and conditions"
            aria-invalid={missingMethod || undefined}
            aria-describedby={
              missingMethod ? "quality-method-error" : undefined
            }
            value={method}
            onChange={(event) => updateDraft({ method: event.target.value })}
            maxLength={2000}
            placeholder="Probe, load, dwell time; or water hardness, dilution, temperature, agitation, reporting basis, lab method…"
          />
          {missingMethod && (
            <small
              className="field-error"
              role="alert"
              id="quality-method-error"
            >
              Describe the test method and conditions.
            </small>
          )}
        </label>
        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
        <button type="submit" className="button secondary">
          <Plus size={16} />
          Add quality observation
        </button>
      </form>
      {added && (
        <p className="observation-status" role="status">
          {added}
        </p>
      )}
      {observations.length > 0 && (
        <div
          className="table-scroll"
          role="region"
          aria-label="Quality observations table"
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Measurement</th>
                <th>Result</th>
                <th>Sample / conditions</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {observations.map((q) => (
                <tr key={q.id}>
                  <td className="observation-number">{q.day}</td>
                  <td>{qualityMetrics[q.metric].label}</td>
                  <td className="observation-number">
                    {q.value} {qualityMetrics[q.metric].unit}
                  </td>
                  <td>
                    {q.sample}
                    <details>
                      <summary>Test method</summary>
                      <p>{q.method}</p>
                    </details>
                  </td>
                  <td>
                    <button
                      className="icon-button"
                      aria-label={`Remove ${qualityMetrics[q.metric].label} for ${q.sample}`}
                      onClick={() => {
                        if (
                          !window.confirm(
                            `Remove ${qualityMetrics[q.metric].label} for ${q.sample}, including its test conditions? This cannot be undone.`,
                          )
                        )
                          return;
                        commit(observations.filter((x) => x.id !== q.id));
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
      )}
    </section>
  );
}
