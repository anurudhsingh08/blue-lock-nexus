import { useSyncExternalStore } from "react";

const EMPTY: readonly string[] = [];

function parse(raw: string): readonly string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

/**
 * A list of ids kept in this browser only (localStorage) under `key`.
 * The server and the first client render see an empty list, so pages hydrate cleanly.
 */
export function createStoredList(key: string) {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null = null;
  let cached: readonly string[] = EMPTY;

  function getSnapshot(): readonly string[] {
    let raw: string | null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return cached;
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cached = raw ? parse(raw) : EMPTY;
    }
    return cached;
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  }

  function set(next: readonly string[]) {
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Storage blocked (private mode): keep the choice for this visit only.
      cached = next;
    }
    listeners.forEach((l) => l());
  }

  return {
    getSnapshot,
    set,
    useList: () => useSyncExternalStore(subscribe, getSnapshot, () => EMPTY),
  };
}
