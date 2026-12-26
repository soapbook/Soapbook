import { describe, it, expect } from "vitest";
import {
  defaultRecipe,
  freshWorkspace,
  preparedWorkspaceSchema,
  workspaceSchema,
  experimentSchema,
} from "../domain/schema";
import { parseBackup } from "../domain/storage";
import {
  calculate,
  exposureAt,
  temperatureAt,
  inventory,
  fitDrying,
} from "../domain/model";
const exp = (id = "a") =>
  experimentSchema.parse({
    id,
    created: "2026-09-27",
    recipe: defaultRecipe,
    notes: "",
    measurements: [],
  });
describe("audit regressions", () => {
  it("rejects duplicate experiment IDs before an edit can affect both records", () => {
    expect(
      workspaceSchema.safeParse({
        ...freshWorkspace(),
        experiments: [exp(), exp()],
      }).success,
    ).toBe(false);
  });
  it("can restore a valid notebook backup above the old 2 MB limit", () => {
    const x = exp();
    x.quality = Array.from({ length: 500 }, (_, i) => ({
      id: `q${i}`,
      day: 28,
      metric: "penetration" as const,
      value: 1,
      sample: "bar",
      method: "data".repeat(500),
    }));
    const y = structuredClone(x);
    y.id = "b";
    const ws = { ...freshWorkspace(), experiments: [x, y] };
    const raw = JSON.stringify(ws, null, 2);
    expect(raw.length).toBeGreaterThan(2_000_000);
    expect(parseBackup(raw)).toEqual(ws);
  });
  it("rejects nonfinite drying observations at the fitting boundary", () => {
    expect(() =>
      fitDrying(
        defaultRecipe,
        [1, 3, 7].map((day) => ({ id: String(day), day, mass: NaN, note: "" })),
      ),
    ).toThrow();
  });
  it("rejects oil demand underflow instead of returning NaN inventories", () => {
    for (const sap of [null, 50, 350]) {
      expect(() =>
        calculate({
          ...defaultRecipe,
          oils: [{ id: "olive", grams: Number.MIN_VALUE, sap }],
        }),
      ).toThrow(/too small/);
    }
  });
  it("integrates rapid cooling accurately enough to preserve displayed conversion", () => {
    const r = {
      ...defaultRecipe,
      temperatureK: 368.15,
      ambientK: 278.15,
      coolingHours: 0.25,
      activation: 100,
      t95: 96,
    };
    const end = 0.5,
      steps = 50000,
      dt = end / steps;
    let reference = 0;
    for (let i = 0; i < steps; i++) {
      const T = temperatureAt(r, (i + 0.5) * dt);
      reference +=
        (Math.log(20) / r.t95) *
        Math.exp(
          ((-r.activation * 1000) / 8.314462618) * (1 / T - 1 / 313.15),
        ) *
        dt;
    }
    const c = calculate(r);
    expect(
      Math.abs(
        inventory(c, end).conversion -
          inventory(c, end, 1, reference).conversion,
      ),
    ).toBeLessThan(0.05);
  });
});

import { vi, afterEach } from "vitest";
import { loadWorkspace, serializeBackup } from "../domain/storage";
import { MAX_BACKUP_BYTES, assertBackupSize } from "../domain/limits";
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});
describe("backup and numerical audit boundaries", () => {
  it("rejects duplicate child IDs and empty IDs without mutating the input", () => {
    const ws = { ...freshWorkspace(), experiments: [exp()] };
    const m = { id: "same", day: 1, mass: 1000, note: "" };
    ws.experiments[0].measurements = [m, { ...m, day: 3 }];
    expect(workspaceSchema.safeParse(ws).success).toBe(false);
    ws.experiments[0].measurements = [];
    const q = {
      id: "same",
      day: 28,
      metric: "foam" as const,
      value: 20,
      sample: "bar",
      method: "fixed",
    };
    ws.experiments[0].quality = [q, { ...q }];
    expect(workspaceSchema.safeParse(ws).success).toBe(false);
    expect(experimentSchema.safeParse({ ...exp(), id: "  " }).success).toBe(
      false,
    );
  });
  it("uses UTF-8 bytes, and rejects growth beyond the shared export/import limit", () => {
    expect(() =>
      assertBackupSize("€".repeat(Math.floor(MAX_BACKUP_BYTES / 2))),
    ).toThrow(/20 MiB/);
    const e = exp();
    e.quality = Array.from({ length: 500 }, (_, i) => ({
      id: `q${i}`,
      day: 1,
      metric: "foam" as const,
      value: 20,
      sample: "bar",
      method: "x".repeat(2000),
    }));
    const ws = {
      ...freshWorkspace(),
      experiments: Array.from({ length: 25 }, (_, i) => ({
        ...e,
        id: `e${i}`,
      })),
    };
    expect(workspaceSchema.safeParse(ws).success).toBe(false);
    expect(() => serializeBackup(ws)).toThrow();
    const valid = { ...freshWorkspace(), experiments: [e] };
    expect(parseBackup(serializeBackup(valid))).toEqual(valid);
  });
  it("retains the exact unreadable original for recovery without overwriting it", () => {
    const setItem = vi.fn();
    vi.stubGlobal("localStorage", {
      getItem: () => "{broken original",
      setItem,
    });
    const loaded = loadWorkspace();
    expect(loaded.unreadable).toBe("{broken original");
    expect(loaded.error).toBeTruthy();
    expect(setItem).not.toHaveBeenCalled();
  });
  it("rejects invalid time and rate inputs instead of producing impossible inventories", () => {
    const c = calculate(defaultRecipe);
    for (const h of [-1, NaN, Infinity])
      expect(() => inventory(c, h)).toThrow();
    expect(() => inventory(c, 1, -1)).toThrow();
    expect(() => inventory(c, 1, 1, NaN)).toThrow();
  });
  it("integrates hot holds exactly and remains monotone through the cooling boundary", () => {
    const r = {
      ...defaultRecipe,
      method: "hot" as const,
      holdHours: 1.37,
      temperatureK: 368.15,
      ambientK: 278.15,
      coolingHours: 0.25,
      activation: 100,
      t95: 96,
    };
    const rate =
      (Math.log(20) / 96) *
      Math.exp((-100000 / 8.314462618) * (1 / 368.15 - 1 / 313.15));
    expect(exposureAt(r, 1)).toBeCloseTo(rate, 8);
    const doses = [1.369, 1.37, 1.371, 1.4, 2, 72].map((t) => exposureAt(r, t));
    expect(doses).toEqual([...doses].sort((a, b) => a - b));
  });
});

import {
  savePreparedWorkspace,
  saveWorkspace,
  saveWorkspaceEdit,
  StorageConflictError,
} from "../domain/storage";
import { createSavedRecipe } from "../domain/recipes";
it("commits the same normalized bytes checked by workspace validation", () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { getItem: () => null, setItem });
  const workspace = freshWorkspace();
  workspace.recipe.name = "  Étude – test bar  ";
  const encode = vi.spyOn(TextEncoder.prototype, "encode");

  const prepared = preparedWorkspaceSchema.parse(workspace);
  const stored = savePreparedWorkspace(prepared, null);

  expect(encode).toHaveBeenCalledExactlyOnceWith(stored);
  expect(setItem).toHaveBeenCalledExactlyOnceWith(
    "soapwork.workspace.v1",
    stored,
  );
  expect(JSON.parse(stored)).toEqual({
    ...workspace,
    recipe: { ...workspace.recipe, name: "Étude – test bar" },
  });
});
it("refuses a stale tab save and leaves the newer stored workspace untouched", () => {
  const data = freshWorkspace(),
    setItem = vi.fn();
  vi.stubGlobal("localStorage", {
    getItem: () => "{another tab saved this}",
    setItem,
  });
  expect(() => saveWorkspace(data, null)).toThrow(StorageConflictError);
  expect(setItem).not.toHaveBeenCalled();
});
it("returns the saved storage revision for the next write", () => {
  vi.stubEnv("VITE_SOAPBOOK_WORKSPACE_NAMESPACE", " ");
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { getItem: () => null, setItem });
  const raw = saveWorkspace(freshWorkspace(), null);
  expect(parseBackup(raw)).toEqual(freshWorkspace());
  expect(setItem).toHaveBeenCalledWith("soapwork.workspace.v1", raw);
});
it("checks the revision but skips a duplicate write of already-saved bytes", () => {
  const prepared = preparedWorkspaceSchema.parse(freshWorkspace());
  const getItem = vi.fn(() => prepared.text);
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { getItem, setItem });
  expect(savePreparedWorkspace(prepared, prepared.text)).toBe(prepared.text);
  expect(getItem).toHaveBeenCalledOnce();
  expect(setItem).not.toHaveBeenCalled();
  getItem.mockReturnValue("newer revision");
  expect(() => savePreparedWorkspace(prepared, prepared.text)).toThrow(
    StorageConflictError,
  );
  expect(setItem).not.toHaveBeenCalled();
});
it("rejects a failed library save and can retry against the same revision", () => {
  const current = freshWorkspace();
  const expectedRaw = serializeBackup(current);
  let raw = expectedRaw;
  const setItem = vi.fn((_key: string, value: string) => {
    raw = value;
  });
  setItem.mockImplementationOnce(() => {
    throw new DOMException("Test quota", "QuotaExceededError");
  });
  vi.stubGlobal("localStorage", { getItem: () => raw, setItem });
  const entry = createSavedRecipe(current.recipe, "Test notes");
  const next = { ...current, recipes: [entry] };
  const commit = () =>
    saveWorkspaceEdit(next, expectedRaw, {
      writeToStorage: true,
      invalidMessage: "Invalid recipe edit",
    });

  expect(commit).toThrow(/space/);
  expect(raw).toBe(expectedRaw);
  expect(commit()).toEqual({ data: next, storedRaw: raw });
  expect(parseBackup(raw).recipes).toEqual([entry]);
  expect(commit).toThrow(StorageConflictError);
  expect(setItem).toHaveBeenCalledTimes(2);
});
it("accepts validated session edits without touching unreadable storage", () => {
  const raw = "{unreadable original";
  const getItem = vi.fn(() => raw);
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { getItem, setItem });
  const current = freshWorkspace();
  const entry = createSavedRecipe(current.recipe);
  const apply = (recipes: typeof current.recipes) =>
    saveWorkspaceEdit({ ...current, recipes }, raw, {
      writeToStorage: false,
      invalidMessage: "Invalid recipe edit",
    });

  expect(apply([entry])).toEqual({
    data: { ...current, recipes: [entry] },
    storedRaw: raw,
  });
  expect(() => apply([entry, entry])).toThrow("Invalid recipe edit");
  expect(getItem).not.toHaveBeenCalled();
  expect(setItem).not.toHaveBeenCalled();
});
it("uses a configured namespace without loading or overwriting the default workspace", () => {
  vi.stubEnv("VITE_SOAPBOOK_WORKSPACE_NAMESPACE", "  test-preview  ");
  const existing = serializeBackup({
    ...freshWorkspace(),
    recipe: { ...defaultRecipe, name: "Existing recipe" },
  });
  const records = new Map([["soapwork.workspace.v1", existing]]);
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => records.get(key) ?? null,
    setItem: (key: string, value: string) => records.set(key, value),
  });
  const original = loadWorkspace();
  expect(original.storedRaw).toBe(null);
  expect(original.data.recipe.name).toBe(defaultRecipe.name);
  const preview = {
    ...original.data,
    recipe: { ...original.data.recipe, name: "Preview recipe" },
  };
  const raw = saveWorkspace(preview, original.storedRaw);
  expect(records.get("soapbook.workspace.v1:test-preview")).toBe(raw);
  expect(loadWorkspace().data).toEqual(preview);
  expect(records.get("soapwork.workspace.v1")).toBe(existing);
  expect(() => saveWorkspace(preview, original.storedRaw)).toThrow(
    StorageConflictError,
  );
});
