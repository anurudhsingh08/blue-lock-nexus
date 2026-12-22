import { describe, expect, it } from "vitest";

import {
  filterCharacters,
  relatedCharacters,
  sortCharacters,
  teammatesOf,
  toggleFavorite,
} from "@/lib/character-directory";
import { hasProfile } from "@/lib/character-profiles";
import { characters } from "@/lib/nexus-data";

const none = { q: "", team: "", position: "", category: "", favoritesOnly: false };
const names = (list: typeof characters) => list.map((c) => c.name);

describe("character database", () => {
  it("has a profile entry for every character", () => {
    expect(characters.filter((c) => !hasProfile(c.id))).toEqual([]);
  });

  it("lists each character once, with more than the first 19", () => {
    expect(characters.length).toBeGreaterThan(19);
    expect(new Set(characters.map((c) => c.id)).size).toBe(characters.length);
    expect(new Set(names(characters)).size).toBe(characters.length);
  });

  it("filters by team and position together", () => {
    const found = filterCharacters(characters, { ...none, team: "Team V", position: "Midfielder" }, []);
    expect(names(found)).toEqual(["Reo Mikage"]);
  });

  it("filters by category", () => {
    expect(names(filterCharacters(characters, { ...none, category: "Staff" }, []))).toEqual([
      "Anri Teieri",
      "Jinpachi Ego",
    ]);
  });

  it("shows only favourites when asked", () => {
    const found = filterCharacters(characters, { ...none, favoritesOnly: true }, ["nagi"]);
    expect(names(found)).toEqual(["Seishiro Nagi"]);
  });

  it("sorts names A–Z and puts unrated characters last when sorting by rating", () => {
    const byName = names(sortCharacters(characters, "name-asc"));
    expect(byName).toEqual([...byName].sort((a, b) => a.localeCompare(b)));
    expect(
      sortCharacters(characters, "rating")
        .slice(-2)
        .map((c) => c.name),
    ).toEqual(["Anri Teieri", "Jinpachi Ego"]);
  });

  it("adds a favourite, and removes it when toggled again", () => {
    expect(toggleFavorite([], "isagi")).toEqual(["isagi"]);
    expect(toggleFavorite(["isagi", "rin"], "isagi")).toEqual(["rin"]);
  });
});

describe("character profile links", () => {
  const byId = (id: string) => {
    const c = characters.find((x) => x.id === id);
    if (!c) throw new Error(`missing ${id}`);
    return c;
  };

  it("lists teammates from the same team, without the character itself", () => {
    expect(names(teammatesOf(byId("nagi"), characters))).toEqual(["Reo Mikage", "Zantetsu Tsurugi"]);
  });

  it("orders related characters: relationships, then rivals, then teammates, each once", () => {
    const ids = relatedCharacters(byId("isagi"), characters).map((r) => r.character.id);
    expect(ids).toEqual(["bachira", "rin", "kaiser", "barou", "chigiri", "kunigami"]);
  });
});
