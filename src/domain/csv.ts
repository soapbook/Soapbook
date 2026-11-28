export const csvCell = (value: string | number) => {
  const text = String(value);
  // Keep user-authored text literal when a spreadsheet opens the CSV.
  return `"${(/^[=+\-@\t\r]/.test(text) ? "'" + text : text).replaceAll('"', '""')}"`;
};
