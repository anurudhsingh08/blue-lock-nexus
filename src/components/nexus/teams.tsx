import { initials, teams } from "@/lib/nexus-data";

import { Crest } from "./crest";
import { Section, SectionHeading } from "./section";

export function Teams() {
  return (
    <Section id="teams">
      <SectionHeading
        eyebrow="Featured teams"
        title="Every side has an ego"
        description="From the first selection to the Neo Egoist League. Emblems are original placeholders."
      />
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {teams.map((t) => (
          <li
            key={t.id}
            className="nexus-reveal bg-gradient-card grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 sm:p-5"
          >
            <Crest label={initials(t.name)} hue={t.hue} className="size-16 rounded-lg text-xs" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
                {t.stage}
              </p>
              <h3 className="mt-1 truncate text-lg font-bold tracking-wide uppercase">{t.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.blurb}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
