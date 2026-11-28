// One byte-based limit for stored workspaces and exported/imported JSON.
export const MAX_BACKUP_BYTES = 20 * 1024 * 1024;
export const byteLength = (text: string) =>
  new TextEncoder().encode(text).byteLength;
export function assertBackupSize(text: string) {
  if (byteLength(text) > MAX_BACKUP_BYTES)
    throw new Error(
      "Workspace exceeds 20 MiB. Export and archive experiments before adding more records.",
    );
}
