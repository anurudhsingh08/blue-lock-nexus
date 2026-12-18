import { useSyncExternalStore } from "react";

import { toggleFavorite } from "@/lib/character-directory";

// Favourite characters are kept in this browser only (localStorage).
const KEY = "blue-lock-nexus:favorite-characters";
const EMPTY: readonly string[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cached: readonly string[] = EMPTY;

function parse(raw: string): readonly string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): readonly string[] {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cached;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = raw ? parse(raw) : EMPTY;
  }
  return cached;
}

function getServerSnapshot(): readonly string[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function toggle(id: string) {
  const next = toggleFavorite(getSnapshot(), id);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked (private mode): keep the choice for this visit only.
    cached = next;
  }
  listeners.forEach((l) => l());
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { favorites, isFavorite: (id: string) => favorites.includes(id), toggle };
}
