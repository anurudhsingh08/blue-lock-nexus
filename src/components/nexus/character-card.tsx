import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { getProfile } from "@/lib/character-profiles";
import type { NexusCharacter } from "@/lib/nexus-data";

import { FavoriteButton } from "./favorite-button";
import { Portrait } from "./portrait";

export function CharacterCard({ character: c }: { character: NexusCharacter }) {
  const profile = getProfile(c.id);

  return (
    <li className="group bg-gradient-card shadow-soft relative overflow-hidden rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow focus-within:border-accent/60">
      <Link
        to="/characters/$characterId"
        params={{ characterId: c.id }}
        className="block h-full focus-visible:outline-hidden"
      >
        <div className="relative overflow-hidden">
          <Portrait
            character={c}
            slotLabel
            className="aspect-square w-full text-2xl transition-transform duration-500 group-hover:scale-105 sm:text-4xl"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-card to-transparent"
            aria-hidden="true"
          />
          <span className="absolute top-3 left-3 rounded-sm bg-background/75 px-2 py-0.5 text-[10px] font-semibold tracking-widest text-foreground/85 uppercase sm:text-[11px]">
            {profile.category}
          </span>
        </div>
        <div className="p-3 sm:p-5">
          <h2 className="font-display text-sm leading-tight font-bold tracking-wide break-words uppercase sm:text-lg">
            {c.name}
          </h2>
          {profile.japaneseName ? (
            <p lang="ja" className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {profile.japaneseName}
            </p>
          ) : null}
          <p className="mt-1.5 text-xs font-medium text-accent sm:mt-2 sm:text-sm">
            {c.position} · {c.team}
          </p>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
            <span className="truncate rounded-md border border-border bg-background/50 px-2 py-1 text-[11px] font-semibold tracking-wide text-foreground/80 uppercase sm:text-xs">
              {c.trait}
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
      <FavoriteButton
        characterId={c.id}
        characterName={c.name}
        className="absolute top-2.5 right-2.5"
      />
    </li>
  );
}

export function CharacterCardSkeleton() {
  return (
    <li className="overflow-hidden rounded-xl border border-border bg-card" aria-hidden="true">
      <div className="aspect-square w-full animate-pulse bg-secondary" />
      <div className="space-y-2 p-4 sm:p-5">
        <div className="h-5 w-3/4 animate-pulse rounded-sm bg-secondary" />
        <div className="h-3 w-1/2 animate-pulse rounded-sm bg-secondary" />
        <div className="h-6 w-2/3 animate-pulse rounded-sm bg-secondary" />
      </div>
    </li>
  );
}
