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
