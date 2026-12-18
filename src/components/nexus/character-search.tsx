import { Link } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { useState } from "react";

import { characters, searchCharacters } from "@/lib/nexus-data";

import { Portrait } from "./portrait";
import { Section, SectionHeading } from "./section";

const suggestions = ["Team Z", "Midfielder", "Itoshi", "Speed"];

export function CharacterSearch() {
  const [query, setQuery] = useState("");
  const results = searchCharacters(characters, query);

  return (
    <Section id="database" className="bg-surface-deep">
      <SectionHeading
        eyebrow="Character database"
        title="Search the Nexus"
        description="A preview of the database. Search by name, team, position or signature trait."
      />

      <div className="nexus-reveal rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-6">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-accent"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search characters"
            placeholder="Try “Isagi”, “Team V” or “dribbling”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-13 w-full rounded-lg border border-input bg-background pr-12 pl-12 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-hidden [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted-foreground" role="status">
          {results.length === 1 ? "1 character found" : `${results.length} characters found`}
        </p>

        {results.length > 0 ? (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => (
              <li key={c.id}>
                <Link
                  to="/characters/$characterId"
                  params={{ characterId: c.id }}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border border-border bg-background/60 p-3 transition-colors hover:border-accent/60 focus-visible:border-accent focus-visible:outline-hidden"
                >
                <Portrait character={c} className="size-16 rounded-md text-[11px]" />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold tracking-wide uppercase">
                    {c.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {c.position} · {c.team} · {c.trait}
                  </p>
                </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-3 rounded-lg border border-dashed border-border p-8 text-center">
            <p className="font-display text-lg font-semibold uppercase">No striker found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Nothing matches “{query}” in this preview. Try a name or a team.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-center sm:justify-start">
          <Link
            to="/characters"
            className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent/20 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            Filters and full profiles in the character database
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
