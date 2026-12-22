import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import {
  CharacterChips,
  PreviousNext,
  RelatedCharacters,
} from "@/components/nexus/profile/character-links";
import { BackToDatabase, ProfileHero } from "@/components/nexus/profile/profile-hero";
import {
  BulletList,
  ChipList,
  FactGrid,
  InfoCard,
  ProfileSection,
  StatTile,
  Unknown,
} from "@/components/nexus/profile/profile-parts";
import { SiteFooter } from "@/components/nexus/site-footer";
import { SiteHeader } from "@/components/nexus/site-header";
import { relatedCharacters, teammatesOf } from "@/lib/character-directory";
import { getProfile } from "@/lib/character-profiles";
import { alphabeticalCharacters, characters, rankByDemoRating } from "@/lib/nexus-data";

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

const sectionLinks = [
  { id: "basics", label: "Basics" },
  { id: "football", label: "Football" },
  { id: "story", label: "Story" },
  { id: "relationships", label: "Relationships" },
  { id: "career", label: "Career" },
  { id: "related", label: "Related" },
] as const;

function CharacterProfilePage() {
  const { character: c } = Route.useLoaderData();
  const p = getProfile(c.id);
  const index = alphabeticalCharacters.findIndex((g) => g.id === c.id);
  const previous = index > 0 ? alphabeticalCharacters[index - 1] : undefined;
  const next = index >= 0 ? alphabeticalCharacters[index + 1] : undefined;

  const byId = (id: string) => characters.find((o) => o.id === id);
  const rivals = (p.rivals ?? []).flatMap((id) => {
    const character = byId(id);
    return character ? [{ character }] : [];
  });
  const relationships = (p.relationships ?? []).flatMap((r) => {
    const character = byId(r.id);
    return character ? [{ character, note: r.note }] : [];
  });
  const teammates = teammatesOf(c, characters).map((character) => ({ character }));
  const related = relatedCharacters(c, characters);

  const ranked = rankByDemoRating(characters);
  const demoRank = ranked.findIndex((r) => r.id === c.id) + 1;

  return (
    <Shell>
      <BackToDatabase />
      <ProfileHero character={c} profile={p} />

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile
          label="Height"
          value={p.heightCm ? `${p.heightCm} cm` : <Unknown />}
          source="canon"
        />
        <StatTile label="Birthday" value={p.birthday ?? <Unknown />} source="canon" />
        <StatTile
          label="Nexus rating"
          value={c.demoRating ?? "—"}
          note={c.demoRating === null ? "Staff are not rated." : "Sample number, not official."}
          source="fan"
        />
        <StatTile
          label="Nexus rank"
          value={demoRank > 0 ? `#${demoRank}` : "—"}
          note={demoRank > 0 ? `Of ${ranked.length} in the demo rankings.` : "Staff are not ranked."}
          source="fan"
        />
      </div>

      <nav
        aria-label="Profile sections"
        className="sticky top-16 z-20 -mx-4 mt-6 overflow-x-auto border-y border-border bg-background/85 px-4 py-2 backdrop-blur-md sm:mx-0 sm:rounded-full sm:border sm:px-2"
      >
        <ul className="flex w-max gap-1">
          {sectionLinks.map((s) => (
            <li key={s.id}>
              <Link
                to="/characters/$characterId"
                params={{ characterId: c.id }}
                hash={s.id}
                className="font-display inline-flex h-9 items-center rounded-full px-3.5 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:bg-accent/10 hover:text-accent"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ProfileSection id="basics" index="01" title="Basic information">
        <InfoCard title="Profile facts" source="canon" wide>
          <FactGrid
            facts={[
              { label: "Birthday", value: p.birthday },
              { label: "Age", value: p.age },
              { label: "Height", value: p.heightCm ? `${p.heightCm} cm` : undefined },
              { label: "Nationality", value: p.nationality },
              { label: "Dominant foot", value: p.dominantFoot },
              { label: "Position", value: c.position },
            ]}
          />
        </InfoCard>
      </ProfileSection>

      <ProfileSection id="football" index="02" title="Football profile">
        <InfoCard title="Main weapon" source="canon">
          <p className="font-display text-xl font-bold text-accent uppercase">{c.trait}</p>
        </InfoCard>
        <InfoCard title="Abilities" source="canon">
          <ChipList items={p.abilities} />
        </InfoCard>
        <InfoCard title="Playing style" source="summary" wide>
          {p.playingStyle ?? <Unknown />}
        </InfoCard>
        <InfoCard title="Strengths" source="summary">
          <BulletList items={p.strengths} />
        </InfoCard>
        <InfoCard title="Weaknesses" source="summary">
          <BulletList items={p.weaknesses} />
        </InfoCard>
        <InfoCard title="Special skills" source="canon" wide>
          <ChipList items={p.specialSkills} />
        </InfoCard>
      </ProfileSection>

      <ProfileSection id="story" index="03" title="Personality and story">
        <InfoCard title="Personality" source="summary">
          {p.personality ?? <Unknown />}
        </InfoCard>
        <InfoCard title="Background" source="summary">
          {p.biography ?? c.blurb}
        </InfoCard>
        <InfoCard title="Character development" source="summary">
          {p.development ?? <Unknown />}
        </InfoCard>
        <InfoCard title="Important story moments" source="summary">
          <BulletList items={p.storyMoments} />
        </InfoCard>
      </ProfileSection>

      <ProfileSection id="relationships" index="04" title="Relationships">
        <InfoCard title="Rivals" source="canon">
          <CharacterChips people={rivals} />
        </InfoCard>
        <InfoCard title="Important relationships" source="canon">
          <CharacterChips people={relationships} />
        </InfoCard>
        <InfoCard title="Teammates" source="fan" wide>
          {teammates.length > 0 ? (
            <>
              <div className="sm:max-w-md">
                <CharacterChips people={teammates} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Characters this database lists under {c.team}. Not a full official squad list.
              </p>
            </>
          ) : (
            <Unknown />
          )}
        </InfoCard>
      </ProfileSection>

      <ProfileSection id="career" index="05" title="Career and history">
        <InfoCard title="Teams" source="canon">
          <BulletList items={p.teamHistory} />
          <p className="mt-3 text-sm text-muted-foreground">
            Listed in this database under {c.team}.
          </p>
        </InfoCard>
        <InfoCard title="Matches" source="canon">
          <BulletList items={p.matches} />
        </InfoCard>
        <InfoCard title="Ranking history" source="canon">
          <BulletList
            items={
              p.rankingHistory ?? (p.canonRanking ? [p.canonRanking] : undefined)
            }
          />
          <p className="mt-3 text-sm text-muted-foreground">
            The Nexus rating and rank above are fan-made demo data, not rankings from the story.
          </p>
        </InfoCard>
        <InfoCard title="Voice actor (Japanese)" source="canon">
          {p.voiceActor ?? <Unknown />}
        </InfoCard>
        <InfoCard title="Anime appearances" source="canon">
          <BulletList items={nonEmpty(p.appearances?.filter((a) => !isManga(a)))} />
        </InfoCard>
        <InfoCard title="Manga appearances" source="canon">
          <BulletList items={nonEmpty(p.appearances?.filter(isManga))} />
        </InfoCard>
        <InfoCard title="PWC information" source="canon" wide>
          {p.pwc ? (
            <>
              <p>{p.pwc}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Cards and in-game stats: <Unknown />
              </p>
            </>
          ) : (
            <Unknown />
          )}
        </InfoCard>
      </ProfileSection>

      <section id="related" aria-labelledby="related-title" className="scroll-mt-36 pt-12 sm:pt-16">
        <div className="nexus-reveal grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-3 sm:gap-4">
          <span className="font-display text-sm font-semibold text-accent tabular-nums">06</span>
          <h2 id="related-title" className="text-xl font-bold tracking-wide uppercase sm:text-2xl">
            Related characters
          </h2>
          <span className="h-px bg-linear-to-r from-accent/70 to-transparent" aria-hidden="true" />
        </div>
        <div className="mt-5 sm:mt-6">
          <RelatedCharacters related={related} />
        </div>
      </section>

      <div className="mt-12 space-y-5 border-t border-border pt-8">
        <PreviousNext previous={previous} next={next} />
        <BackToDatabase />
      </div>
    </Shell>
  );
}

function isManga(appearance: string) {
  return appearance.toLowerCase().includes("manga");
}

function nonEmpty(items: string[] | undefined) {
  return items?.length ? items : undefined;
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
          <BackToDatabase />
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
