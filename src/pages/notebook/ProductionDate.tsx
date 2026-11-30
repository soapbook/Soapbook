import { useId, useState } from "react";
import { z } from "zod";
import { productionDateSchema } from "../../domain/schema";
import { recordDate } from "../../shared/recordDate";
import useTabState from "../../shared/useTabState";

const dateDraft = z.union([productionDateSchema, z.literal("")]).nullable();

export default function ProductionDate({
  tabGroup,
  madeOn,
  onSave,
}: {
  tabGroup: string;
  madeOn?: string;
  onSave: (date?: string) => void;
}) {
  const hintId = useId();
  const [draft, setDraft] = useTabState(`${tabGroup}.date`, null, dateDraft);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const value = draft ?? madeOn ?? "";
  const changed = value !== (madeOn ?? "");
  return (
    <form
      className="production-date"
      aria-label="Batch production date"
      onSubmit={(event) => {
        event.preventDefault();
        if (!changed) return;
        try {
          onSave(value ? productionDateSchema.parse(value) : undefined);
          setDraft(null);
          setMessage(
            value ? "Production date recorded." : "Production date removed.",
          );
          setError("");
        } catch (error) {
          setError((error as Error).message);
        }
      }}
    >
      <div className="production-date-fields">
        <label className="field">
          <span>Date made</span>
          <input
            type="date"
            min="0001-01-01"
            max="9999-12-31"
            aria-describedby={hintId}
            value={value}
            onChange={(event) => {
              setDraft(event.target.value);
              setMessage("");
              setError("");
            }}
          />
        </label>
        <button type="submit" className="button secondary" disabled={!changed}>
          Save date
        </button>
      </div>
      <small className="caption" id={hintId}>
        Use the mixing date for day 0.
        {changed && madeOn && ` Recorded date: ${recordDate(madeOn)}.`}
      </small>
      {message && (
        <p className="observation-status" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
