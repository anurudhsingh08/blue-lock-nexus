import { toggleFavorite } from "@/lib/character-directory";

import { createStoredList } from "./use-stored-list";

// Flashcards marked as known, and the best quiz score, kept in this browser only.
const knownCards = createStoredList("blue-lock-nexus:flashcards-known");
const bestScore = createStoredList("blue-lock-nexus:quiz-best");

export function useKnownCards() {
  const known = knownCards.useList();
  return {
    known,
    isKnown: (id: string) => known.includes(id),
    toggle: (id: string) => knownCards.set(toggleFavorite(knownCards.getSnapshot(), id)),
    reset: (ids: readonly string[]) =>
      knownCards.set(knownCards.getSnapshot().filter((k) => !ids.includes(k))),
  };
}

export function useBestQuizScore() {
  const stored = Number(bestScore.useList()[0]);
  const best = Number.isFinite(stored) ? stored : null;
  return {
    best,
    /** Keeps the score only when it beats the saved one. */
    record: (score: number) => {
      const current = Number(bestScore.getSnapshot()[0]);
      if (!Number.isFinite(current) || score > current) bestScore.set([String(score)]);
    },
  };
}
