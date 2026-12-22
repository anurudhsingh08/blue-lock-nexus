import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { galleryCharacters } from "@/lib/nexus-data";

import { Portrait } from "./portrait";
import { Section, SectionHeading } from "./section";

export function FeaturedCharacters() {
  return (
    <Section id="characters">
      <SectionHeading
        eyebrow="Featured characters"
        title="The egoists to know"
        description="The faces at the heart of the story. Tap a card to open the full profile."
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {galleryCharacters.map((c, i) => (
          <li
            key={c.id}
            className="nexus-reveal group bg-gradient-card shadow-soft relative overflow-hidden rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow"
          >
            <Link
              to="/characters/$characterId"
              params={{ characterId: c.id }}
              aria-label={`Open ${c.name}'s profile`}
              className="absolute inset-0 z-10 rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            />
            <Portrait
              character={c}
              slotLabel
              className="aspect-square w-full text-2xl transition-transform duration-500 group-hover:scale-105 sm:text-4xl"
            />
            <span className="absolute top-3 left-3 rounded-sm bg-background/70 px-1.5 py-0.5 font-display text-xs font-semibold tracking-widest text-foreground/80">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="relative p-4 sm:p-5">
              <h3 className="text-base leading-tight font-bold tracking-wide uppercase sm:text-xl">
                {c.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-accent sm:text-sm">
                {c.position} · {c.team}
              </p>
              <p className="mt-3 hidden text-sm text-muted-foreground sm:block">{c.blurb}</p>
              <p className="mt-3 inline-flex rounded-md border border-border bg-background/50 px-2 py-1 text-[11px] font-semibold tracking-wide text-foreground/80 uppercase sm:text-xs">
                {c.trait}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center sm:mt-10">
        <Link
          to="/characters"
          className="bg-gradient-nexus shadow-glow inline-flex h-12 items-center gap-2 rounded-lg px-6 font-display text-sm font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-transform duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          Open the character database
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
