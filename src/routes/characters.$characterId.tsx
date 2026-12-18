import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { FavoriteButton } from "@/components/nexus/favorite-button";
import { Portrait } from "@/components/nexus/portrait";
import { SiteFooter } from "@/components/nexus/site-footer";
import { SiteHeader } from "@/components/nexus/site-header";
import { SourceBadge, type SourceKind } from "@/components/nexus/source-badge";
import { getProfile } from "@/lib/character-profiles";
import { characters, galleryCharacters } from "@/lib/nexus-data";

export const Route = createFileRoute("/characters/$characterId")({
  loader: ({ params }) => {
    const character = characters.find((c) => c.id === params.characterId);
    if (!character) throw notFound();
    return { character };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Character — Blue Lock Nexus" }, { name: "robots", content: "noindex" }],
      };
    }
    const c = loaderData.character;
    const title = `${c.name} — Character Profile | Blue Lock Nexus`;
    const description = `${c.name}: ${c.position}, ${c.team}. ${c.blurb}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: CharacterProfilePage,
  pendingComponent: ProfilePending,
  notFoundComponent: ProfileNotFound,
  errorComponent: ProfileError,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main className="px-4 pt-24 pb-16 sm:px-6 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

function BackLink() {
  return (
    <Link
      to="/characters"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      All characters
    </Link>
  );
}

function Missing() {
  return <span className="text-muted-foreground/70 italic">Not yet added</span>;
}

function ProfileSection({
  title,
  source,
  children,
}: {
  title: string;
  source: SourceKind;
  children: ReactNode;
}) {
  return (
    <section className="nexus-reveal rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h2 className="truncate text-lg font-bold tracking-wide uppercase">{title}</h2>
        <SourceBadge kind={source} />
      </div>
      <div className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">{children}</div>
    </section>
  );
}

function CharacterLink({ id }: { id: string }) {
  const other = characters.find((c) => c.id === id);
  if (!other) return null;
  return (
    <Link
      to="/characters/$characterId"
      params={{ characterId: other.id }}
      className="font-semibold text-accent underline-offset-4 hover:underline"
    >
      {other.name}
    </Link>
  );
}

function CharacterProfilePage() {
  const { character: c } = Route.useLoaderData();
  const p = getProfile(c.id);
  const index = galleryCharacters.findIndex((g) => g.id === c.id);
  const previous = index > 0 ? galleryCharacters[index - 1] : undefined;
  const next = index >= 0 ? galleryCharacters[index + 1] : undefined;

  const facts: { label: string; value: string | undefined; lang?: string }[] = [
    { label: "Name", value: c.name },
    { label: "Japanese name", value: p.japaneseName, lang: "ja" },
    { label: "Nickname", value: p.nickname },
    { label: "Age", value: p.age },
    { label: "Birthday", value: p.birthday },
    { label: "Height", value: p.heightCm ? `${p.heightCm} cm` : undefined },
    { label: "Nationality", value: p.nationality },
    { label: "Position", value: c.position },
    { label: "Team", value: c.team },
    { label: "Weapon", value: c.trait },
    { label: "Voice actor (Japanese)", value: p.voiceActor },
  ];

  return (
    <Shell>
      <BackLink />

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
        <div className="nexus-rise lg:sticky lg:top-24 lg:self-start">
          <Portrait
            character={c}
            slotLabel
            priority
            className="shadow-glow aspect-square w-full rounded-2xl border border-border text-5xl"
          />
          <div className="mt-4 rounded-2xl border border-border bg-card p-5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <p className="font-display text-sm font-semibold tracking-[0.18em] uppercase">
                Nexus rating
              </p>
              <SourceBadge kind="fan" />
            </div>
            {c.demoRating === null ? (
              <p className="mt-3 text-sm text-muted-foreground">Not rated: staff are not ranked.</p>
            ) : (
              <>
                <p className="mt-2 font-display text-4xl font-bold tabular-nums">{c.demoRating}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
                  <div
                    className="bg-gradient-nexus h-full rounded-full"
                    style={{ width: `${c.demoRating}%` }}
                  />
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  A sample number made up for this site. Not an official statistic.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="min-w-0 space-y-5">
          <header className="nexus-rise">
            <p className="font-display text-xs font-semibold tracking-[0.3em] text-accent uppercase">
              {p.category}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-balance uppercase sm:text-5xl">
              {c.name}
            </h1>
            {p.japaneseName ? (
              <p lang="ja" className="mt-1 text-lg text-muted-foreground">
                {p.japaneseName}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[c.position, c.team, c.trait].map((chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-semibold tracking-wide uppercase"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="mt-5">
              <FavoriteButton characterId={c.id} characterName={c.name} withLabel />
            </div>
          </header>

          <ProfileSection title="Profile" source="canon">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-border pb-3">
                  <dt className="font-display text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-1 font-medium" {...(f.lang && f.value ? { lang: f.lang } : {})}>
                    {f.value ?? <Missing />}
                  </dd>
                </div>
              ))}
            </dl>
          </ProfileSection>

          <ProfileSection title="Abilities" source="canon">
            {p.abilities?.length ? (
              <ul className="flex flex-wrap gap-2">
                {p.abilities.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            ) : (
              <Missing />
            )}
          </ProfileSection>

          <ProfileSection title="Playing style" source="summary">
            {p.playingStyle ?? <Missing />}
          </ProfileSection>

          <ProfileSection title="Personality" source="summary">
            {p.personality ?? <Missing />}
          </ProfileSection>

          <ProfileSection title="Biography" source="summary">
            {p.biography ?? c.blurb}
          </ProfileSection>

          <ProfileSection title="Rivals" source="canon">
            {p.rivals?.length ? (
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {p.rivals.map((id) => (
                  <li key={id}>
                    <CharacterLink id={id} />
                  </li>
                ))}
              </ul>
            ) : (
              <Missing />
            )}
          </ProfileSection>

          <ProfileSection title="Relationships" source="canon">
            {p.relationships?.length ? (
              <ul className="space-y-2">
                {p.relationships.map((r) => (
                  <li key={r.id}>
                    <CharacterLink id={r.id} />
                    <span className="text-muted-foreground"> — {r.note}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <Missing />
            )}
          </ProfileSection>

          <ProfileSection title="Rankings" source="canon">
            <p>
              <span className="text-muted-foreground">Ranking in the story: </span>
              {p.canonRanking ?? <Missing />}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              The Nexus rating beside the picture is fan-made demo data, not a ranking from the
              story.
            </p>
          </ProfileSection>

          <ProfileSection title="Anime and manga appearances" source="canon">
            {p.appearances?.length ? (
              <>
                <ul className="list-disc space-y-1 pl-5">
                  {p.appearances.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-muted-foreground">
                  Only appearances checked so far are listed, so this may be incomplete.
                </p>
              </>
            ) : (
              <Missing />
            )}
          </ProfileSection>

          <ProfileSection title="PWC information" source="canon">
            {p.pwc ? (
              <>
                <p>{p.pwc}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Cards and in-game stats: <Missing />
                </p>
              </>
            ) : (
              <Missing />
            )}
          </ProfileSection>

          <nav aria-label="More characters" className="grid grid-cols-2 gap-3 pt-2">
            {previous ? (
              <Link
                to="/characters/$characterId"
                params={{ characterId: previous.id }}
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/60"
              >
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
                </span>
                <span className="mt-1 block truncate font-display text-sm font-semibold uppercase">
                  {previous.name}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to="/characters/$characterId"
                params={{ characterId: next.id }}
                className="rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-accent/60"
              >
                <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  Next <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 block truncate font-display text-sm font-semibold uppercase">
                  {next.name}
                </span>
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </Shell>
  );
}

function ProfilePending() {
  return (
    <div className="min-h-screen bg-background px-4 pt-28 sm:px-6">
      <p className="sr-only" role="status">
        Loading character
      </p>
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="aspect-square animate-pulse rounded-2xl bg-secondary" />
        <div className="space-y-4">
          <div className="h-10 w-2/3 animate-pulse rounded-md bg-secondary" />
          <div className="h-64 animate-pulse rounded-2xl bg-secondary" />
        </div>
      </div>
    </div>
  );
}

function ProfileNotFound() {
  const { characterId } = Route.useParams();
  return (
    <Shell>
      <div className="rounded-2xl border border-dashed border-border p-10 text-center">
        <h1 className="text-2xl font-bold uppercase">Character not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          There is no character filed under “{characterId}” yet.
        </p>
        <div className="mt-5">
          <BackLink />
        </div>
      </div>
    </Shell>
  );
}

function ProfileError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Shell>
      <div className="rounded-2xl border border-dashed border-border p-10 text-center">
        <h1 className="text-2xl font-bold uppercase">This profile didn't load</h1>
        <button
          type="button"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
          className="mt-5 inline-flex h-10 items-center rounded-lg border border-accent/50 bg-accent/10 px-4 text-sm font-semibold text-accent"
        >
          Try again
        </button>
      </div>
    </Shell>
  );
}
