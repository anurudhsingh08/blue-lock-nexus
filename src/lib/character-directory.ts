// Search, filter and sort rules for the character database page.
import { getProfile } from "./character-profiles";
import type { NexusCharacter } from "./nexus-data";

export type DirectoryFilters = {
  q: string;
  team: string;
  position: string;
  category: string;
  favoritesOnly: boolean;
  /** First letter of the name, or empty for every letter. */
  letter?: string;
};

export const sortOptions = [
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "featured", label: "Featured first" },
  { value: "height", label: "Height, tallest first" },
  { value: "rating", label: "Nexus rating (fan-made)" },
] as const;

export type SortKey = (typeof sortOptions)[number]["value"];

export function isSortKey(value: string): value is SortKey {
  return sortOptions.some((o) => o.value === value);
}

/** Every word typed must appear in the name, Japanese name, nickname, team, position or weapon. */
export function matchesText(c: NexusCharacter, query: string): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const p = getProfile(c.id);
  const haystack =
    `${c.name} ${p.japaneseName ?? ""} ${p.nickname ?? ""} ${c.team} ${c.position} ${c.trait}`.toLowerCase();
  return terms.every((t) => haystack.includes(t));
}

export function filterCharacters(
  list: NexusCharacter[],
  filters: DirectoryFilters,
  favorites: readonly string[],
): NexusCharacter[] {
  return list.filter(
    (c) =>
      matchesText(c, filters.q) &&
      (!filters.team || c.team === filters.team) &&
      (!filters.position || c.position === filters.position) &&
      (!filters.category || getProfile(c.id).category === filters.category) &&
      (!filters.favoritesOnly || favorites.includes(c.id)) &&
      (!filters.letter || firstLetter(c) === filters.letter),
  );
}

/** Characters without the value being sorted on (no height, no rating) go last. */
export function sortCharacters(list: NexusCharacter[], sort: SortKey): NexusCharacter[] {
  const byName = (a: NexusCharacter, b: NexusCharacter) => a.name.localeCompare(b.name);
  const desc = (a: number | null | undefined, b: number | null | undefined) =>
    (b ?? -Infinity) - (a ?? -Infinity);
  switch (sort) {
    case "name-asc":
      return [...list].sort(byName);
    case "name-desc":
      return [...list].sort((a, b) => byName(b, a));
    case "height":
      return [...list].sort(
        (a, b) => desc(getProfile(a.id).heightCm, getProfile(b.id).heightCm) || byName(a, b),
      );
    case "rating":
      return [...list].sort((a, b) => desc(a.demoRating, b.demoRating) || byName(a, b));
    case "featured":
      return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || byName(a, b));
  }
}

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

/** Adds the character to the favourites, or removes it when it is already there. */
export function toggleFavorite(favorites: readonly string[], id: string): string[] {
  return favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id];
}

/** Other characters listed under the same team in this database. */
export function teammatesOf(c: NexusCharacter, list: NexusCharacter[]): NexusCharacter[] {
  return list.filter((o) => o.id !== c.id && o.team === c.team);
}

export type RelatedCharacter = { character: NexusCharacter; reason: string };

/** Related characters: important relationships first, then rivals, then teammates. Each appears once. */
export function relatedCharacters(
  c: NexusCharacter,
  list: NexusCharacter[],
  limit = 6,
): RelatedCharacter[] {
  const p = getProfile(c.id);
  const candidates: { id: string; reason: string }[] = [
    ...(p.relationships ?? []).map((r) => ({ id: r.id, reason: r.note })),
    ...(p.rivals ?? []).map((id) => ({ id, reason: "Rival" })),
    ...teammatesOf(c, list).map((t) => ({ id: t.id, reason: `Also listed under ${c.team}` })),
  ];
  const seen = new Set<string>([c.id]);
  const related: RelatedCharacter[] = [];
  for (const { id, reason } of candidates) {
    const character = list.find((o) => o.id === id);
    if (!character || seen.has(id)) continue;
    seen.add(id);
    related.push({ character, reason });
  }
  return related.slice(0, limit);
}

export function firstLetter(c: NexusCharacter): string {
  return c.name.charAt(0).toUpperCase();
}

/** Letters that start at least one name, A–Z, with how many names each starts. */
export function letterCounts(list: NexusCharacter[]): { letter: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const c of list) counts.set(firstLetter(c), (counts.get(firstLetter(c)) ?? 0) + 1);
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([letter, count]) => ({ letter, count }));
}

/** Picks a character at random, never the one being looked at. `rand` returns a number from 0 up to 1. */
export function randomCharacter(
  list: NexusCharacter[],
  rand: () => number,
  excludeId?: string,
): NexusCharacter | undefined {
  const pool = list.filter((c) => c.id !== excludeId);
  return pool[Math.min(pool.length - 1, Math.floor(rand() * pool.length))];
}
