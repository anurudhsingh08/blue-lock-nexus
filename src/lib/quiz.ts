// Quiz rules. The knowledge quiz asks only about facts recorded in the database;
// the striker quiz is fan-made fun and says so on the page.
import { getProfile } from "./character-profiles";
import { shuffled } from "./flashcard-decks";
import { characters, type NexusCharacter } from "./nexus-data";

export type QuizQuestion = { id: string; prompt: string; options: string[]; answer: string };

type Fact = { id: string; prompt: string; answer: string; pool: string[] };

function knowledgeFacts(list: NexusCharacter[]): Fact[] {
  const withProfile = list.map((c) => ({ c, p: getProfile(c.id) }));
  const actors = [...new Set(withProfile.flatMap(({ p }) => (p.voiceActor ? [p.voiceActor] : [])))];
  const named = withProfile.filter(({ p }) => p.japaneseName).map(({ c }) => c.name);
  const born = withProfile.filter(({ p }) => p.birthday);
  const heights = [
    ...new Set(withProfile.flatMap(({ p }) => (p.heightCm ? [`${p.heightCm} cm`] : []))),
  ];

  return withProfile.flatMap(({ c, p }) => {
    const facts: Fact[] = [];
    if (p.voiceActor) {
      facts.push({
        id: `voice:${c.id}`,
        prompt: `Who is the Japanese voice actor of ${c.name}?`,
        answer: p.voiceActor,
        pool: actors,
      });
    }
    if (p.japaneseName) {
      facts.push({
        id: `name:${c.id}`,
        prompt: `Which character's name is written ${p.japaneseName}?`,
        answer: c.name,
        pool: named,
      });
    }
    if (p.birthday) {
      facts.push({
        id: `birthday:${c.id}`,
        prompt: `Whose birthday is ${p.birthday}?`,
        answer: c.name,
        // Leave out anyone who shares the birthday, so only one option is right.
        pool: born.filter((o) => o.p.birthday !== p.birthday).map((o) => o.c.name),
      });
    }
    if (p.heightCm) {
      facts.push({
        id: `height:${c.id}`,
        prompt: `How tall is ${c.name}?`,
        answer: `${p.heightCm} cm`,
        pool: heights,
      });
    }
    return facts;
  });
}

/** Builds a multiple-choice quiz: each question has one right answer among four options. */
export function buildKnowledgeQuiz(
  rand: () => number,
  count = 10,
  list: NexusCharacter[] = characters,
): QuizQuestion[] {
  return shuffled(knowledgeFacts(list), rand)
    .slice(0, count)
    .map((fact) => {
      const wrong = shuffled(
        fact.pool.filter((o) => o !== fact.answer),
        rand,
      ).slice(0, 3);
      return {
        id: fact.id,
        prompt: fact.prompt,
        answer: fact.answer,
        options: shuffled([fact.answer, ...wrong], rand),
      };
    });
}

/** One point for each question answered correctly. */
export function scoreQuiz(questions: QuizQuestion[], answers: Record<string, string>): number {
  return questions.filter((q) => answers[q.id] === q.answer).length;
}

export type StrikerOption = { label: string; points: Record<string, number> };
export type StrikerQuestion = { id: string; prompt: string; options: StrikerOption[] };

/** Fan-made personality quiz. Ties go to whoever comes first in this order. */
export const strikerOrder = ["isagi", "bachira", "nagi", "barou", "chigiri", "rin"] as const;

export const strikerQuestions: StrikerQuestion[] = [
  {
    id: "ball",
    prompt: "The ball reaches you just outside the box. What do you do?",
    options: [
      { label: "Find the one spot nobody else has seen and shoot first time", points: { isagi: 2 } },
      { label: "Dribble at the nearest defender, just to see what happens", points: { bachira: 2 } },
      { label: "Kill it dead with one touch, then decide", points: { nagi: 2 } },
      { label: "Take it yourself. It was always your ball", points: { barou: 2 } },
    ],
  },
  {
    id: "training",
    prompt: "How do you feel about training?",
    options: [
      { label: "Sprints. More sprints. Nobody catches me", points: { chigiri: 2 } },
      { label: "Every repetition has to be perfect", points: { rin: 2 } },
      { label: "It's a hassle, but I'm oddly good at it", points: { nagi: 2 } },
      { label: "I study everyone else and steal what works", points: { isagi: 2 } },
    ],
  },
  {
    id: "team",
    prompt: "Your team is losing at half-time. You…",
    options: [
      { label: "Tell everyone to give you the ball", points: { barou: 2 } },
      { label: "Stay cold and take control of the tempo", points: { rin: 2 } },
      { label: "Laugh. This is where it gets fun", points: { bachira: 2 } },
      { label: "Rethink where the goal will come from", points: { isagi: 2 } },
    ],
  },
  {
    id: "strength",
    prompt: "Which sounds most like your strength?",
    options: [
      { label: "Raw speed", points: { chigiri: 2 } },
      { label: "A first touch that makes hard things look easy", points: { nagi: 2 } },
      { label: "Precision", points: { rin: 2 } },
      { label: "Creativity nobody can predict", points: { bachira: 2 } },
    ],
  },
  {
    id: "setback",
    prompt: "After a painful setback, you…",
    options: [
      { label: "Come back and run free again", points: { chigiri: 2 } },
      { label: "Refuse to bow to anyone and score anyway", points: { barou: 2 } },
      { label: "Rebuild yourself piece by piece", points: { isagi: 1, rin: 1 } },
      { label: "Trust the feeling inside you", points: { bachira: 1, nagi: 1 } },
    ],
  },
];

/** The striker with the most points from the chosen options (one option index per question). */
export function strikerResult(choices: readonly number[]): string {
  const totals = new Map<string, number>();
  strikerQuestions.forEach((question, i) => {
    const option = question.options[choices[i] ?? -1];
    for (const [id, points] of Object.entries(option?.points ?? {})) {
      totals.set(id, (totals.get(id) ?? 0) + points);
    }
  });
  let best: string = strikerOrder[0];
  for (const id of strikerOrder) {
    if ((totals.get(id) ?? 0) > (totals.get(best) ?? 0)) best = id;
  }
  return best;
}
