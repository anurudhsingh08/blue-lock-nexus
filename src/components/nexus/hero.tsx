import { ArrowRight, ChevronDown } from "lucide-react";
import type { CSSProperties } from "react";

import { characters, storyArcs, teams } from "@/lib/nexus-data";

export function Hero() {
  const facts = [
    { value: characters.length, label: "Characters profiled" },
    { value: teams.length, label: "Teams featured" },
    { value: storyArcs.length, label: "Story arcs mapped" },
  ];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col lg:min-h-[min(100svh,920px)] justify-end overflow-hidden px-4 pt-28 pb-10 sm:px-6 sm:pb-16"
    >
      {/* Anime-style backdrop drawn in code: speed lines, aura and manga halftone. */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-surface-deep" />
      <div aria-hidden="true" className="anime-aura absolute -z-10" />
      <div aria-hidden="true" className="anime-speedlines absolute -inset-[40%] -z-10" />
      <div aria-hidden="true" className="anime-halftone absolute inset-0 -z-10" />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="anime-emblem absolute top-[14%] right-[-18%] -z-10 w-[80vw] max-w-[640px] text-accent sm:right-[2%] sm:top-[10%]"
      >
        <polygon
          className="anime-draw"
          points="100,12 188,76 154,180 46,180 12,76"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          pathLength={1}
        />
        <polygon
          className="anime-draw anime-draw-late"
          points="100,60 138,88 124,132 76,132 62,88"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          pathLength={1}
        />
        <g stroke="currentColor" strokeWidth="0.8" opacity="0.6">
          <line x1="100" y1="12" x2="100" y2="60" />
          <line x1="188" y1="76" x2="138" y2="88" />
          <line x1="154" y1="180" x2="124" y2="132" />
          <line x1="46" y1="180" x2="76" y2="132" />
          <line x1="12" y1="76" x2="62" y2="88" />
        </g>
      </svg>
      <div aria-hidden="true" className="anime-slash absolute inset-y-0 left-[-20%] -z-10 w-[45%]" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-b from-transparent to-background"
      />

      <div className="mx-auto w-full max-w-6xl">
        <p
          className="nexus-rise inline-flex items-center gap-2 rounded-full border border-accent/40 bg-background/60 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-accent uppercase backdrop-blur-sm"
        >
          <span className="size-1.5 rounded-full bg-accent animate-nexus-pulse" aria-hidden="true" />
          Unofficial fan encyclopedia
        </p>

        <h1
          className="nexus-rise mt-5 text-[clamp(3rem,13vw,8.5rem)] leading-[0.88] font-bold tracking-tight uppercase"
          style={{ "--rise-delay": "90ms" } as CSSProperties}
        >
          Blue Lock
          <span className="text-gradient-nexus block">Nexus</span>
        </h1>

        <p
          className="nexus-rise mt-5 max-w-xl font-display text-sm font-semibold tracking-[0.22em] text-foreground/90 uppercase sm:text-lg"
          style={{ "--rise-delay": "180ms" } as CSSProperties}
        >
          Unlock your ego. Discover every striker.
        </p>

        <div
          className="nexus-rise mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ "--rise-delay": "270ms" } as CSSProperties}
        >
          <a
            href="#characters"
            className="bg-gradient-nexus shadow-glow group inline-flex h-13 items-center justify-center gap-2 rounded-lg px-7 font-display text-sm font-bold tracking-[0.16em] text-accent-foreground uppercase transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden"
          >
            Explore characters
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#database"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-lg border border-accent/50 bg-background/50 px-7 font-display text-sm font-bold tracking-[0.16em] text-foreground uppercase backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            Enter the Nexus
            <ChevronDown className="size-4" />
          </a>
        </div>

        <dl
          className="nexus-rise mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-border pt-6"
          style={{ "--rise-delay": "360ms" } as CSSProperties}
        >
          {facts.map((fact) => (
            <div key={fact.label}>
              <dd className="font-display text-3xl font-bold text-accent sm:text-4xl">
                {String(fact.value).padStart(2, "0")}
              </dd>
              <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
