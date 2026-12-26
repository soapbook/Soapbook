import type { IngredientFamily } from "../data/ingredients";

// Original 24-unit family symbols; accompanying labels identify the ingredient.
export const ingredientFamilyDrawings: Record<IngredientFamily, string[]> = {
  alkali: [
    "M8 3h8M9 3v6l-5 10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2L15 9V3",
    "M7 15h10m-6 3h2",
  ],
  salts: ["M9 2l4 4-4 4-4-4Zm8 7 5 5-5 5-5-5ZM6 13l4 4-4 4-4-4Z"],
  polyols: [
    "M9 3C7 8 3 11 3 15a6 6 0 0 0 12 0c0-4-4-7-6-12Z",
    "M7 14q0 3 3 3M18 4a3 3 0 1 0 0 6 3 3 0 1 0 0-6Zm1 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z",
  ],
  chelators: [
    "M4 7v6a8 8 0 0 0 16 0V7h-4v6a4 4 0 0 1-8 0V7ZM4 11h4m8 0h4",
    "M12 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
  ],
  antioxidants: [
    "M12 3 3 7v5c0 5 5 8 9 10 4-2 9-5 9-10V7Z",
    "M8 15c-2-5 2-7 8-7 0 6-3 9-8 7Zm0 2 6-6",
  ],
  "fatty-acids": [
    "M6 4a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM9 8l4 3 4-3 4 3",
    "M6 14a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM9 17l4 3 4-3 4 3",
  ],
  waxes: ["M7 2 2 5v6l5 3 5-3V5Zm5 3 5-3 5 3v6l-5 3-5-3M7 14v5l5 3 5-3v-5"],
  minerals: ["M3 16 8 7l4 4 4-7 6 12ZM4 20h16", "m8 8 7 8"],
  botanicals: [
    "M5 21Q16 15 15 6M14 11Q6 10 6 3q9 0 8 8Zm-4 6q4-8 12-6-3 8-12 6ZM8 19q-7-1-6-8 6 1 6 8Z",
  ],
  surfactants: [
    "M9 3a6 6 0 1 0 0 12A6 6 0 1 0 9 3Zm8 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
    "M6 9q0-3 3-3M19 3v5m-2.5-2.5h5M5 19h4m-2-2v4",
  ],
};

export default function IngredientIcon({
  family,
  size = 22,
}: {
  family: IngredientFamily;
  size?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      data-ingredient-family={family}
    >
      {ingredientFamilyDrawings[family].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
