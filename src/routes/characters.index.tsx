import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ChevronDown, Heart, RotateCcw, Search, X } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { CharacterCard, CharacterCardSkeleton } from "@/components/nexus/character-card";
import { SiteFooter } from "@/components/nexus/site-footer";
import { SiteHeader } from "@/components/nexus/site-header";
import { SourceLegend } from "@/components/nexus/source-badge";
import { useFavorites } from "@/hooks/use-favorites";
import {
  filterCharacters,
  isSortKey,
  sortCharacters,
  sortOptions,
  uniqueSorted,
} from "@/lib/character-directory";
import { getProfile } from "@/lib/character-profiles";
import { galleryCharacters } from "@/lib/nexus-data";
import { cn } from "@/lib/utils";

const defaults = { q: "", team: "", position: "", category: "", sort: "featured", fav: false };

const searchSchema = z.object({
  q: z.string().default("").catch(""),
  team: z.string().default("").catch(""),
  position: z.string().default("").catch(""),
  category: z.string().default("").catch(""),
  sort: z.string().default("featured").catch("featured"),
  fav: z.boolean().default(false).catch(false),
});

const title = "Character Database — Blue Lock Nexus";
const description =
  "Search, filter and sort Blue Lock characters by team, position and category in this unofficial fan encyclopedia.";

export const Route = createFileRoute("/characters/")({
  validateSearch: searchSchema,
  search: { middlewares: [stripSearchParams(defaults)] },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CharactersPage,
  pendingComponent: CharactersPending,
});

const teamOptions = uniqueSorted(galleryCharacters.map((c) => c.team));
const positionOptions = uniqueSorted(galleryCharacters.map((c) => c.position));
const categoryOptions = uniqueSorted(galleryCharacters.map((c) => getProfile(c.id).category));

function pick(value: string, options: string[]): string {
  return options.includes(value) ? value : "";
}

function CharactersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { favorites } = useFavorites();
  const [text, setText] = useState(search.q);

  const team = pick(search.team, teamOptions);
  const position = pick(search.position, positionOptions);
  const category = pick(search.category, categoryOptions);
  const sort = isSortKey(search.sort) ? search.sort : "featured";

  const update = (patch: Partial<typeof defaults>) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });

  const results = sortCharacters(
    filterCharacters(
      galleryCharacters,
      { q: text, team, position, category, favoritesOnly: search.fav },
      favorites,
    ),
    sort,
  );
  const filtered = Boolean(text || team || position || category || search.fav);

  const reset = () => {
    setText("");
    update({ q: "", team: "", position: "", category: "", fav: false });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main className="pt-16">
        <section className="bg-grid-nexus border-b border-border bg-surface-deep px-4 py-12 sm:px-6 sm:py-16">
          <div className="nexus-rise mx-auto w-full max-w-6xl">
            <p className="flex items-center gap-3 font-display text-xs font-semibold tracking-[0.3em] text-accent uppercase">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Character database
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance uppercase sm:text-5xl">
              Every <span className="text-gradient-nexus">egoist</span> on file
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              {galleryCharacters.length} characters so far. Open a card for the full profile.
              Anything not checked against an official source is shown as “Not yet added”.
            </p>
            <div className="mt-6">
              <SourceLegend />
            </div>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto w-full max-w-6xl">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-6">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-accent"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search characters"
                  placeholder="Search by name, team, position or weapon"
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    update({ q: e.target.value });
                  }}
                  className="h-13 w-full rounded-lg border border-input bg-background pr-12 pl-12 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-hidden [&::-webkit-search-cancel-button]:hidden"
                />
                {text ? (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setText("");
                      update({ q: "" });
                    }}
                    className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                ) : null}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <FilterSelect
                  label="Team"
                  value={team}
                  onChange={(v) => update({ team: v })}
                  options={teamOptions.map((o) => ({ value: o, label: o }))}
                  allLabel="All teams"
                />
                <FilterSelect
                  label="Position"
                  value={position}
                  onChange={(v) => update({ position: v })}
                  options={positionOptions.map((o) => ({ value: o, label: o }))}
                  allLabel="All positions"
                />
                <FilterSelect
                  label="Category"
                  value={category}
                  onChange={(v) => update({ category: v })}
                  options={categoryOptions.map((o) => ({ value: o, label: o }))}
                  allLabel="All categories"
                />
                <FilterSelect
                  label="Sort by"
                  value={sort}
                  onChange={(v) => update({ sort: v })}
                  options={sortOptions.map((o) => ({ value: o.value, label: o.label }))}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  aria-pressed={search.fav}
                  onClick={() => update({ fav: !search.fav })}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                    search.fav
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border bg-secondary text-muted-foreground hover:border-accent hover:text-foreground",
                  )}
                >
                  <Heart className={cn("size-4", search.fav && "fill-current")} aria-hidden="true" />
                  Favourites only ({favorites.length})
                </button>
                {filtered ? (
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Reset filters
                  </button>
                ) : null}
                <p className="ml-auto text-sm text-muted-foreground" role="status">
                  {results.length === 1 ? "1 character" : `${results.length} characters`}
                </p>
              </div>
            </div>

            {results.length > 0 ? (
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {results.map((c) => (
                  <CharacterCard key={c.id} character={c} />
                ))}
              </ul>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed border-border p-10 text-center">
                <p className="font-display text-xl font-semibold uppercase">
                  {search.fav && favorites.length === 0 ? "No favourites yet" : "No striker found"}
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  {search.fav && favorites.length === 0
                    ? "Tap the heart on a character to save it here. Favourites are kept on this device only."
                    : "No character matches this search and these filters."}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 px-4 text-sm font-semibold text-accent transition-colors hover:bg-accent/20"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Show all characters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  allLabel?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        {label}
      </span>
      <span className="relative mt-1.5 block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none truncate rounded-lg border border-input bg-background pr-9 pl-3 text-sm text-foreground transition-colors hover:border-accent/60 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-hidden"
        >
          {allLabel ? <option value="">{allLabel}</option> : null}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </span>
    </label>
  );
}

function CharactersPending() {
  return (
    <div className="min-h-screen bg-background px-4 pt-28 sm:px-6">
      <p className="sr-only" role="status">
        Loading characters
      </p>
      <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <CharacterCardSkeleton key={i} />
        ))}
      </ul>
    </div>
  );
}
