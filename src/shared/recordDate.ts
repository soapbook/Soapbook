/** Legacy calendar dates have no time zone; ISO timestamps display in local time. */
export function recordDate(value: string, locale?: string) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "Date not recorded";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    if (date.toISOString().slice(0, 10) !== value) return "Date not recorded";
    return date.toLocaleDateString(locale, { timeZone: "UTC" });
  }
  return date.toLocaleDateString(locale);
}
