import { BookOpen, Gamepad2, ShieldCheck, Sparkles } from "lucide-react";

import { PhaseBadge, Section, SectionHeading } from "./section";

const pwcPoints = [
  {
    icon: Gamepad2,
    title: "What PWC is",
    body: "Blue Lock: Project World Champion is the officially licensed mobile game where you train your own striker inside Blue Lock.",
  },
  {
    icon: BookOpen,
    title: "What the Nexus will add",
    body: "Plain-language fan guides to help you understand the game. This section is being prepared for a later phase.",
  },
  {
    icon: ShieldCheck,
    title: "What you won't find here",
    body: "No copied game artwork and no made-up game data. Anything that isn't confirmed will be clearly marked.",
  },
];

export function PwcSection() {
  return (
    <Section id="pwc">
      <SectionHeading
        eyebrow="PWC game hub"
        title="Project World Champion"
        description="A home for fan guides to the mobile game. Blue Lock Nexus is not affiliated with the game or its publisher."
      />
      <ul className="grid gap-3 sm:gap-5 md:grid-cols-3">
        {pwcPoints.map((p) => (
          <li
            key={p.title}
            className="nexus-reveal bg-gradient-card rounded-xl border border-border p-5 sm:p-6"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-accent">
              <p.icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold tracking-wide uppercase">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function QuizTeaser() {
  return (
    <Section id="quiz" className="pt-0 sm:pt-0">
      <div className="nexus-reveal shadow-glow relative overflow-hidden rounded-2xl border border-accent/40 bg-card p-6 sm:p-10">
        <div aria-hidden="true" className="bg-grid-nexus absolute inset-0 opacity-60" />
        <div className="relative grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              <Sparkles className="size-4" aria-hidden="true" /> Quiz
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight uppercase sm:text-4xl">
              Which striker are you?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Quizzes to test your Blue Lock knowledge and find your striker match are on the way.
              Warm up with the flashcards in the meantime.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <PhaseBadge>Quiz arrives in a later phase</PhaseBadge>
            <a
              href="#flashcards"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-accent/50 px-5 font-display text-sm font-bold tracking-[0.14em] uppercase transition-colors hover:bg-accent/10"
            >
              Try the flashcards
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
