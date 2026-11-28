import { usePreferences, Temperature } from "./PreferencesContext";
import {
  fromKelvin,
  toKelvin,
  temperatureInputValue,
  temperatureSymbols,
} from "../domain/preferences";
import type { TemperatureEntry } from "../domain/preferences";
import { Info, ArrowUpRight, CircleHelp } from "lucide-react";
import ReferenceLink from "./ReferenceLink";
import type { GlossaryId } from "../data/glossary";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useId, useState } from "react";
// Keep a full action name available to screen readers, hover and keyboard focus.
export function IconButton({
  label,
  children,
  className = "",
  onKeyDown,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> & {
  label: string;
  children: ReactNode;
}) {
  const [labelHidden, setLabelHidden] = useState(false);
  return (
    <span
      className="icon-action"
      data-label-hidden={labelHidden}
      onPointerEnter={() => setLabelHidden(false)}
      onFocus={() => setLabelHidden(false)}
    >
      <button
        type="button"
        {...props}
        className={`icon-button ${className}`}
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "Escape") setLabelHidden(true);
          onKeyDown?.(event);
        }}
      >
        {children}
      </button>
      <span className="icon-action-label" aria-hidden="true">
        {label}
      </span>
    </span>
  );
}

export function Field({
  label,
  value,
  onChange,
  unit,
  min,
  max,
  step = 1,
  hint,
  definition,
  temperatureEntry,
  onTemperatureEntry,
  validate = false,
  onFocus,
  onBlur,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
  definition?: GlossaryId;
  temperatureEntry?: TemperatureEntry;
  onTemperatureEntry?: (entry: TemperatureEntry) => void;
  validate?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}) {
  const preferences = usePreferences();
  const id = useId();
  const temperatureUnit = preferences.temperatureUnits[0];
  const isTemperature = unit === "K";
  const convert = (n: number) =>
    isTemperature ? fromKelvin(n, temperatureUnit) : n;
  const shown = isTemperature
    ? temperatureInputValue(value, temperatureUnit, temperatureEntry)
    : value;
  const fieldError =
    validate &&
    (!Number.isFinite(value)
      ? "Enter a number."
      : (min !== undefined && value < min) || (max !== undefined && value > max)
        ? `Enter ${min === undefined ? `at most ${convert(max!)}` : max === undefined ? `at least ${convert(min)}` : `a value from ${convert(min)} to ${convert(max)}`}.`
        : "");
  return (
    <label className="field">
      <span>
        {label}
        {definition && (
          <ReferenceLink
            page="glossary"
            fragment={definition}
            label={`Define ${label}`}
            className="term-help"
          >
            <CircleHelp size={15} aria-hidden="true" />
          </ReferenceLink>
        )}
      </span>
      <div className="input-unit">
        <input
          aria-label={label}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={
            [
              unit && `${id}-unit`,
              isTemperature && `${id}-temperature`,
              hint && `${id}-hint`,
              fieldError && `${id}-error`,
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          type="number"
          value={Number.isFinite(shown) ? shown : ""}
          min={min === undefined ? undefined : convert(min)}
          max={max === undefined ? undefined : convert(max)}
          step={isTemperature ? "any" : step}
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={(e) => {
            const numeric =
              e.target.value === "" ? NaN : Number(e.target.value);
            if (isTemperature && onTemperatureEntry)
              onTemperatureEntry({ value: numeric, unit: temperatureUnit });
            else
              onChange(
                isTemperature ? toKelvin(numeric, temperatureUnit) : numeric,
              );
          }}
        />
        {unit && (
          <span id={`${id}-unit`}>
            {isTemperature ? temperatureSymbols[temperatureUnit] : unit}
          </span>
        )}
      </div>
      {isTemperature && (
        <small id={`${id}-temperature`}>
          <Temperature kelvin={value} entry={temperatureEntry} />
        </small>
      )}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {fieldError && (
        <small className="field-error" role="alert" id={`${id}-error`}>
          {fieldError}
        </small>
      )}
    </label>
  );
}
export function Note({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "warning";
}) {
  return (
    <div className={`note ${tone}`}>
      <Info size={16} />
      <div>{children}</div>
    </div>
  );
}
export function External({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} />
    </a>
  );
}
