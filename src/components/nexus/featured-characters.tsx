import { galleryCharacters } from "@/lib/nexus-data";

import { Portrait } from "./portrait";
import { Section, SectionHeading } from "./section";

export function FeaturedCharacters() {
  return (
    <Section id="characters">
      <SectionHeading
        eyebrow="Featured characters"
        title="The egoists to know"
        description="The faces at the heart of the story. A glowing emblem holds the place wherever a picture is still to come."
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {galleryCharacters.map((c, i) => (
          <li
            key={c.id}
            className="nexus-reveal group bg-gradient-card shadow-soft relative overflow-hidden rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
          >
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
    </Section>
  );
}
