import { useState } from "react";

import { storyArcs } from "@/lib/nexus-data";
import { cn } from "@/lib/utils";

import { PhaseBadge, Section, SectionHeading } from "./section";

export function StoryExplorer() {
  const [activeId, setActiveId] = useState(storyArcs[0]?.id ?? "");
  const active = storyArcs.find((a) => a.id === activeId) ?? storyArcs[0];
  if (!active) return null;

  return (
    <Section id="story" className="bg-surface-deep">
      <SectionHeading
        eyebrow="Story explorer"
        title="Follow the road to number one"
        description="Pick an arc for a short, spoiler-light overview."
      />

      <div className="nexus-reveal grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
        <div
          role="tablist"
          aria-label="Story arcs"
          className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {storyArcs.map((arc) => {
            const selected = arc.id === active.id;
            return (
              <button
                key={arc.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(arc.id)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all",
                  selected
                    ? "shadow-glow border-accent bg-card text-foreground"
                    : "border-border bg-card/50 text-muted-foreground hover:border-accent/50 hover:text-foreground",
                )}
              >
                <span className="font-display text-sm font-bold text-accent">{arc.order}</span>
                <span className="font-display text-sm font-semibold tracking-wide whitespace-nowrap uppercase">
                  {arc.name}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-label={active.name}
          className="bg-gradient-card shadow-soft relative overflow-hidden rounded-2xl border border-border p-6 sm:p-8"
        >
          <span
            aria-hidden="true"
            className="absolute -top-4 right-3 font-display text-[7rem] leading-none font-bold text-foreground/5 sm:text-[10rem]"
          >
            {active.order}
          </span>
          <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Arc {active.order}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-wide uppercase sm:text-3xl">
            {active.name}
          </h3>
          <p className="relative mt-4 max-w-prose text-base text-muted-foreground">
            {active.summary}
          </p>
          <div className="mt-6">
            <PhaseBadge>Chapter-by-chapter guides arrive in a later phase</PhaseBadge>
          </div>
        </div>
      </div>
    </Section>
  );
}
