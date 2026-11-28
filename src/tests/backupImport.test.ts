import { describe, expect, it, vi } from "vitest";
import { createBackupImporter } from "../app/backupImport";
import { experimentSchema, freshWorkspace } from "../domain/schema";
import { parseBackup, serializeBackup } from "../domain/storage";
import { MAX_BACKUP_BYTES } from "../domain/limits";

function deferredFile() {
  let resolve!: (text: string) => void;
  let reject!: (error: Error) => void;
  const text = vi.fn(
    () =>
      new Promise<string>((yes, no) => {
        resolve = yes;
        reject = no;
      }),
  );
  return {
    file: { size: 1, text },
    resolve: (text: string) => resolve(text),
    reject: (error: Error) => reject(error),
  };
}

function fixture() {
  const current = {
    workspace: freshWorkspace(),
    unreadable: null as string | null,
  };
  return {
    current,
    actions: {
      current: () => current,
      confirm: vi.fn(async () => true),
      backup: vi.fn(),
      replace: vi.fn(),
    },
  };
}

describe("backup import lifecycle", () => {
  it("leaves records and downloads untouched when a validated backup is cancelled", async () => {
    const importer = createBackupImporter();
    const { actions } = fixture();
    const incoming = freshWorkspace();
    incoming.recipe.name = "Incoming";
    actions.confirm.mockResolvedValue(false);
    expect(
      await importer.run(
        { size: 1, text: async () => serializeBackup(incoming) },
        actions,
      ),
    ).toBe(false);
    expect(actions.confirm).toHaveBeenCalledExactlyOnceWith(incoming);
    expect(actions.backup).not.toHaveBeenCalled();
    expect(actions.replace).not.toHaveBeenCalled();
    expect(importer.busy).toBe(false);
  });

  it("reports malformed JSON before asking to replace the workspace", async () => {
    const { actions } = fixture();
    await expect(
      createBackupImporter().run({ size: 1, text: async () => "{" }, actions),
    ).rejects.toThrow("not valid JSON");
    expect(actions.confirm).not.toHaveBeenCalled();
  });

  it.each(["recipes", "experiments"])(
    "reports a malformed version-1 %s record without requesting replacement",
    async (collection) => {
      const { actions } = fixture();
      const { temperatureK, ambientK, ...recipe } = freshWorkspace().recipe;
      const file = JSON.stringify({
        ...freshWorkspace(),
        version: 1,
        recipe: {
          ...recipe,
          temperature: temperatureK - 273.15,
          ambient: ambientK - 273.15,
        },
        [collection]: [null],
      });
      await expect(
        createBackupImporter().run(
          { size: file.length, text: async () => file },
          actions,
        ),
      ).rejects.toThrow(`Invalid backup at ${collection} › 0`);
      expect(actions.confirm).not.toHaveBeenCalled();
      expect(actions.backup).not.toHaveBeenCalled();
      expect(actions.replace).not.toHaveBeenCalled();
    },
  );
  it("backs up observations added during a file read before replacing the workspace", async () => {
    const importer = createBackupImporter();
    const { current, actions } = fixture();
    const read = deferredFile();
    const pending = importer.run(read.file, actions);
    current.workspace.experiments.push(
      experimentSchema.parse({
        id: "batch",
        created: "2026-10-20",
        recipe: current.workspace.recipe,
        notes: "Added while reading",
        measurements: [
          { id: "reading", day: 3, mass: 1000, note: "Retain this" },
        ],
      }),
    );
    const incoming = freshWorkspace();
    incoming.recipe.name = "Incoming";
    actions.replace.mockImplementation(() => {
      expect(parseBackup(actions.backup.mock.calls[0][1])).toEqual(
        current.workspace,
      );
    });
    read.resolve(serializeBackup(incoming));
    expect(await pending).toBe(true);
    expect(actions.backup.mock.calls[0][0]).toBe("soapbook-before-import.json");
    expect(actions.replace).toHaveBeenCalledExactlyOnceWith(incoming);
    expect(importer.busy).toBe(false);
  });

  it("refuses replacement when current fields become invalid during the read", async () => {
    const importer = createBackupImporter();
    const { current, actions } = fixture();
    const read = deferredFile();
    const pending = importer.run(read.file, actions);
    current.workspace.recipe.purity = NaN;
    read.resolve(serializeBackup(freshWorkspace()));
    await expect(pending).rejects.toThrow();
    expect(actions.backup).not.toHaveBeenCalled();
    expect(actions.replace).not.toHaveBeenCalled();
    expect(importer.busy).toBe(false);
  });

  it("ignores overlapping requests and allows the next import after completion", async () => {
    const importer = createBackupImporter();
    const { actions } = fixture();
    const first = deferredFile();
    const second = deferredFile();
    const pending = importer.run(first.file, actions);
    expect(importer.busy).toBe(true);
    expect(await importer.run(second.file, actions)).toBe(false);
    expect(second.file.text).not.toHaveBeenCalled();
    first.resolve(serializeBackup(freshWorkspace()));
    await pending;
    const next = importer.run(second.file, actions);
    second.resolve(serializeBackup(freshWorkspace()));
    expect(await next).toBe(true);
    expect(actions.replace).toHaveBeenCalledTimes(2);
  });

  it("releases the import lock after file failures and rejects oversized files before reading", async () => {
    const importer = createBackupImporter();
    const { actions } = fixture();
    const read = deferredFile();
    const pending = importer.run(read.file, actions);
    read.reject(new Error("Read failed"));
    await expect(pending).rejects.toThrow("Read failed");
    expect(importer.busy).toBe(false);
    await expect(
      importer.run({ ...read.file, size: MAX_BACKUP_BYTES + 1 }, actions),
    ).rejects.toThrow("20 MiB");
    expect(read.file.text).toHaveBeenCalledTimes(1);
    expect(actions.replace).not.toHaveBeenCalled();
  });

  it("backs up the unreadable original and new recovery records in one importable download", async () => {
    const importer = createBackupImporter();
    const { current, actions } = fixture();
    current.unreadable = "{original corrupt bytes\n";
    current.workspace.experiments.push(
      experimentSchema.parse({
        id: "recovery-batch",
        created: "2026-10-24",
        recipe: current.workspace.recipe,
        notes: "Created during recovery",
        measurements: [{ id: "new-reading", day: 3, mass: 1000, note: "Keep" }],
      }),
    );
    const file = {
      size: 1,
      text: async () => serializeBackup(freshWorkspace()),
    };
    actions.replace.mockImplementation(() => {
      expect(actions.backup).toHaveBeenCalledOnce();
      const [name, body] = actions.backup.mock.calls[0];
      expect(name).toBe("soapbook-before-import-recovery.json");
      expect(JSON.parse(body).recovery.unreadableOriginal).toBe(
        current.unreadable,
      );
      expect(parseBackup(body)).toEqual(current.workspace);
    });
    await importer.run(file, actions);
    expect(actions.replace).toHaveBeenCalledOnce();
  });

  it("keeps recovery records if validation, combined size or safety download preparation fails", async () => {
    for (const failure of ["validation", "size", "download"]) {
      const importer = createBackupImporter();
      const { current, actions } = fixture();
      current.unreadable = "{corrupt";
      const file = {
        size: 1,
        text: async () => serializeBackup(freshWorkspace()),
      };
      if (failure === "validation") current.workspace.recipe.purity = NaN;
      else if (failure === "size")
        current.unreadable = "x".repeat(MAX_BACKUP_BYTES);
      else
        actions.backup.mockImplementation(() => {
          throw new Error("Download unavailable");
        });
      await expect(importer.run(file, actions)).rejects.toThrow();
      expect(actions.replace).not.toHaveBeenCalled();
      expect(importer.busy).toBe(false);
      if (failure !== "download") expect(actions.backup).not.toHaveBeenCalled();
    }
  });
});
