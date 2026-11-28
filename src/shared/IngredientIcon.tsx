import type { IngredientFamily } from "../data/ingredients";

// Original 24-unit family symbols; accompanying labels identify the ingredient.
export const ingredientFamilyDrawings: Record<IngredientFamily, string[]> = {
  alkali: [
    "M8 3h8M9 3v6l-5 10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2L15 9V3",
    "M7 15h10m-6 3h2",
  ],
  salts: ["m8 3 4 4-4 4-4-4Zm8 7 5 5-5 5-5-5ZM5 14l4 4-4 4-4-4Z"],
  polyols: [
    "M7 3C6 6 3 9 3 12a4 4 0 0 0 8 0c0-3-3-6-4-9Z",
    "M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-6-4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm3.5-4.5 1 3m-3 4.5 2.5 1",
  ],
  chelators: [
    "M5 5v8a7 7 0 0 0 14 0V5h-4v8a3 3 0 0 1-6 0V5ZM5 9h4m6 0h4",
    "M12 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
  ],
  antioxidants: [
    "M12 3 3 7v5c0 5 5 8 9 10 4-2 9-5 9-10V7Z",
    "M8 15c-2-5 2-7 8-7 0 6-3 9-8 7Zm0 2 6-6",
  ],
  "fatty-acids": [
    "M4 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM6 8l4 3 4-3 4 3",
    "M18 10h3m-3 4h3M4 17l4 3 4-3 4 3",
  ],
  waxes: ["M8 2 3 5v6l5 3 5-3V5Zm5 3 5-3 5 3v6l-5 3-5-3M8 14v6l5 3 5-3v-6"],
  minerals: ["M3 16 8 7l4 3 4-6 5 12ZM4 20h16", "m8 12 4 4m4-7 2 4"],
  botanicals: [
    "M12 21V4m0 5C8 9 6 7 6 4c4 0 6 2 6 5Zm0 5c4 0 6-2 6-5-4 0-6 2-6 5Zm0 4c-4 0-6-2-6-5 4 0 6 2 6 5Z",
  ],
  surfactants: [
    "M8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3Zm10 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
    "M6 6c0-1 1-1 2-1M11 15l-5 5m7-3-3 4M18 3v5m-2-3h4",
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
