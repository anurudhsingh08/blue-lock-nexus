// Rules for the rankings page: the fan-made Nexus rating table and the ranks shown in the story.
import { getProfile } from "./character-profiles";
import { rankByDemoRating, type NexusCharacter, type RankedCharacter } from "./nexus-data";

export type RankedRow = { rank: number; character: RankedCharacter };

/** Every rated character with its place in the full fan-made table. */
export function rankedRows(list: NexusCharacter[]): RankedRow[] {
  return rankByDemoRating(list).map((character, i) => ({ rank: i + 1, character }));
}

/** Narrows the table by team and position; each row keeps its place in the full table. */
export function filterRankedRows(
  rows: RankedRow[],
  filters: { team: string; position: string },
): RankedRow[] {
  return rows.filter(
    ({ character: c }) =>
      (!filters.team || c.team === filters.team) &&
      (!filters.position || c.position === filters.position),
  );
}

export type EntryRankRow = { rank: number; character: NexusCharacter };

/** Ranks out of 300 on entering Blue Lock, best rank first. Only characters with a recorded rank. */
export function entryRankRows(list: NexusCharacter[]): EntryRankRow[] {
  return list
    .flatMap((character) => {
      const rank = getProfile(character.id).entryRank;
      return rank === undefined ? [] : [{ rank, character }];
    })
    .sort((a, b) => a.rank - b.rank || a.character.name.localeCompare(b.character.name));
}

export function ordinal(n: number): string {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  const suffix = ["th", "st", "nd", "rd"][n % 10] ?? "th";
  return `${n}${suffix}`;
}
