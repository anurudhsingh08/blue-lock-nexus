// Which characters this database lists under each team.
import { teams, type NexusCharacter, type NexusTeam } from "./nexus-data";

export function teamById(id: string): NexusTeam | undefined {
  return teams.find((t) => t.id === id);
}

export function teamByName(name: string): NexusTeam | undefined {
  return teams.find((t) => t.name === name);
}

/** Characters filed under the team, names A–Z. Not an official squad list. */
export function playersOf(team: NexusTeam, list: NexusCharacter[]): NexusCharacter[] {
  return list.filter((c) => c.team === team.name).sort((a, b) => a.name.localeCompare(b.name));
}
