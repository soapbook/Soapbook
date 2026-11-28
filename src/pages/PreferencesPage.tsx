import SectionTitle from "../shared/SectionTitle";
import {
  defaultPreferences,
  temperatureUnits,
  temperatureSymbols,
} from "../domain/preferences";
import type { Preferences, TemperatureUnit } from "../domain/preferences";
import { Temperature } from "../shared/PreferencesContext";
import Select from "../shared/Select";
import { useEffect, useState } from "react";
const names = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };
export default function PreferencesPage({
  preferences,
  onChange,
  onBackups,
}: {
  preferences: Preferences;
  onChange: (value: Preferences) => void;
  onBackups: () => void;
}) {
  const selected = preferences.temperatureUnits;
  const [systemReducesMotion, setSystemReducesMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReducesMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const motionReduced =
    preferences.reduceMotion === "enabled" ||
    (preferences.reduceMotion === "auto" && systemReducesMotion);
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Preferences</h1>
          <p>Set temperature units, appearance and reading options.</p>
        </div>
      </div>
      <section className="panel prose sheet preference-section">
        <SectionTitle icon="notebook">Workspace backups</SectionTitle>
        <p>
          Export a local copy of your recipes, batches, projects and settings,
          or review a backup before replacing the workspace.
        </p>
        <button className="button secondary" onClick={onBackups}>
          Open backup actions
        </button>
      </section>
      <div className="about-grid">
        <section className="panel prose sheet preference-section">
          <SectionTitle icon="heat">Temperature units</SectionTitle>
          <fieldset className="preference-options">
            <legend>Display one or more units</legend>
            {temperatureUnits.map((unit) => (
              <label className="checkbox" key={unit}>
                <input
                  type="checkbox"
                  checked={selected.includes(unit)}
                  disabled={selected.length === 1 && selected.includes(unit)}
                  onChange={(e) =>
                    onChange({
                      ...preferences,
                      temperatureUnits: e.target.checked
                        ? [...selected, unit]
                        : selected.filter((u) => u !== unit),
                    })
                  }
                />
                {names[unit]} ({temperatureSymbols[unit]})
              </label>
            ))}
          </fieldset>
          <p className="caption">
            Keep at least one selected. Kelvin is written K, without a degree
            sign.
          </p>
          <label className="field">
            <span>Temperature entry unit</span>
            <Select
              label="Temperature entry unit"
              value={selected[0]}
              onValueChange={(value) => {
                const unit = value as TemperatureUnit;
                onChange({
                  ...preferences,
                  temperatureUnits: [
                    unit,
                    ...selected.filter((u) => u !== unit),
                  ],
                });
              }}
            >
              {selected.map((unit) => (
                <option key={unit} value={unit}>
                  {names[unit]} ({temperatureSymbols[unit]})
                </option>
              ))}
            </Select>
          </label>
          <p className="caption">
            This unit appears first and is used in editable temperature fields,
            including experiment levels. All selected units appear in recipe
            summaries and reaction timelines.
          </p>
          <div className="preference-preview">
            <span>Example: the same temperature in each selected unit</span>
            <strong>
              <Temperature kelvin={288.15} />
            </strong>
          </div>
          <p>
            Original entered values and units are preserved alongside Kelvin
            values. Other displayed conversions are rounded to at most two
            decimal places. Calculations, stored recipes and numeric CSV exports
            use Kelvin. Source quotations, research descriptions, equations and
            saved free-text notes keep their original units.
          </p>
        </section>
        <section className="panel prose sheet preference-section">
          <SectionTitle icon="preferences">Appearance</SectionTitle>
          <fieldset className="preference-options theme-options">
            <legend>Color theme</legend>
            <div className="theme-choices">
              {(["light", "dark", "auto"] as const).map((theme) => (
                <label key={theme}>
                  <input
                    type="radio"
                    name="theme"
                    value={theme}
                    checked={preferences.theme === theme}
                    onChange={() => onChange({ ...preferences, theme })}
                  />
                  {theme === "auto"
                    ? "Auto"
                    : theme === "light"
                      ? "Light"
                      : "Dark"}
                </label>
              ))}
            </div>
          </fieldset>
          <p className="caption">
            Auto follows your system theme, including changes while this page is
            open.
          </p>
          <h3>Reading and motion</h3>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={preferences.largerText}
              onChange={(e) =>
                onChange({ ...preferences, largerText: e.target.checked })
              }
            />
            Larger interface text
          </label>
          <p className="caption">
            Enlarge instructions, forms and tables. Browser zoom also works.
          </p>
          <label className="field">
            <span>Reduced motion</span>
            <Select
              label="Reduced motion"
              value={preferences.reduceMotion}
              onValueChange={(value) =>
                onChange({
                  ...preferences,
                  reduceMotion: value as Preferences["reduceMotion"],
                })
              }
            >
              <option value="auto">Auto · follow system</option>
              <option value="enabled">Enabled · reduce motion</option>
              <option value="disabled">Disabled · allow motion</option>
            </Select>
          </label>
          <p className="caption">
            Auto follows your device. Enabled removes transitions and scenario
            playback; Disabled allows both regardless of the device preference.
          </p>
          <p className="caption motion-status" role="status">
            {motionReduced
              ? "Motion reduced."
              : "Motion and scenario playback enabled."}
          </p>
          <h3>Saving preferences</h3>
          <p>
            Settings travel with workspace backups; importing restores them.
            Temperatures retain Kelvin values and original entries.
          </p>
          <button
            className="button secondary"
            onClick={() => onChange(structuredClone(defaultPreferences))}
          >
            Reset display preferences
          </button>
          <p className="caption">
            Reset changes only these settings, not recipes, experiments or
            measurements.
          </p>
        </section>
      </div>
    </>
  );
}
