// Flashcard decks. Generated cards use only facts already recorded in the database.
import { getProfile } from "./character-profiles";
import { characters, flashcards, type Flashcard, type NexusCharacter } from "./nexus-data";

export type DeckSource = "canon" | "summary";

export type FlashcardDeck = {
  id: string;
  name: string;
  description: string;
  source: DeckSource;
  cards: Flashcard[];
};

function cardsFrom(
  deckId: string,
  category: string,
  list: NexusCharacter[],
  make: (c: NexusCharacter) => { question: string; answer: string } | undefined,
): Flashcard[] {
  return list.flatMap((c) => {
    const card = make(c);
    return card ? [{ id: `${deckId}:${c.id}`, category, ...card }] : [];
  });
}

export function buildDecks(list: NexusCharacter[] = characters): FlashcardDeck[] {
  const decks: FlashcardDeck[] = [
    {
      id: "basics",
      name: "Story basics",
      description: "The first things every Blue Lock reader learns.",
      source: "canon",
      cards: flashcards,
    },
    {
      id: "voices",
      name: "Voice actors",
      description: "The Japanese cast of the TV anime.",
      source: "canon",
      cards: cardsFrom("voices", "Voice actors", list, (c) => {
        const actor = getProfile(c.id).voiceActor;
        return actor
          ? { question: `Who is the Japanese voice actor of ${c.name}?`, answer: actor }
          : undefined;
      }),
    },
    {
      id: "names",
      name: "Japanese names",
      description: "Match the name as it is written in Japanese.",
      source: "canon",
      cards: cardsFrom("names", "Japanese names", list, (c) => {
        const written = getProfile(c.id).japaneseName;
        return written
          ? { question: `Whose name is written ${written}?`, answer: c.name }
          : undefined;
      }),
    },
    {
      id: "birthdays",
      name: "Birthdays",
      description: "Birthdays from the official character profiles.",
      source: "canon",
      cards: cardsFrom("birthdays", "Birthdays", list, (c) => {
        const birthday = getProfile(c.id).birthday;
        return birthday
          ? { question: `When is ${c.name}'s birthday?`, answer: birthday }
          : undefined;
      }),
    },
    {
      id: "weapons",
      name: "Weapons",
      description: "The main weapon this database lists for each player.",
      source: "summary",
      cards: cardsFrom("weapons", "Weapons", list, (c) =>
        c.position === "Staff" || c.trait === "Weapon unknown"
          ? undefined
          : { question: `Which weapon does the Nexus list for ${c.name}?`, answer: c.trait },
      ),
    },
  ];
  return decks.filter((d) => d.cards.length > 0);
}

/** How many of the deck's cards are marked as known. */
export function deckProgress(deck: FlashcardDeck, known: readonly string[]) {
  const done = deck.cards.filter((c) => known.includes(c.id)).length;
  return { known: done, total: deck.cards.length, complete: done === deck.cards.length };
}

/** A shuffled copy. `rand` returns a number from 0 up to 1. */
export function shuffled<T>(list: readonly T[], rand: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(rand() * (i + 1)));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}
