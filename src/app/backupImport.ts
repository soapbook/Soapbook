import type { Workspace } from "../domain/schema";
import { assertBackupSize, MAX_BACKUP_BYTES } from "../domain/limits";
import { parseBackup, serializeBackup } from "../domain/storage";
import { ZodError } from "zod";

type ImportActions = {
  current: () => { workspace: Workspace; unreadable: string | null };
  confirm: (incoming: Workspace) => Promise<boolean>;
  backup: (name: string, body: string) => void;
  replace: (incoming: Workspace) => void;
};

// File reads yield to editing and navigation. Take the safety copy only when
// reading finishes, and keep a second request from replacing this import.
export function createBackupImporter() {
  let busy = false;
  return {
    get busy() {
      return busy;
    },
    async run(file: Pick<File, "size" | "text">, actions: ImportActions) {
      if (busy) return false;
      busy = true;
      try {
        if (file.size > MAX_BACKUP_BYTES)
          throw new Error("Backup exceeds 20 MiB.");
        let incoming: Workspace;
        try {
          incoming = parseBackup(await file.text());
        } catch (error) {
          if (error instanceof SyntaxError)
            throw new Error("This file is not valid JSON.");
          if (error instanceof ZodError) {
            const issue = error.issues[0];
            throw new Error(
              `Invalid backup${issue.path.length ? ` at ${issue.path.join(" › ")}` : ""}. ${issue.code === "custom" ? issue.message : "Check that the file is a supported Soapbook workspace."}`,
            );
          }
          throw error;
        }
        if (!(await actions.confirm(incoming))) return false;
        const current = actions.current();
        // Recovery sessions can contain new work as well as the unreadable original.
        let sessionBackup: string;
        try {
          sessionBackup = serializeBackup(current.workspace);
        } catch {
          throw new Error(
            "A safety copy of the current workspace could not be prepared. Correct invalid fields or reduce the workspace size before replacing it.",
          );
        }
        if (current.unreadable !== null) {
          // One download avoids browsers blocking a second automatic safety copy.
          // It remains importable as a workspace; the original text is retained
          // verbatim in an additional recovery field in the downloaded JSON.
          const recoveryBackup = JSON.stringify({
            ...JSON.parse(sessionBackup),
            recovery: { unreadableOriginal: current.unreadable },
          });
          assertBackupSize(recoveryBackup);
          actions.backup(
            "soapbook-before-import-recovery.json",
            recoveryBackup,
          );
        } else actions.backup("soapbook-before-import.json", sessionBackup);
        actions.replace(incoming);
        return true;
      } finally {
        busy = false;
      }
    },
  };
}
