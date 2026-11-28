import type { Factor } from "../domain/experiments";

// Original experiment ideas using the existing planner's controls and evidence.
// These are comparisons to measure, not recommended doses or predicted benefits.
export type IngredientTrial = { factor: Factor; change: string };

export const oilTrial: IngredientTrial = {
  factor: "replacement",
  change:
    "Replace part of one oil with the same mass of another. Keep total oils fixed; recalculate lye and water for each blend.",
};

export const additiveTrials: Record<string, IngredientTrial> = {
  "citric-acid": {
    factor: "citric",
    change:
      "Compare citric-acid amounts with a no-acid control. Enable acid compensation; added lye and water change with the acid amount.",
  },
  "sodium-citrate": {
    factor: "sodiumCitrate",
    change:
      "Compare pre-made trisodium citrate amounts with a no-citrate control. Use one hydrate form and record its contribution to total water.",
  },
  "sodium-gluconate": {
    factor: "sodiumGluconate",
    change:
      "Compare dry sodium gluconate amounts with a no-gluconate control. Keep the same salt grade and washing conditions.",
  },
  "sodium-chloride": {
    factor: "salt",
    change:
      "Compare dry sodium chloride amounts with a no-salt control. Keep the base recipe, added water and addition timing fixed.",
  },
  sorbitol: {
    factor: "sorbitol",
    change:
      "Compare sorbitol material amounts with a no-sorbitol control. Keep its sorbitol fraction fixed and record the carrier-water change.",
  },
};
