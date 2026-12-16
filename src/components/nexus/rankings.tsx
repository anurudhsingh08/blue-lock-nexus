import { characters, initials, rankByDemoRating } from "@/lib/nexus-data";

import { Crest } from "./crest";
import { DemoBadge, PhaseBadge, Section, SectionHeading } from "./section";

export function Rankings() {
  const top = rankByDemoRating(characters).slice(0, 6);

  return (
    <Section id="rankings" className="bg-surface-deep">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Player rankings"
            title="Who stands at the top?"
            description="A preview of the Nexus leaderboard."
          />
          <div className="nexus-reveal rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Demonstration statistics</p>
            <p className="mt-1">
              These ratings are fan-made sample numbers used to show how the leaderboard will look.
              They are not official Blue Lock rankings.
            </p>
          </div>
          <div className="mt-5">
            <PhaseBadge>Full rankings arrive in a later phase</PhaseBadge>
          </div>
        </div>

        <div className="nexus-reveal overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
            <p className="font-display text-sm font-semibold tracking-[0.18em] uppercase">
              Nexus rating
            </p>
            <DemoBadge />
          </div>
          <ol>
            {top.map((c, i) => (
              <li
                key={c.id}
                className="grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-3 last:border-b-0 sm:gap-4 sm:px-5"
              >
                <span
                  className={
                    i === 0
                      ? "w-7 font-display text-xl font-bold text-accent"
                      : "w-7 font-display text-xl font-bold text-muted-foreground"
                  }
                >
                  {i + 1}
                </span>
                <Crest label={initials(c.name)} hue={c.hue} className="size-10 rounded-md text-[8px]" />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold tracking-wide uppercase">
                    {c.name}
                  </p>
                  <div
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"
                    aria-hidden="true"
                  >
                    <div
                      className="bg-gradient-nexus h-full rounded-full"
                      style={{ width: `${c.demoRating}%` }}
                    />
                  </div>
                </div>
                <span className="font-display text-lg font-bold tabular-nums">
                  {c.demoRating}
                  <span className="sr-only"> demo rating</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
