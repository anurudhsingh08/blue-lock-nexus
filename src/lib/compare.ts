// Side-by-side comparison of two characters, built from what the database records.
import { getProfile } from "./character-profiles";
import type { NexusCharacter } from "./nexus-data";
import { ordinal } from "./rankings";

export type CompareSource = "canon" | "summary" | "fan";

export type CompareRow = {
  label: string;
  a: string | undefined;
  b: string | undefined;
  source: CompareSource;
  /** Which side has the higher number, for rows where that means something. */
  lead?: "a" | "b";
};

function facts(c: NexusCharacter) {
  const p = getProfile(c.id);
  return {
    team: c.team,
    position: c.position,
    weapon: c.trait === "Weapon unknown" ? undefined : c.trait,
    abilities: p.abilities?.join(", "),
    height: p.heightCm ? `${p.heightCm} cm` : undefined,
    birthday: p.birthday,
    nationality: p.nationality,
    voiceActor: p.voiceActor,
    entryRank: p.entryRank ? `${ordinal(p.entryRank)} of 300` : undefined,
    rating: c.demoRating === null ? undefined : String(c.demoRating),
  };
}

export function compareRows(a: NexusCharacter, b: NexusCharacter): CompareRow[] {
  const fa = facts(a);
  const fb = facts(b);
  const rows: CompareRow[] = [
    { label: "Team", a: fa.team, b: fb.team, source: "summary" },
    { label: "Position", a: fa.position, b: fb.position, source: "summary" },
    { label: "Main weapon", a: fa.weapon, b: fb.weapon, source: "canon" },
    { label: "Abilities", a: fa.abilities, b: fb.abilities, source: "canon" },
    { label: "Height", a: fa.height, b: fb.height, source: "canon" },
    { label: "Birthday", a: fa.birthday, b: fb.birthday, source: "canon" },
    { label: "Nationality", a: fa.nationality, b: fb.nationality, source: "canon" },
    { label: "Voice actor (Japanese)", a: fa.voiceActor, b: fb.voiceActor, source: "canon" },
    { label: "Rank on entering Blue Lock", a: fa.entryRank, b: fb.entryRank, source: "canon" },
  ];
  const rating: CompareRow = { label: "Nexus rating", a: fa.rating, b: fb.rating, source: "fan" };
  if (a.demoRating !== null && b.demoRating !== null && a.demoRating !== b.demoRating) {
    rating.lead = a.demoRating > b.demoRating ? "a" : "b";
  }
  return [...rows, rating];
}
