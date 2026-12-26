import {
  preparedWorkspaceSchema,
  workspaceSchema,
  freshWorkspace,
} from "./schema";
import type { PreparedWorkspace, Workspace } from "./schema";
import { assertBackupSize } from "./limits";
function workspaceKey() {
  const namespace = import.meta.env.VITE_SOAPBOOK_WORKSPACE_NAMESPACE?.trim();
  // Keep the original key for deployments without a custom namespace.
  return namespace
    ? `soapbook.workspace.v1:${namespace}`
    : "soapwork.workspace.v1";
}
export function loadWorkspace(): {
  data: Workspace;
  error: string | null;
  unreadable: string | null;
  storedRaw: string | null;
} {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(workspaceKey());
    return {
      data: raw !== null ? parseBackup(raw) : freshWorkspace(),
      error: null,
      unreadable: null,
      storedRaw: raw,
    };
  } catch {
    return {
      data: freshWorkspace(),
      unreadable: raw,
      storedRaw: raw,
      error:
        "Stored data could not be read. A fresh session is open; export your work before leaving. The original stored data has not been overwritten.",
    };
  }
}
export class StorageConflictError extends Error {
  constructor() {
    super(
      "Another tab changed this workspace. This session was not saved. Export this session, then reload to read the other tab’s data.",
    );
  }
}
export function saveWorkspace(data: Workspace, expectedRaw: string | null) {
  return savePreparedWorkspace(
    preparedWorkspaceSchema.parse(data),
    expectedRaw,
  );
}
export function savePreparedWorkspace(
  { text }: PreparedWorkspace,
  expectedRaw: string | null,
) {
  const key = workspaceKey();
  if (localStorage.getItem(key) !== expectedRaw)
    throw new StorageConflictError();
  if (text !== expectedRaw) localStorage.setItem(key, text);
  return text;
}
export function saveWorkspaceEdit(
  next: Workspace,
  expectedRaw: string | null,
  {
    writeToStorage,
    invalidMessage,
  }: { writeToStorage: boolean; invalidMessage: string },
) {
  const prepared = preparedWorkspaceSchema.safeParse(next);
  if (!prepared.success) throw new Error(invalidMessage);

  let storedRaw = expectedRaw;
  if (writeToStorage) {
    try {
      storedRaw = savePreparedWorkspace(prepared.data, expectedRaw);
    } catch (error) {
      if (error instanceof StorageConflictError) throw error;
      throw new Error(
        "Could not save to browser storage. Check storage permissions or available space, then try again.",
      );
    }
  }
  return { data: prepared.data.data, storedRaw };
}
export function parseBackup(text: string) {
  assertBackupSize(text);
  const data = JSON.parse(text);
  if (data?.version === 1) {
    const upgrade = (r: unknown) => {
      if (
        !r ||
        typeof r !== "object" ||
        !("temperature" in r) ||
        !("ambient" in r) ||
        typeof r.temperature !== "number" ||
        typeof r.ambient !== "number"
      )
        return r;
      const { temperature, ambient, ...rest } = r;
      const original = rest as Record<string, unknown>;
      return {
        ...rest,
        temperatureK: temperature + 273.15,
        ambientK: ambient + 273.15,
        temperatureEntry: original.temperatureEntry ?? {
          value: temperature,
          unit: "C",
        },
        ambientEntry: original.ambientEntry ?? { value: ambient, unit: "C" },
      };
    };
    const upgradeRecords = (records: unknown) =>
      Array.isArray(records)
        ? records.map((record: unknown) =>
            record && typeof record === "object" && "recipe" in record
              ? { ...record, recipe: upgrade(record.recipe) }
              : record,
          )
        : records;
    return workspaceSchema.parse({
      ...data,
      version: 2,
      recipe: upgrade(data.recipe),
      baseline: upgrade(data.baseline),
      recipes: upgradeRecords(data.recipes),
      experiments: upgradeRecords(data.experiments),
    });
  }
  return workspaceSchema.parse(data);
}
export function serializeBackup(data: Workspace) {
  return preparedWorkspaceSchema.parse(data).text;
}
export function download(
  name: string,
  body: string,
  mime = "application/json",
) {
  const url = URL.createObjectURL(new Blob([body], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  a.click();
}
