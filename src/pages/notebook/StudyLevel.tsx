import type { Experiment } from "../../domain/schema";
import { Temperature } from "../../shared/PreferencesContext";

export default function StudyLevel({ run }: { run: Experiment }) {
  const { level, unit } = run.design!;
  if (unit === "K" || unit === "°C") {
    return (
      <Temperature
        kelvin={unit === "°C" ? level + 273.15 : level}
        entry={run.recipe.temperatureEntry}
      />
    );
  }
  return (
    <>
      {level} {unit}
    </>
  );
}
