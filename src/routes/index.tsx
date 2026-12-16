import { createFileRoute } from "@tanstack/react-router";

import { CharacterSearch } from "@/components/nexus/character-search";
import { FeaturedCharacters } from "@/components/nexus/featured-characters";
import { Flashcards } from "@/components/nexus/flashcards";
import { Hero } from "@/components/nexus/hero";
import { PwcSection, QuizTeaser } from "@/components/nexus/pwc-quiz";
import { Rankings } from "@/components/nexus/rankings";
import { SiteFooter } from "@/components/nexus/site-footer";
import { SiteHeader } from "@/components/nexus/site-header";
import { StoryExplorer } from "@/components/nexus/story";
import { Teams } from "@/components/nexus/teams";

const title = "Blue Lock Nexus — Unofficial Blue Lock Fan Encyclopedia";
const description =
  "Unlock your ego. Discover every striker. An unofficial fan encyclopedia of Blue Lock characters, teams, rankings, flashcards and story arcs.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <FeaturedCharacters />
        <CharacterSearch />
        <Teams />
        <Rankings />
        <Flashcards />
        <StoryExplorer />
        <PwcSection />
        <QuizTeaser />
      </main>
      <SiteFooter />
    </div>
  );
}
