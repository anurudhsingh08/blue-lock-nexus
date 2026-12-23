import { describe, expect, it } from "vitest";

import { letterCounts, filterCharacters, randomCharacter } from "@/lib/character-directory";
import { compareRows } from "@/lib/compare";
import { buildDecks, deckProgress, shuffled } from "@/lib/flashcard-decks";
import { searchSite } from "@/lib/global-search";
import { characters, storyArcs, teams } from "@/lib/nexus-data";
import { buildKnowledgeQuiz, scoreQuiz, strikerQuestions, strikerResult } from "@/lib/quiz";
import { entryRankRows, filterRankedRows, ordinal, rankedRows } from "@/lib/rankings";
import { arcCharacters, arcTeams } from "@/lib/story";
import { playersOf, teamById } from "@/lib/team-directory";

const byId = (id: string) => {
  const c = characters.find((x) => x.id === id);
  if (!c) throw new Error(`missing ${id}`);
  return c;
};
/** A repeatable stand-in for Math.random. */
function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("teams", () => {
  it("lists a team's players A–Z from the database", () => {
    const team = teamById("team-v");
    if (!team) throw new Error("missing team");
    expect(playersOf(team, characters).map((c) => c.name)).toEqual([
      "Reo Mikage",
      "Seishiro Nagi",
      "Zantetsu Tsurugi",
    ]);
  });

  it("has a team page for every team a player is listed under", () => {
    const playerTeams = new Set(characters.filter((c) => c.position !== "Staff").map((c) => c.team));
    const known = new Set(teams.map((t) => t.name));
    expect([...playerTeams].filter((t) => !known.has(t))).toEqual([]);
  });
});

describe("rankings", () => {
  it("keeps a character's overall place when the table is filtered", () => {
    const rows = rankedRows(characters);
    const sae = rows.find((r) => r.character.id === "sae");
    const filtered = filterRankedRows(rows, { team: "Japan U-20", position: "" });
    expect(filtered.map((r) => r.character.name)).toEqual(["Sae Itoshi", "Oliver Aiku", "Shuto Sendou"]);
    expect(filtered[0]?.rank).toBe(sae?.rank);
  });

  it("orders the story's entry ranks from best to worst", () => {
    const rows = entryRankRows(characters);
    expect(rows.at(-1)?.character.name).toBe("Gurimu Igarashi");
    expect(rows.find((r) => r.character.id === "isagi")?.rank).toBe(299);
    expect(rows.map((r) => r.rank)).toEqual([...rows.map((r) => r.rank)].sort((a, b) => a - b));
  });

  it("writes ordinals", () => {
    expect([1, 2, 3, 11, 112, 299, 300].map(ordinal)).toEqual([
      "1st",
      "2nd",
      "3rd",
      "11th",
      "112th",
      "299th",
      "300th",
    ]);
  });
});

describe("A–Z and random character", () => {
  const none = { q: "", team: "", position: "", category: "", favoritesOnly: false };

  it("counts names by first letter and filters on a letter", () => {
    const counts = letterCounts(characters);
    expect(counts.reduce((sum, c) => sum + c.count, 0)).toBe(characters.length);
    const r = filterCharacters(characters, { ...none, letter: "R" }, []);
    expect(r.map((c) => c.name).sort()).toEqual([
      "Ranze Kurona",
      "Rensuke Kunigami",
      "Reo Mikage",
      "Rin Itoshi",
      "Ryosuke Kira",
      "Ryusei Shidou",
    ]);
  });

  it("never picks the character being looked at", () => {
    const pair = [byId("isagi"), byId("rin")];
    expect(randomCharacter(pair, () => 0, "isagi")?.id).toBe("rin");
    expect(randomCharacter(pair, () => 0.999, "rin")?.id).toBe("isagi");
    expect(randomCharacter([], () => 0.5)).toBeUndefined();
  });
});

describe("comparison", () => {
  it("shows recorded facts side by side and leaves unknown ones empty", () => {
    const rows = compareRows(byId("isagi"), byId("kaiser"));
    const row = (label: string) => rows.find((r) => r.label === label);
    expect(row("Height")).toMatchObject({ a: "175 cm", b: undefined, source: "canon" });
    expect(row("Rank on entering Blue Lock")?.a).toBe("299th of 300");
  });

  it("marks the higher fan-made rating and labels it fan-made", () => {
    const rating = compareRows(byId("isagi"), byId("rin")).find((r) => r.label === "Nexus rating");
    expect(rating).toMatchObject({ a: "94", b: "95", lead: "b", source: "fan" });
  });

  it("gives staff no rating", () => {
    const rating = compareRows(byId("anri"), byId("isagi")).find((r) => r.label === "Nexus rating");
    expect(rating?.a).toBeUndefined();
    expect(rating?.lead).toBeUndefined();
  });
});

describe("flashcards", () => {
  const decks = buildDecks();

  it("gives every card a unique id and never asks about an unknown weapon", () => {
    const ids = decks.flatMap((d) => d.cards.map((c) => c.id));
    expect(new Set(ids).size).toBe(ids.length);
    const weapons = decks.find((d) => d.id === "weapons");
    expect(weapons?.cards.some((c) => c.answer === "Weapon unknown")).toBe(false);
  });

  it("counts known cards per deck", () => {
    const deck = decks.find((d) => d.id === "basics");
    if (!deck) throw new Error("missing deck");
    const first = deck.cards[0]?.id ?? "";
    expect(deckProgress(deck, [first, "other:card"])).toEqual({
      known: 1,
      total: deck.cards.length,
      complete: false,
    });
    expect(deckProgress(deck, deck.cards.map((c) => c.id)).complete).toBe(true);
  });

  it("shuffles without losing or repeating cards", () => {
    const list = [1, 2, 3, 4, 5, 6];
    expect(shuffled(list, seeded(7)).sort()).toEqual(list);
  });
});

describe("quiz", () => {
  it("builds questions with four different options, one of them right", () => {
    const quiz = buildKnowledgeQuiz(seeded(3), 10);
    expect(quiz).toHaveLength(10);
    for (const q of quiz) {
      expect(new Set(q.options).size).toBe(4);
      expect(q.options.filter((o) => o === q.answer)).toHaveLength(1);
    }
  });

  it("scores one point per correct answer", () => {
    const quiz = buildKnowledgeQuiz(seeded(5), 4);
    const answers: Record<string, string> = {};
    quiz.forEach((q, i) => {
      answers[q.id] = i < 3 ? q.answer : "wrong";
    });
    expect(scoreQuiz(quiz, answers)).toBe(3);
    expect(scoreQuiz(quiz, {})).toBe(0);
  });

  it("matches the striker with the most points, ties going to the first in order", () => {
    const pick = (label: string, q: number) =>
      strikerQuestions[q]?.options.findIndex((o) => o.label.startsWith(label)) ?? -1;
    const barou = [pick("Take it yourself", 0), 0, pick("Tell everyone", 2), 0, pick("Refuse", 4)];
    expect(strikerResult(barou)).toBe("barou");
    expect(strikerResult([])).toBe("isagi");
  });
});

describe("global search", () => {
  it("offers every page when nothing is typed", () => {
    const r = searchSite("  ");
    expect(r.pages.length).toBeGreaterThan(5);
    expect(r.characters).toEqual([]);
  });

  it("finds characters, teams and arcs for one word", () => {
    const r = searchSite("u-20");
    expect(r.characters.map((c) => c.name)).toContain("Sae Itoshi");
    expect(r.teams.map((t) => t.name)).toEqual(["Japan U-20"]);
    expect(r.arcs.map((a) => a.name)).toEqual(["U-20 Match"]);
  });

  it("finds a page by what it is for", () => {
    expect(searchSite("leaderboard").pages.map((p) => p.to)).toEqual(["/rankings"]);
  });
});

describe("story arcs", () => {
  const arc = (id: string) => {
    const a = storyArcs.find((x) => x.id === id);
    if (!a) throw new Error(`missing ${id}`);
    return a;
  };

  it("links the first selection to its teams and recorded players", () => {
    expect(arcTeams(arc("first-selection")).map((t) => t.name)).toEqual([
      "Team Z",
      "Team V",
      "Team X",
      "Team Y",
    ]);
    expect(arcCharacters(arc("first-selection"), characters).map((c) => c.name)).toContain("Shoei Barou");
  });

  it("lists nobody for an arc with no recorded line-up", () => {
    expect(arcCharacters(arc("second-selection"), characters)).toEqual([]);
  });
});
