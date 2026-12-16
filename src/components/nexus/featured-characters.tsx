import { featuredCharacters, initials } from "@/lib/nexus-data";

import { Crest } from "./crest";
import { Section, SectionHeading } from "./section";

export function FeaturedCharacters() {
  return (
    <Section id="characters">
      <SectionHeading
        eyebrow="Featured strikers"
        title="The egoists to know"
        description="Six of the strikers at the heart of the story. Emblems are original placeholders, not official artwork."
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {featuredCharacters.map((c, i) => (
          <li
            key={c.id}
            className="nexus-reveal group bg-gradient-card shadow-soft relative overflow-hidden rounded-xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
          >
            <Crest
              label={initials(c.name)}
              hue={c.hue}
              className="aspect-[4/3] w-full text-2xl transition-transform duration-500 group-hover:scale-105 sm:text-4xl"
            />
            <span className="absolute top-3 left-3 font-display text-xs font-semibold tracking-widest text-foreground/70">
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
