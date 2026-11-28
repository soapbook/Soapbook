// Presentation colors stay separate from ingredient references and inventories.
export const oilColor = (id: string) => `var(--oil-${id}, var(--line-strong))`;

const components: Record<string, string> = {
  "Soap salts": "soap",
  Water: "water",
  Glycerol: "glycerol",
  "Added sorbitol": "sorbitol",
  "Residual oil equivalents": "oil",
  "Modeled unreacted NaOH": "alkali",
  "Sodium citrate": "citrate",
  "Retained additives": "additives",
  "Reagent impurities": "impurities",
};

export const componentColor = (name: string) =>
  components[name]
    ? `var(--component-${components[name]})`
    : "var(--line-strong)";

export const profileColors = Array.from(
  { length: 9 },
  (_, i) => `var(--profile-${i})`,
);
