import { ArrowLeft, ArrowRight, RotateCw } from "lucide-react";
import { useState } from "react";

import { flashcards } from "@/lib/nexus-data";

import { PhaseBadge, Section, SectionHeading } from "./section";

export function Flashcards() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = flashcards[index] ?? flashcards[0];
  if (!card) return null;

  const go = (step: number) => {
    setFlipped(false);
    setIndex((i) => (i + step + flashcards.length) % flashcards.length);
  };

  return (
    <Section id="flashcards">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Interactive flashcards"
            title="Train your football IQ"
            description="Tap the card to flip it, then move to the next one. A few sample cards to try."
          />
          <PhaseBadge>Full decks arrive in a later phase</PhaseBadge>
        </div>

        <div className="nexus-reveal">
          <div className="flip-scene">
            <button
              type="button"
              onClick={() => setFlipped((v) => !v)}
              aria-label={flipped ? "Show question" : "Reveal answer"}
              data-flipped={flipped}
              className="flip-card relative block aspect-[4/3] w-full rounded-2xl text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <span className="flip-face bg-gradient-card shadow-soft absolute inset-0 flex flex-col justify-between rounded-2xl border border-border p-5 sm:p-8">
                <span className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  {card.category}
                  <span className="text-muted-foreground">
                    {index + 1} / {flashcards.length}
                  </span>
                </span>
                <span className="font-display text-xl leading-snug font-semibold text-balance sm:text-3xl">
                  {card.question}
                </span>
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <RotateCw className="size-3.5" aria-hidden="true" /> Tap to reveal
                </span>
              </span>
              <span
                aria-hidden={!flipped}
                className="flip-face flip-face-back shadow-glow absolute inset-0 flex flex-col justify-between rounded-2xl border border-accent/60 bg-card p-5 sm:p-8"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Answer
                </span>
                <span className="text-gradient-nexus font-display text-3xl font-bold uppercase sm:text-5xl">
                  {flipped ? card.answer : ""}
                </span>
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <RotateCw className="size-3.5" aria-hidden="true" /> Tap to flip back
                </span>
              </span>
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-secondary px-4 text-sm font-semibold transition-colors hover:border-accent"
            >
              <ArrowLeft className="size-4" aria-hidden="true" /> Previous
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-secondary px-4 text-sm font-semibold transition-colors hover:border-accent"
            >
              Next card <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
