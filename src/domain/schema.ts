import { z } from "zod";
import { costSettingsSchema, defaultCostSettings } from "./costs";
import {
  preferencesSchema,
  defaultPreferences,
  temperatureEntrySchema,
  entryMatches,
} from "./preferences";
import { oils } from "../data/oils";
import { byteLength, MAX_BACKUP_BYTES } from "./limits";
const recordId = z.string().trim().min(1).max(100);
const uniqueIds = <T extends { id: string }>(rows: T[]) =>
  new Set(rows.map((x) => x.id)).size === rows.length;
const num = (min: number, max: number) => z.number().finite().min(min).max(max);
export const recipeSchema = z
  .object({
    name: z.string().trim().min(1).max(100),
    oils: z
      .array(
        z.object({
          id: z
            .string()
            .refine((id) => oils.some((o) => o.id === id), "Unknown oil"),
          grams: num(0, 100000),
          sap: num(50, 350).nullable(),
        }),
      )
      .min(1)
      .max(20)
      .refine(
        (rows) => rows.reduce((s, r) => s + r.grams, 0) > 0,
        "Add at least one oil mass above zero.",
      ),
    method: z.enum(["cold", "hot"]),
    discount: num(-10, 30),
    purity: num(50, 100),
    concentration: num(15, 50),
    lyeMode: z.enum(["calculated", "manual"]),
    manualLye: num(0, 50000),
    temperatureK: num(288.15, 368.15),
    ambientK: num(278.15, 313.15),
    temperatureEntry: temperatureEntrySchema.optional(),
    ambientEntry: temperatureEntrySchema.optional(),
    holdHours: num(0, 12),
    coolingHours: num(0.25, 48),
    t95: num(0.25, 96),
    activation: num(0, 100),
    halfLife: num(0.5, 100),
    waterFloor: num(0, 50),
    unmoldHours: num(0, 168),
    citric: num(0, 5000),
    acidForm: z.enum(["anhydrous", "monohydrate"]),
    compensate: z.boolean(),
    salt: num(0, 10000),
    lactate: num(0, 10000),
    glycerol: num(0, 10000).default(0),
    glycerolConcentration: num(0, 100).default(99.5),
    sorbitol: num(0, 10000).default(0),
    sorbitolConcentration: num(0, 100).default(100),
    sodiumCitrate: num(0, 5000).default(0),
    sodiumGluconate: num(0, 5000).default(0),
    kaolin: num(0, 5000).default(0),
    oatmeal: num(0, 5000).default(0),
    citrateForm: z.enum(["anhydrous", "dihydrate"]).default("dihydrate"),
    // Kept as a storage key for existing recipes; the UI treats it only as
    // identified, nonvolatile, nonreactive retained additive mass.
    fragrance: num(0, 5000),
  })
  .refine(
    (r) =>
      (!r.temperatureEntry ||
        entryMatches(r.temperatureK, r.temperatureEntry)) &&
      (!r.ambientEntry || entryMatches(r.ambientK, r.ambientEntry)),
    "Stored temperature must match the original entered value and unit.",
  );
export type Recipe = z.infer<typeof recipeSchema>;
export const defaultRecipe: Recipe = {
  name: "Fragrance-free reference bar",
  oils: [
    { id: "olive", grams: 400, sap: null },
    { id: "lard", grams: 300, sap: null },
    { id: "coconut", grams: 200, sap: null },
    { id: "tallow", grams: 100, sap: null },
  ],
  method: "cold",
  discount: 5,
  purity: 98,
  concentration: 33,
  lyeMode: "calculated",
  manualLye: 145,
  temperatureK: 313.15,
  ambientK: 295.15,
  holdHours: 2,
  coolingHours: 6,
  t95: 12,
  activation: 40,
  halfLife: 14,
  waterFloor: 10,
  unmoldHours: 24,
  citric: 0,
  acidForm: "anhydrous",
  compensate: true,
  salt: 0,
  lactate: 0,
  glycerol: 0,
  glycerolConcentration: 99.5,
  sorbitol: 0,
  sorbitolConcentration: 100,
  sodiumCitrate: 0,
  sodiumGluconate: 0,
  kaolin: 0,
  oatmeal: 0,
  citrateForm: "dihydrate",
  fragrance: 0,
};
export const measurementSchema = z.object({
  id: recordId,
  day: num(0, 180),
  mass: num(0.001, 200000),
  note: z.string().max(1000),
});
export type Measurement = z.infer<typeof measurementSchema>;
export const qualityMetrics = {
  penetration: { label: "Indentation depth", unit: "mm", max: 100 },
  force: { label: "Force at fixed penetration", unit: "N", max: 10000 },
  dryingLoss: {
    label: "Loss on drying",
    unit: "% initial sample mass",
    max: 100,
  },
  foam: { label: "Foam volume", unit: "mL", max: 10000 },
  loss: { label: "Mass loss per wash test", unit: "%", max: 100 },
  ph: { label: "pH of prepared solution", unit: "pH", max: 14 },
  freeAlkali: {
    label: "Free caustic alkali as NaOH",
    unit: "% mass",
    max: 100,
  },
  freeAlkaliNa2O: {
    label: "Free caustic alkali as Na₂O equivalent",
    unit: "% mass as Na₂O",
    max: 100,
  },
} as const;
export const qualitySchema = z
  .object({
    id: recordId,
    day: num(0, 180),
    metric: z.enum([
      "penetration",
      "force",
      "dryingLoss",
      "foam",
      "loss",
      "ph",
      "freeAlkali",
      "freeAlkaliNa2O",
    ]),
    value: num(0, 10000),
    sample: z.string().trim().min(1).max(100),
    method: z.string().trim().min(1).max(2000),
  })
  .refine(
    (x) => x.value <= qualityMetrics[x.metric].max,
    "Value exceeds the range for this measurement.",
  );
export type QualityObservation = z.infer<typeof qualitySchema>;
export const productionDateSchema = z.iso
  .date()
  .refine(
    (date) => !date.startsWith("0000"),
    "Use a year from 0001 through 9999.",
  );
export const experimentSchema = z.object({
  id: recordId,
  projectId: recordId.nullable().default(null),
  created: z.string().max(100),
  madeOn: productionDateSchema.optional(),
  modelVersion: z.string().min(1).max(50).optional(),
  recipe: recipeSchema,
  notes: z.string().max(10000),
  measurements: z
    .array(measurementSchema)
    .max(500)
    .refine(uniqueIds, "Duplicate drying observation IDs."),
  quality: z
    .array(qualitySchema)
    .max(500)
    .refine(uniqueIds, "Duplicate quality observation IDs.")
    .default([]),
  design: z
    .object({
      studyId: recordId,
      order: num(1, 100).int(),
      block: num(1, 6).int(),
      factor: z.string().max(100),
      level: z.number().finite(),
      unit: z.string().max(100),
      seed: num(0, 4294967295).int(),
    })
    .optional(),
});
export type Experiment = z.infer<typeof experimentSchema>;
export const savedRecipeSchema = z.object({
  id: recordId,
  projectId: recordId.nullable().default(null),
  category: z.string().trim().max(80).default(""),
  created: z.string().datetime(),
  updated: z.string().datetime(),
  recipe: recipeSchema,
  notes: z.string().max(10000),
  favorite: z.boolean(),
  archived: z.boolean(),
  modelVersion: z.string().max(100),
});
export type SavedRecipe = z.infer<typeof savedRecipeSchema>;
export const projectSchema = z.object({
  id: recordId,
  name: z.string().trim().min(1).max(100),
  notes: z.string().max(10000),
  created: z.string().datetime(),
  updated: z.string().datetime(),
});
export type Project = z.infer<typeof projectSchema>;
export const preparedWorkspaceSchema = z
  .object({
    version: z.literal(2),
    costs: costSettingsSchema.default(defaultCostSettings),
    preferences: preferencesSchema.default(() =>
      structuredClone(defaultPreferences),
    ),
    recipe: recipeSchema,
    baseline: recipeSchema.nullable(),
    projects: z
      .array(projectSchema)
      .max(100)
      .refine(uniqueIds, "Duplicate project IDs.")
      .default([]),
    recipes: z
      .array(savedRecipeSchema)
      .max(200)
      .refine(uniqueIds, "Duplicate saved recipe IDs.")
      .default([]),
    experiments: z
      .array(experimentSchema)
      .max(100)
      .refine(uniqueIds, "Duplicate experiment IDs."),
  })
  .refine(
    (data) =>
      [...data.recipes, ...data.experiments].every(
        (record) =>
          record.projectId === null ||
          data.projects.some((project) => project.id === record.projectId),
      ),
    "A recipe or experiment refers to a missing project.",
  )
  .transform((data) => ({ data, text: JSON.stringify(data) }))
  .refine(
    ({ text }) => byteLength(text) <= MAX_BACKUP_BYTES,
    "Workspace exceeds the 20 MiB backup limit.",
  )
  .brand<"PreparedWorkspace">();
export type PreparedWorkspace = z.infer<typeof preparedWorkspaceSchema>;
export const workspaceSchema = preparedWorkspaceSchema.transform(
  ({ data }) => data,
);
export type Workspace = z.infer<typeof workspaceSchema>;
export const freshWorkspace = (): Workspace => ({
  version: 2,
  costs: defaultCostSettings(),
  preferences: structuredClone(defaultPreferences),
  recipe: structuredClone(defaultRecipe),
  baseline: null,
  projects: [],
  recipes: [],
  experiments: [],
});
