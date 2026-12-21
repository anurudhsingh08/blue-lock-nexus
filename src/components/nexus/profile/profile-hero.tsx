import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import type { CharacterProfile } from "@/lib/character-profiles";
import type { NexusCharacter } from "@/lib/nexus-data";

import { FavoriteButton } from "../favorite-button";
import { Portrait } from "../portrait";
import { Unknown } from "./profile-parts";

export function BackToDatabase() {
  return (
    <Link
      to="/characters"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to character database
    </Link>
  );
}

export function ProfileHero({
  character: c,
  profile: p,
}: {
  character: NexusCharacter;
  profile: CharacterProfile;
}) {
  const details: { label: string; value: string | undefined }[] = [
    { label: "Team", value: c.team },
    { label: "Position", value: c.position },
    { label: "Nickname", value: p.nickname },
    { label: "Status", value: p.status },
  ];

  return (
    <header className="shadow-soft relative mt-5 overflow-hidden rounded-3xl border border-border bg-card">
      <div className="bg-grid-nexus absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="animate-nexus-pulse absolute -top-24 -right-24 size-80 rounded-full bg-primary/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-20 size-72 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid gap-6 p-4 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:p-10">
        <div className="nexus-rise relative">
          <Portrait
            character={c}
            slotLabel
            priority
            className="shadow-glow aspect-square w-full rounded-2xl border border-accent/30 text-5xl"
          />
          <span className="absolute top-3 left-3 rounded-sm bg-background/80 px-2 py-0.5 text-[11px] font-semibold tracking-widest uppercase">
            {p.category}
          </span>
        </div>

        <div className="nexus-rise min-w-0">
          <p className="flex items-center gap-3 font-display text-xs font-semibold tracking-[0.3em] text-accent uppercase">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Character profile
          </p>
          <h1 className="text-gradient-nexus mt-3 text-4xl leading-none font-bold tracking-tight text-balance uppercase sm:text-6xl">
            {c.name}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground sm:text-xl">
            {p.japaneseName ? (
              <span lang="ja">{p.japaneseName}</span>
            ) : (
              <>
                Japanese name: <Unknown />
              </>
            )}
          </p>
          <p className="mt-4 max-w-xl text-sm text-foreground/85 sm:text-base">{c.blurb}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            {details.map((d) => (
              <div
                key={d.label}
                className="min-w-0 rounded-xl border border-border bg-background/50 px-3 py-2.5 backdrop-blur-sm"
              >
                <dt className="font-display text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase sm:text-[11px]">
                  {d.label}
                </dt>
                <dd className="mt-0.5 text-sm font-semibold break-words sm:text-base">
                  {d.value ?? <Unknown />}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            <FavoriteButton characterId={c.id} characterName={c.name} withLabel />
          </div>
        </div>
      </div>
    </header>
  );
}
