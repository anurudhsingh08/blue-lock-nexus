import { toggleFavorite } from "@/lib/character-directory";

import { createStoredList } from "./use-stored-list";

// Favourite characters are kept in this browser only (localStorage).
const store = createStoredList("blue-lock-nexus:favorite-characters");

function toggle(id: string) {
  store.set(toggleFavorite(store.getSnapshot(), id));
}

function clear() {
  store.set([]);
}

export function useFavorites() {
  const favorites = store.useList();
  return { favorites, isFavorite: (id: string) => favorites.includes(id), toggle, clear };
}
