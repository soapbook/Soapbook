import { useEffect, useState } from "react";
import type { z } from "zod";
import { readTabState, writeTabState } from "../app/tabState";

function tabKey(name: string) {
  return `soapbook.tab.v1:${window.location.pathname}:${name}`;
}

export function clearTabStateGroup(group: string) {
  try {
    const storage = window.sessionStorage;
    const prefix = tabKey(`${group}.`);
    for (let index = storage.length - 1; index >= 0; index--) {
      const key = storage.key(index);
      if (key?.startsWith(prefix)) storage.removeItem(key);
    }
  } catch {
    // Session persistence is optional when browser storage is restricted.
  }
}

/** Browsing state belongs to this tab and origin/path, never workspace backups. */
export default function useTabState<T>(
  name: string,
  fallback: T,
  schema: z.ZodType<T>,
  initialOverride?: T,
) {
  const key = tabKey(name);
  const [value, setValue] = useState<T>(() => {
    if (initialOverride !== undefined) return initialOverride;
    try {
      return readTabState(window.sessionStorage, key, fallback, schema);
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      writeTabState(window.sessionStorage, key, value);
    } catch {
      // Restricted browsing still supports in-memory view settings and URL routing.
    }
  }, [key, value]);
  return [value, setValue] as const;
}
