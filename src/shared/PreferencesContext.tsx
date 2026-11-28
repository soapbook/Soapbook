import { createContext, useContext, useEffect, useState } from "react";
import { defaultPreferences, formatTemperature } from "../domain/preferences";
import type { Preferences, TemperatureEntry } from "../domain/preferences";

export const PreferencesContext =
  createContext<Preferences>(defaultPreferences);
export const usePreferences = () => useContext(PreferencesContext);
export function Temperature({
  kelvin,
  entry,
}: {
  kelvin: number;
  entry?: TemperatureEntry;
}) {
  const { temperatureUnits } = usePreferences();
  return (
    <span className="temperature-readings">
      {formatTemperature(kelvin, temperatureUnits, entry)}
    </span>
  );
}

// Use the same Auto/Enabled/Disabled contract as the application shell.
export function useReducedMotion() {
  const { reduceMotion } = usePreferences();
  const [systemReduced, setSystemReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduceMotion === "auto" ? systemReduced : reduceMotion === "enabled";
}
