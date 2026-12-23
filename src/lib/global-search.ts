// One search across characters, teams, story arcs and pages.
import { matchesText } from "./character-directory";
import {
  characters,
  storyArcs,
  teams,
  type NexusCharacter,
  type NexusTeam,
  type StoryArc,
} from "./nexus-data";

/** `to` is the page's path; pages not built yet are listed so search is ready for them. */
export type SitePage = { to: string; title: string; keywords: string };

export const sitePages: SitePage[] = [
  { to: "/", title: "Home", keywords: "homepage start" },
  { to: "/characters", title: "Character database", keywords: "characters players egoists a-z" },
  { to: "/teams", title: "Teams", keywords: "clubs squads sides" },
  { to: "/rankings", title: "Rankings", keywords: "leaderboard rating rank top" },
  { to: "/flashcards", title: "Flashcards", keywords: "decks cards study learn" },
  { to: "/story", title: "Story explorer", keywords: "arcs timeline plot" },
  { to: "/pwc", title: "PWC information", keywords: "project world champion game mobile" },
  { to: "/quiz", title: "Quiz", keywords: "test knowledge which striker are you" },
  { to: "/compare", title: "Compare characters", keywords: "versus vs side by side" },
  { to: "/favorites", title: "Your favourites", keywords: "favorites saved hearts" },
];

export type SiteSearchResults = {
  characters: NexusCharacter[];
  teams: NexusTeam[];
  arcs: StoryArc[];
  pages: SitePage[];
};

function hasEvery(haystack: string, query: string): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const text = haystack.toLowerCase();
  return terms.every((t) => text.includes(t));
}

/** With nothing typed, every page is offered. Otherwise each group holds its matches. */
export function searchSite(query: string, limit = 6): SiteSearchResults {
  if (!query.trim()) return { characters: [], teams: [], arcs: [], pages: sitePages };
  return {
    characters: characters
      .filter((c) => matchesText(c, query))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, limit),
    teams: teams.filter((t) => hasEvery(`${t.name} ${t.stage}`, query)).slice(0, limit),
    arcs: storyArcs.filter((a) => hasEvery(`${a.name} arc story`, query)).slice(0, limit),
    pages: sitePages.filter((p) => hasEvery(`${p.title} ${p.keywords}`, query)).slice(0, limit),
  };
}

export function countResults(r: SiteSearchResults): number {
  return r.characters.length + r.teams.length + r.arcs.length + r.pages.length;
}
