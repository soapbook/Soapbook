import { z } from "zod";

export const temperatureUnits = ["C", "F", "K"] as const;
export type TemperatureUnit = (typeof temperatureUnits)[number];
export const temperatureSymbols = { C: "°C", F: "°F", K: "K" } as const;
export const temperatureEntrySchema = z.object({
  value: z.number().finite(),
  unit: z.enum(temperatureUnits),
});
export type TemperatureEntry = z.infer<typeof temperatureEntrySchema>;
export const defaultPreferences = {
  temperatureUnits: ["C"] as TemperatureUnit[],
  theme: "auto" as "light" | "dark" | "auto",
  largerText: false,
  reduceMotion: "auto" as "auto" | "enabled" | "disabled",
};
export const preferencesSchema = z.object({
  temperatureUnits: z
    .array(z.enum(temperatureUnits))
    .min(1)
    .max(3)
    .refine(
      (units) => new Set(units).size === units.length,
      "Choose distinct temperature units.",
    ),
  theme: z.enum(["light", "dark", "auto"]).default("auto"),
  largerText: z.boolean(),
  reduceMotion: z.preprocess(
    (value) => (value === true ? "enabled" : value === false ? "auto" : value),
    z.enum(["auto", "enabled", "disabled"]).default("auto"),
  ),
});
export type Preferences = z.infer<typeof preferencesSchema>;
// Canonical temperatures in calculations, recipes and numeric plan exports are Kelvin.
export const fromKelvin = (value: number, unit: TemperatureUnit) =>
  unit === "F"
    ? ((value - 273.15) * 9) / 5 + 32
    : unit === "C"
      ? value - 273.15
      : value;
export const toKelvin = (value: number, unit: TemperatureUnit) =>
  unit === "F"
    ? ((value - 32) * 5) / 9 + 273.15
    : unit === "C"
      ? value + 273.15
      : value;
export const temperatureNumber = (value: number) =>
  Number.isFinite(value)
    ? Number(value.toFixed(2)).toLocaleString("en-US", {
        maximumFractionDigits: 2,
      })
    : "—";
export const entryMatches = (kelvin: number, entry?: TemperatureEntry) =>
  !!entry &&
  Number.isFinite(kelvin) &&
  Math.abs(toKelvin(entry.value, entry.unit) - kelvin) <= 1e-10;
export const temperatureInputValue = (
  kelvin: number,
  unit: TemperatureUnit,
  entry?: TemperatureEntry,
) =>
  entry?.unit === unit && entryMatches(kelvin, entry)
    ? entry.value
    : Number(fromKelvin(kelvin, unit).toFixed(2));
export const formatTemperature = (
  kelvin: number,
  units: TemperatureUnit[],
  entry?: TemperatureEntry,
) =>
  units
    .map((unit) => {
      const value =
        entry?.unit === unit && entryMatches(kelvin, entry)
          ? String(entry.value)
          : temperatureNumber(fromKelvin(kelvin, unit));
      return `${value}\u00a0${temperatureSymbols[unit]}`;
    })
    .join(" · ");
