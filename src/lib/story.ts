// Which teams and characters this database connects to each story arc.
import { getProfile } from "./character-profiles";
import { teams, type NexusCharacter, type NexusTeam, type StoryArc } from "./nexus-data";

const arcMarkers: Record<string, string[]> = {
  "first-selection": ["(First Selection)"],
  u20: ["(U-20 match)", "Japan U-20", "vs Japan U-20"],
  "neo-egoist-league": ["(Neo Egoist League)"],
};

export function arcTeams(arc: StoryArc): NexusTeam[] {
  return teams.filter((t) => t.arcId === arc.id);
}

/** Characters whose recorded teams or matches place them in the arc, names A–Z. */
export function arcCharacters(arc: StoryArc, list: NexusCharacter[]): NexusCharacter[] {
  const markers = arcMarkers[arc.id] ?? [];
  if (markers.length === 0) return [];
  return list
    .filter((c) => {
      const p = getProfile(c.id);
      const records = [...(p.teamHistory ?? []), ...(p.matches ?? [])];
      return records.some((r) => markers.some((m) => r.includes(m)));
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
