import { z } from "zod";
import { defaultRecipe, recipeSchema } from "./schema";

export const learningLesson = z.enum([
  "basics",
  "recipe",
  "numbers",
  "record",
  "compare",
]);
export type LearningLesson = z.infer<typeof learningLesson>;

/** These are bounded teaching controls, not recommended formulation limits. */
export const practiceSchema = z.object({
  oilMass: z.number().finite().min(100).max(1000),
  coconutPercent: z.number().finite().min(0).max(40),
  discount: z.number().finite().min(0).max(10),
  concentration: z.number().finite().min(25).max(40),
});
export type PracticeSettings = z.infer<typeof practiceSchema>;
export const defaultPractice: PracticeSettings = {
  oilMass: 500,
  coconutPercent: 20,
  discount: 5,
  concentration: 33,
};

export function lessonFromFragment(
  fragment: string,
): LearningLesson | undefined {
  try {
    const result = learningLesson.safeParse(
      decodeURIComponent(fragment.replace(/^#/, "")).replace(/^learn-/, ""),
    );
    return result.success ? result.data : undefined;
  } catch {
    return undefined;
  }
}

/** Produces a fresh illustrative recipe; never reads or writes workspace data. */
export function practiceRecipe(settings: PracticeSettings) {
  const p = practiceSchema.parse(settings);
  return recipeSchema.parse({
    ...defaultRecipe,
    name: "Learning example · olive / coconut",
    oils: [
      {
        id: "olive",
        grams: p.oilMass * (1 - p.coconutPercent / 100),
        sap: null,
      },
      { id: "coconut", grams: (p.oilMass * p.coconutPercent) / 100, sap: null },
    ],
    discount: p.discount,
    concentration: p.concentration,
    // A stated teaching assumption, never a claim about purchased reagent.
    purity: 100,
    lyeMode: "calculated",
    citric: 0,
    salt: 0,
    lactate: 0,
    glycerol: 0,
    sorbitol: 0,
    sodiumCitrate: 0,
    sodiumGluconate: 0,
    kaolin: 0,
    oatmeal: 0,
    fragrance: 0,
  });
}
