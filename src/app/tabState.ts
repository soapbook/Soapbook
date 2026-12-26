import { z } from "zod";

export const tabText = z.string().max(2000);
export const tabId = z.string().max(200);
export const recipeVisibility = z.enum([
  "active",
  "favorites",
  "archived",
  "all",
]);
export const timelineMode = z.enum(["making", "curing"]);
export const timelineHours = z
  .number()
  .finite()
  .min(0)
  .max(56 * 24);
export const editorTab = z.enum(["Oils & alkali", "Process", "Additives"]);
export type EditorTab = z.infer<typeof editorTab>;

export const dryingDraft = z.object({
  day: z.number().nullable(),
  mass: z.number().nullable(),
  note: z.string().max(1000),
  editing: tabId.nullable(),
  original: z
    .object({
      day: z.number(),
      mass: z.number(),
      note: z.string().max(1000),
    })
    .optional(),
});

export const studyReadingDraft = z
  .object({
    day: z.number().nullable(),
    massDay: z.number().min(0).max(180).nullable().optional(),
    masses: z.array(z.tuple([tabId, z.string().max(64)])).max(100),
  })
  .transform(({ day, massDay, masses }) => ({
    day,
    // Earlier tab drafts kept just one day. Keep their entries at that age.
    massDay:
      massDay === undefined && day !== null && day >= 0 && day <= 180
        ? day
        : (massDay ?? null),
    masses,
  }));

export const dryingFit = z
  .object({
    readings: z.string().max(30000),
    result: z.object({
      halfLife: z.number().min(0.5).max(100),
      rmse: z.number().nonnegative(),
      n: z.number().int().min(3).max(500),
      boundary: z.boolean(),
    }),
  })
  .nullable();

type TabStorage = Pick<Storage, "getItem" | "setItem">;

export function readTabState<T>(
  storage: TabStorage,
  key: string,
  fallback: T,
  schema: z.ZodType<T>,
): T {
  try {
    const raw = storage.getItem(key);
    if (raw === null) return fallback;
    const parsed = schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : fallback;
  } catch {
    return fallback;
  }
}

export function writeTabState(
  storage: TabStorage,
  key: string,
  value: unknown,
) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // View settings are optional. Workspace record errors have their own alerts.
    return false;
  }
}
