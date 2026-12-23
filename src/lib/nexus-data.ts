import nagiPicture from "@/assets/characters/nagi.jpg.asset.json";
import chigiriPicture from "@/assets/characters/chigiri.jpg.asset.json";
import bachiraPicture from "@/assets/characters/bachira.jpg.asset.json";
import kaiserPicture from "@/assets/characters/kaiser.jpg.asset.json";
import shidouPicture from "@/assets/characters/shidou.jpg.asset.json";
import reoPicture from "@/assets/characters/reo.jpg.asset.json";
import nikoPicture from "@/assets/characters/niko.jpg.asset.json";
import karasuPicture from "@/assets/characters/karasu.jpg.asset.json";
import yukimiyaPicture from "@/assets/characters/yukimiya.jpg.asset.json";
import anriPicture from "@/assets/characters/anri.jpg.asset.json";
import barouPicture from "@/assets/characters/barou.jpg.asset.json";
import hioriPicture from "@/assets/characters/hiori.jpg.asset.json";
import isagiPicture from "@/assets/characters/isagi.jpg.asset.json";
import otoyaPicture from "@/assets/characters/otoya.jpg.asset.json";
import rinPicture from "@/assets/characters/rin.jpg.asset.json";
import saePicture from "@/assets/characters/sae.jpg.asset.json";
import sendouPicture from "@/assets/characters/sendou.jpg.asset.json";

// Content for the Blue Lock Nexus homepage. Unofficial fan project:
// every rating below is demonstration data, never an official statistic.

export type NexusCharacter = {
  id: string;
  name: string;
  position: string;
  team: string;
  trait: string;
  blurb: string;
  hue: number;
  featured: boolean;
  /** Demonstration rating; null for characters who are not ranked (staff). */
  demoRating: number | null;
  /** Picture supplied by the site owner; leave out until one arrives. */
  image?: string;
};

/** The first line-up, shown in the homepage gallery. */
const coreCharacters: NexusCharacter[] = [
  {
    id: "isagi",
    name: "Yoichi Isagi",
    position: "Forward",
    team: "Team Z",
    trait: "Spatial awareness",
    blurb: "The series' protagonist, a striker who reads the whole pitch to find where the goal will be born.",
    hue: 255,
    featured: true,
    demoRating: 94,
    image: isagiPicture.url,
  },
  {
    id: "rin",
    name: "Rin Itoshi",
    position: "Forward",
    team: "Blue Lock",
    trait: "Precision kicking",
    blurb: "Sae Itoshi's younger brother, a cold and complete striker who controls the flow of a match.",
    hue: 195,
    featured: true,
    demoRating: 95,
    image: rinPicture.url,
  },
  {
    id: "bachira",
    name: "Meguru Bachira",
    position: "Forward",
    team: "Team Z",
    trait: "Dribbling",
    blurb: "A free-spirited dribbler who plays alongside the 'monster' he feels inside him.",
    hue: 95,
    featured: true,
    demoRating: 91,
    image: bachiraPicture.url,
  },
  {
    id: "nagi",
    name: "Seishiro Nagi",
    position: "Forward",
    team: "Team V",
    trait: "Ball trapping",
    blurb: "A lazy genius whose first touch turns impossible passes into shots.",
    hue: 285,
    featured: true,
    demoRating: 92,
    image: nagiPicture.url,
  },
  {
    id: "barou",
    name: "Shoei Barou",
    position: "Forward",
    team: "Team X",
    trait: "Power shooting",
    blurb: "The self-proclaimed King, who treats every pitch as his own kingdom.",
    hue: 25,
    featured: true,
    demoRating: 91,
    image: barouPicture.url,
  },
  {
    id: "chigiri",
    name: "Hyoma Chigiri",
    position: "Forward",
    team: "Team Z",
    trait: "Explosive speed",
    blurb: "A sprinter who returned from a serious knee injury to run free again.",
    hue: 355,
    featured: true,
    demoRating: 89,
    image: chigiriPicture.url,
  },
  {
    id: "kunigami",
    name: "Rensuke Kunigami",
    position: "Forward",
    team: "Team Z",
    trait: "Long-range left foot",
    blurb: "A straightforward striker who dreams of becoming a football hero.",
    hue: 45,
    featured: false,
    demoRating: 88,
  },
  {
    id: "reo",
    name: "Reo Mikage",
    position: "Midfielder",
    team: "Team V",
    trait: "All-round ability",
    blurb: "The heir who brought Nagi into football and can do a bit of everything.",
    hue: 305,
    featured: false,
    demoRating: 88,
    image: reoPicture.url,
  },
  {
    id: "shidou",
    name: "Ryusei Shidou",
    position: "Forward",
    team: "Blue Lock",
    trait: "Penalty-area instinct",
    blurb: "A wild, acrobatic finisher who lives for the explosion of a goal.",
    hue: 335,
    featured: false,
    demoRating: 92,
    image: shidouPicture.url,
  },
  {
    id: "sae",
    name: "Sae Itoshi",
    position: "Midfielder",
    team: "Japan U-20",
    trait: "Playmaking",
    blurb: "Rin's older brother, a prodigy playmaker who made his name in Spain.",
    hue: 15,
    featured: false,
    demoRating: 96,
    image: saePicture.url,
  },
  {
    id: "aiku",
    name: "Oliver Aiku",
    position: "Defender",
    team: "Japan U-20",
    trait: "Defensive reading",
    blurb: "Captain of Japan U-20 and the wall the Blue Lock strikers must break.",
    hue: 150,
    featured: false,
    demoRating: 90,
  },
  {
    id: "kaiser",
    name: "Michael Kaiser",
    position: "Forward",
    team: "Bastard München",
    trait: "Kaiser Impact",
    blurb: "Bastard München's young star, with one of the fastest shooting swings in the story.",
    hue: 225,
    featured: false,
    demoRating: 96,
    image: kaiserPicture.url,
  },
  {
    id: "otoya",
    name: "Eita Otoya",
    position: "Forward",
    team: "Blue Lock",
    trait: "Stealth movement",
    blurb: "A ninja-like forward who slips behind defenders unnoticed.",
    hue: 150,
    featured: false,
    demoRating: 87,
    image: otoyaPicture.url,
  },
  {
    id: "hiori",
    name: "Yo Hiori",
    position: "Midfielder",
    team: "Bastard München",
    trait: "Passing vision",
    blurb: "A calm, technical player whose passes bring out the best in the striker he believes in.",
    hue: 215,
    featured: false,
    demoRating: 89,
    image: hioriPicture.url,
  },
  {
    id: "sendou",
    name: "Shuto Sendou",
    position: "Forward",
    team: "Japan U-20",
    trait: "Finishing",
    blurb: "Japan U-20's starting striker when the match against Blue Lock kicks off.",
    hue: 30,
    featured: false,
    demoRating: 84,
    image: sendouPicture.url,
  },
  {
    id: "niko",
    name: "Ikki Niko",
    position: "Forward",
    team: "Team Y",
    trait: "Game vision",
    blurb: "Team Y's quiet strategist, who reads the pitch much like Isagi does.",
    hue: 240,
    featured: false,
    demoRating: 86,
    image: nikoPicture.url,
  },
  {
    id: "karasu",
    name: "Tabito Karasu",
    position: "Forward",
    team: "Blue Lock",
    trait: "Game analysis",
    blurb: "A sharp analyst who finds the weakest point in an opponent and attacks it.",
    hue: 275,
    featured: false,
    demoRating: 89,
    image: karasuPicture.url,
  },
  {
    id: "yukimiya",
    name: "Kenyu Yukimiya",
    position: "Forward",
    team: "Bastard München",
    trait: "One-on-one dribbling",
    blurb: "A model turned striker who takes on any defender one-on-one.",
    hue: 40,
    featured: false,
    demoRating: 88,
    image: yukimiyaPicture.url,
  },
  {
    id: "anri",
    name: "Anri Teieri",
    position: "Staff",
    team: "Japan Football Union",
    trait: "Project management",
    blurb: "The Japan Football Union staff member who backs the Blue Lock project alongside Jinpachi Ego.",
    hue: 345,
    featured: false,
    demoRating: null,
    image: anriPicture.url,
  },
];

/** Added after the first line-up; no pictures supplied yet. */
const additionalCharacters: NexusCharacter[] = [
  {
    id: "ego",
    name: "Jinpachi Ego",
    position: "Staff",
    team: "Japan Football Union",
    trait: "Striker training",
    blurb: "The coach given full control of the Blue Lock project, set on creating the world's best striker.",
    hue: 200,
    featured: false,
    demoRating: null,
  },
  {
    id: "gagamaru",
    name: "Gin Gagamaru",
    position: "Goalkeeper",
    team: "Blue Lock",
    trait: "Spring-like body",
    blurb: "A Team Z forward with wild, spring-like movement who later takes over in goal for Blue Lock.",
    hue: 120,
    featured: false,
    demoRating: 86,
  },
  {
    id: "raichi",
    name: "Jingo Raichi",
    position: "Forward",
    team: "Team Z",
    trait: "Shooting technique",
    blurb: "A loud, aggressive Team Z player whose motto is 'sexy football'.",
    hue: 50,
    featured: false,
    demoRating: 84,
  },
  {
    id: "kuon",
    name: "Wataru Kuon",
    position: "Forward",
    team: "Team Z",
    trait: "Jumping power",
    blurb: "Team Z's organiser, who plans their tactics and wins the ball in the air.",
    hue: 170,
    featured: false,
    demoRating: 80,
  },
  {
    id: "igarashi",
    name: "Gurimu Igarashi",
    position: "Forward",
    team: "Team Z",
    trait: "Fighting spirit",
    blurb: "The son of a temple family, fighting to stay in Blue Lock so he does not have to inherit it.",
    hue: 70,
    featured: false,
    demoRating: 76,
  },
  {
    id: "imamura",
    name: "Yudai Imamura",
    position: "Forward",
    team: "Team Z",
    trait: "Speed and technique",
    blurb: "A talkative Team Z forward who relies on his speed and technique.",
    hue: 320,
    featured: false,
    demoRating: 78,
  },
  {
    id: "naruhaya",
    name: "Asahi Naruhaya",
    position: "Forward",
    team: "Team Z",
    trait: "Weapon unknown",
    blurb: "A small Team Z forward who plays to support his family.",
    hue: 265,
    featured: false,
    demoRating: 79,
  },
  {
    id: "iemon",
    name: "Okuhito Iemon",
    position: "Goalkeeper",
    team: "Team Z",
    trait: "All-round play",
    blurb: "The dependable Team Z member who agrees to play in goal for the team.",
    hue: 100,
    featured: false,
    demoRating: 77,
  },
  {
    id: "kira",
    name: "Ryosuke Kira",
    position: "Forward",
    team: "Team Z",
    trait: "Weapon unknown",
    blurb: "A highly rated young striker whom Isagi meets on the way to Blue Lock.",
    hue: 55,
    featured: false,
    demoRating: 75,
  },
  {
    id: "zantetsu",
    name: "Zantetsu Tsurugi",
    position: "Forward",
    team: "Team V",
    trait: "Acceleration",
    blurb: "Team V's third star next to Nagi and Reo, proud of his explosive first steps.",
    hue: 210,
    featured: false,
    demoRating: 85,
  },
  {
    id: "aryu",
    name: "Jyubei Aryu",
    position: "Forward",
    team: "Blue Lock",
    trait: "Aerial strength",
    blurb: "A very tall player who judges everything by how stylish it is.",
    hue: 290,
    featured: false,
    demoRating: 87,
  },
  {
    id: "tokimitsu",
    name: "Aoshi Tokimitsu",
    position: "Forward",
    team: "Blue Lock",
    trait: "Physique and stamina",
    blurb: "An anxious, self-doubting player with overwhelming strength and stamina.",
    hue: 235,
    featured: false,
    demoRating: 87,
  },
  {
    id: "nanase",
    name: "Nijiro Nanase",
    position: "Forward",
    team: "Blue Lock",
    trait: "Weapon unknown",
    blurb: "An earnest forward who tries out alongside Isagi and Rin in the third selection.",
    hue: 185,
    featured: false,
    demoRating: 83,
  },
  {
    id: "kurona",
    name: "Ranze Kurona",
    position: "Forward",
    team: "Bastard München",
    trait: "Weapon unknown",
    blurb: "A small forward who links up with Isagi at Bastard München.",
    hue: 350,
    featured: false,
    demoRating: 86,
  },
];

/** Every character in the database, each listed once. */
export const characters: NexusCharacter[] = [...coreCharacters, ...additionalCharacters];

export const featuredCharacters = coreCharacters.filter((c) => c.featured);

/** Homepage gallery: the featured strikers first, then the rest of the first line-up. */
export const galleryCharacters = [...featuredCharacters, ...coreCharacters.filter((c) => !c.featured)];

/** Database order: names A–Z. */
export const alphabeticalCharacters = [...characters].sort((a, b) => a.name.localeCompare(b.name));

/** Matches a search against a character's name, team, position and trait. */
export function searchCharacters(list: NexusCharacter[], query: string): NexusCharacter[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return list;
  return list.filter((c) => {
    const haystack = `${c.name} ${c.team} ${c.position} ${c.trait}`.toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

export type RankedCharacter = NexusCharacter & { demoRating: number };

/** Demo rankings: highest demonstration rating first, names A–Z on ties. Unrated characters are left out. */
export function rankByDemoRating(list: NexusCharacter[]): RankedCharacter[] {
  return list
    .filter((c): c is RankedCharacter => c.demoRating !== null)
    .sort((a, b) => b.demoRating - a.demoRating || a.name.localeCompare(b.name));
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export type NexusTeam = {
  id: string;
  name: string;
  stage: string;
  blurb: string;
  hue: number;
  /** Story arc this team belongs to, when it belongs to one. */
  arcId?: string;
};

export const teams: NexusTeam[] = [
  {
    id: "team-z",
    name: "Team Z",
    stage: "First Selection",
    blurb: "The lowest-ranked group of the first selection, and where Isagi's story begins.",
    hue: 255,
    arcId: "first-selection",
  },
  {
    id: "team-v",
    name: "Team V",
    stage: "First Selection",
    blurb: "The dominant side of Building 5, led by Nagi, Reo and Zantetsu.",
    hue: 285,
    arcId: "first-selection",
  },
  {
    id: "team-x",
    name: "Team X",
    stage: "First Selection",
    blurb: "Team Z's first opponents in the first selection, built around Barou.",
    hue: 25,
    arcId: "first-selection",
  },
  {
    id: "team-y",
    name: "Team Y",
    stage: "First Selection",
    blurb: "Niko's side in the first selection, and Team Z's second opponents.",
    hue: 240,
    arcId: "first-selection",
  },
  {
    id: "blue-lock",
    name: "Blue Lock",
    stage: "The project",
    blurb: "Players this database files under the Blue Lock project as a whole rather than under one team.",
    hue: 205,
  },
  {
    id: "japan-u20",
    name: "Japan U-20",
    stage: "U-20 Match",
    blurb: "The national youth side that faces the Blue Lock Eleven, with Aiku in defence and Sae in midfield.",
    hue: 15,
    arcId: "u20",
  },
  {
    id: "bastard-munchen",
    name: "Bastard München",
    stage: "Neo Egoist League",
    blurb: "The German club of the Neo Egoist League, built on rational football under Noel Noa.",
    hue: 225,
    arcId: "neo-egoist-league",
  },
  {
    id: "manshine-city",
    name: "Manshine City",
    stage: "Neo Egoist League",
    blurb: "The English club of the Neo Egoist League, focused on peak physical ability.",
    hue: 195,
    arcId: "neo-egoist-league",
  },
  {
    id: "pxg",
    name: "Paris X Gen",
    stage: "Neo Egoist League",
    blurb: "The French club of the Neo Egoist League, led by master striker Julian Loki.",
    hue: 335,
    arcId: "neo-egoist-league",
  },
];

export type Flashcard = { id: string; category: string; question: string; answer: string };

export const flashcards: Flashcard[] = [
  {
    id: "king",
    category: "Characters",
    question: "Which striker calls himself the King of the pitch?",
    answer: "Shoei Barou",
  },
  {
    id: "project",
    category: "Story",
    question: "Who designed and runs the Blue Lock project?",
    answer: "Jinpachi Ego",
  },
  {
    id: "brothers",
    category: "Characters",
    question: "Who is Rin Itoshi's older brother?",
    answer: "Sae Itoshi",
  },
  {
    id: "count",
    category: "Story",
    question: "How many forwards are gathered at the start of Blue Lock?",
    answer: "300",
  },
];

export type StoryArc = { id: string; order: string; name: string; summary: string };

export const storyArcs: StoryArc[] = [
  {
    id: "first-selection",
    order: "01",
    name: "First Selection",
    summary:
      "Three hundred forwards enter Blue Lock and are split into teams that play a round-robin. Team Z, the lowest-ranked group, has to learn what a striker's 'weapon' is to survive.",
  },
  {
    id: "second-selection",
    order: "02",
    name: "Second Selection",
    summary:
      "Players clear solo stages, then form small teams for matches where the winners take a player from the losers. Rivalries and new partnerships reshape everyone.",
  },
  {
    id: "third-selection",
    order: "03",
    name: "Third Selection",
    summary:
      "The remaining players try out around the top-ranked strikers to earn a place in the Blue Lock Eleven.",
  },
  {
    id: "u20",
    order: "04",
    name: "U-20 Match",
    summary:
      "The Blue Lock Eleven plays Japan's U-20 national team in a match that decides whether the project continues.",
  },
  {
    id: "neo-egoist-league",
    order: "05",
    name: "Neo Egoist League",
    summary:
      "The strikers join clubs modelled on Europe's top leagues and compete for auction value and a place in the Japan squad.",
  },
];

/** Pages that have their own address. Add a path here once its page exists. */
export type ModuleRoute = "/" | "/characters";

/** A menu entry: a module page once it has one, otherwise a section of the homepage. */
export type NavItem = { label: string; hash: string } | { label: string; to: ModuleRoute };

export const navItems: NavItem[] = [
  { label: "Home", hash: "home" },
  { label: "Characters", to: "/characters" },
  { label: "Teams", hash: "teams" },
  { label: "Rankings", hash: "rankings" },
  { label: "Flashcards", hash: "flashcards" },
  { label: "Story", hash: "story" },
  { label: "PWC", hash: "pwc" },
  { label: "Quiz", hash: "quiz" },
];
