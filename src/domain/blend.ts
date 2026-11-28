import type { Recipe } from "./schema";

// Keep the untouched ingredients and supplier SAP overrides intact.
// Round subtraction noise, not the user's original ingredient measurements.
export function reallocateOilPair(
  oils: Recipe["oils"],
  index: number,
  requestedLeft: number,
): Recipe["oils"] {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index + 1 >= oils.length ||
    !Number.isFinite(requestedLeft) ||
    oils.some(
      (oil) =>
        !Number.isFinite(oil.grams) || oil.grams < 0 || oil.grams > 100000,
    )
  )
    throw new Error("Invalid oil allocation");
  const total = Number(
    (oils[index].grams + oils[index + 1].grams).toPrecision(15),
  );
  const left = Math.max(
    Math.max(0, total - 100000),
    Math.min(Math.min(100000, total), requestedLeft),
  );
  const right = Number((total - left).toPrecision(15));
  return oils.map((oil, i) =>
    i === index
      ? { ...oil, grams: left }
      : i === index + 1
        ? { ...oil, grams: right }
        : oil,
  );
}
