import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { RelatedCharacter } from "@/lib/character-directory";
import type { NexusCharacter } from "@/lib/nexus-data";

import { Portrait } from "../portrait";
import { Unknown } from "./profile-parts";

/** A row of small picture links to other characters' profiles. */
export function CharacterChips({
  people,
}: {
  people: { character: NexusCharacter; note?: string }[];
}) {
  if (people.length === 0) return <Unknown />;
  return (
    <ul className="grid gap-2">
      {people.map(({ character: o, note }) => (
        <li key={o.id}>
          <Link
            to="/characters/$characterId"
            params={{ characterId: o.id }}
            className="group/chip grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-background/40 p-2 transition-colors hover:border-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <Portrait character={o} className="size-11 rounded-lg text-xs" />
            <span className="min-w-0">
              <span className="block truncate font-semibold group-hover/chip:text-accent">
                {o.name}
              </span>
              {note ? (
                <span className="block truncate text-xs text-muted-foreground">{note}</span>
              ) : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RelatedCharacters({ related }: { related: RelatedCharacter[] }) {
  if (related.length === 0) {
    return <p className="text-sm text-muted-foreground">No related characters in the database yet.</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {related.map(({ character: o, reason }) => (
        <li
          key={o.id}
          className="group bg-gradient-card shadow-soft overflow-hidden rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow"
        >
          <Link
            to="/characters/$characterId"
            params={{ characterId: o.id }}
            className="block h-full focus-visible:outline-hidden"
          >
            <Portrait
              character={o}
              className="aspect-square w-full text-2xl transition-transform duration-500 group-hover:scale-105"
            />
            <span className="block p-3">
              <span className="font-display block truncate text-sm font-semibold uppercase">
                {o.name}
              </span>
              <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">
                {reason}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function StepLink({ character: o, direction }: { character: NexusCharacter; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      to="/characters/$characterId"
      params={{ characterId: o.id }}
      className={
        "group bg-gradient-card grid items-center gap-3 rounded-xl border border-border p-3 transition-all duration-300 hover:border-accent/60 hover:shadow-glow " +
        (isNext
          ? "grid-cols-[minmax(0,1fr)_auto] text-right"
          : "grid-cols-[auto_minmax(0,1fr)]")
      }
    >
      {isNext ? null : <Portrait character={o} className="size-12 rounded-lg text-xs sm:size-14" />}
      <span className="min-w-0">
        <span
          className={
            "flex items-center gap-1 text-xs text-muted-foreground " + (isNext ? "justify-end" : "")
          }
        >
          {isNext ? null : <ArrowLeft className="size-3.5" aria-hidden="true" />}
          {isNext ? "Next" : "Previous"}
          {isNext ? <ArrowRight className="size-3.5" aria-hidden="true" /> : null}
        </span>
        <span className="font-display mt-1 block truncate text-sm font-semibold uppercase group-hover:text-accent">
          {o.name}
        </span>
      </span>
      {isNext ? <Portrait character={o} className="size-12 rounded-lg text-xs sm:size-14" /> : null}
    </Link>
  );
}

export function PreviousNext({
  previous,
  next,
}: {
  previous: NexusCharacter | undefined;
  next: NexusCharacter | undefined;
}) {
  return (
    <nav aria-label="Previous and next character" className="grid grid-cols-2 gap-3">
      {previous ? <StepLink character={previous} direction="previous" /> : <span />}
      {next ? <StepLink character={next} direction="next" /> : null}
    </nav>
  );
}
