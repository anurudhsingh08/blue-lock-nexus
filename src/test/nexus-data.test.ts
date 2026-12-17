import { describe, expect, it } from "vitest";

import { characters, featuredCharacters, rankByDemoRating, searchCharacters } from "@/lib/nexus-data";

describe("character search", () => {
  it("returns every character for an empty search", () => {
    expect(searchCharacters(characters, "   ")).toHaveLength(characters.length);
  });

  it("finds a character by part of the name, ignoring case", () => {
    expect(searchCharacters(characters, "bachi").map((c) => c.name)).toEqual(["Meguru Bachira"]);
  });

  it("finds characters by team", () => {
    const names = searchCharacters(characters, "japan u-20").map((c) => c.name);
    expect(names).toEqual(["Sae Itoshi", "Oliver Aiku", "Shuto Sendou"]);
  });

  it("returns nothing when no character matches", () => {
    expect(searchCharacters(characters, "zzzz")).toEqual([]);
  });
});

describe("homepage line-up", () => {
  it("features the six requested strikers in order", () => {
    expect(featuredCharacters.map((c) => c.name)).toEqual([
      "Yoichi Isagi",
      "Rin Itoshi",
      "Meguru Bachira",
      "Seishiro Nagi",
      "Shoei Barou",
      "Hyoma Chigiri",
    ]);
  });

  it("orders the demo rankings from highest rating down", () => {
    const ratings = rankByDemoRating(characters).map((c) => c.demoRating);
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a));
  });

  it("leaves staff without a rating out of the demo rankings", () => {
    expect(characters.map((c) => c.name)).toContain("Anri Teieri");
    expect(rankByDemoRating(characters).map((c) => c.name)).not.toContain("Anri Teieri");
  });
});
