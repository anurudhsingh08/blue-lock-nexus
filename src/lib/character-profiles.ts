// Encyclopedia details for each character, keyed by the id used in nexus-data.ts.
// Only facts checked against official sources are filled in; anything left out
// shows as "Unknown" on the profile page. Never guess a value here.

export type CharacterCategory =
  | "Blue Lock player"
  | "Japan U-20 player"
  | "World player"
  | "Staff";

export type CharacterRelationship = { id: string; note: string };

export type CharacterProfile = {
  /** Site grouping used by the database filters (fan-made label). */
  category: CharacterCategory;
  japaneseName?: string;
  nickname?: string;
  age?: string;
  /** Month and day, as printed in official profiles. */
  birthday?: string;
  heightCm?: number;
  nationality?: string;
  abilities?: string[];
  /** Fan-written summaries of what the story shows. */
  playingStyle?: string;
  personality?: string;
  biography?: string;
  /** Character ids. */
  rivals?: string[];
  relationships?: CharacterRelationship[];
  canonRanking?: string;
  appearances?: string[];
  /** Japanese voice actor in the TV anime. */
  voiceActor?: string;
  pwc?: string;
  /** Rank out of 300 on entering Blue Lock, as shown in the story. */
  entryRank?: number;
  /** Where the character stands in the story (for example active or eliminated). */
  status?: string;
  dominantFoot?: string;
  strengths?: string[];
  weaknesses?: string[];
  specialSkills?: string[];
  /** Fan-written summary of how the character changes. */
  development?: string;
  storyMoments?: string[];
  /** Teams played for, in story order. */
  teamHistory?: string[];
  matches?: string[];
  rankingHistory?: string[];
};

const MANGA = "Blue Lock (manga)";
const SEASON_1 = "Blue Lock (TV anime, season 1)";
const SEASON_2 = "Blue Lock vs. U-20 Japan (TV anime, season 2)";
const EPISODE_NAGI = "Blue Lock: Episode Nagi (film)";
const NEL_ANIME = "Blue Lock: Neo Egoist League (TV anime, listed in the official cast)";
const PWC_ROSTER =
  "Listed in the character roster on the official Blue Lock: Project World Champion website.";

const profiles: Record<string, CharacterProfile> = {
  isagi: {
    category: "Blue Lock player",
    entryRank: 299,
    teamHistory: ["Team Z (First Selection)", "Blue Lock Eleven (U-20 match)", "Bastard München (Neo Egoist League)"],
    matches: ["Blue Lock Eleven vs Japan U-20"],
    rankingHistory: ["Ranked 299th of 300 on entering Blue Lock"],
    development:
      "Starts as a forward who passes when he could shoot, and grows into an egoist who hunts the goal himself.",
    storyMoments: [
      "Passes instead of shooting in his prefectural final.",
      "Enters Blue Lock among the lowest-ranked forwards and is placed in Team Z.",
      "Discovers his spatial awareness and direct shot with Team Z.",
      "Scores the deciding goal against Japan U-20.",
    ],
    japaneseName: "潔 世一",
    age: "16 at the start of the story",
    birthday: "April 1",
    heightCm: 175,
    nationality: "Japan",
    abilities: ["Spatial awareness", "Direct shot"],
    playingStyle:
      "Reads where every player on the pitch is to find the spot where a goal will open up, then finishes first time.",
    personality:
      "Kind and considerate off the pitch, but more and more egoistic and outspoken once a match is on.",
    biography:
      "An unknown high-school forward who passed instead of shooting in his prefectural final. He enters Blue Lock among the lowest-ranked of the 300 forwards, discovers his spatial awareness and direct shot with Team Z, and scores the deciding goal against Japan U-20.",
    rivals: ["rin", "kaiser", "barou"],
    relationships: [{ id: "bachira", note: "First friend and partner in Blue Lock" }],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Kazuki Ura",
    pwc: PWC_ROSTER,
  },
  rin: {
    category: "Blue Lock player",
    matches: ["Blue Lock Eleven vs Japan U-20"],
    japaneseName: "糸師 凛",
    birthday: "September 9",
    heightCm: 186,
    nationality: "Japan",
    abilities: ["Precision kicking"],
    playingStyle: "Controls the flow of a match with accurate kicking and cool decisions.",
    personality: "Cold, serious and fiercely competitive.",
    rivals: ["isagi", "shidou"],
    relationships: [{ id: "sae", note: "Older brother" }],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Kouki Uchiyama",
    pwc: PWC_ROSTER,
  },
  bachira: {
    category: "Blue Lock player",
    entryRank: 290,
    teamHistory: ["Team Z (First Selection)"],
    storyMoments: [
      "Isolated by football as a child, he imagines a 'monster' to play alongside.",
      "Meets Isagi in Team Z, who becomes his partner.",
    ],
    japaneseName: "蜂楽 廻",
    birthday: "August 8",
    heightCm: 176,
    nationality: "Japan",
    abilities: ["Dribbling"],
    playingStyle: "Beats defenders with creative, unpredictable dribbling.",
    personality: "Cheerful and free-spirited.",
    biography:
      "A dribbler assigned to Team Z together with Isagi, who becomes his partner. Football left him isolated as a child, so he imagined a 'monster' to play alongside, and he still follows its voice on the pitch.",
    relationships: [{ id: "isagi", note: "Close friend and partner from Team Z" }],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Tasuku Kaito",
    pwc: PWC_ROSTER,
  },
  nagi: {
    category: "Blue Lock player",
    entryRank: 251,
    teamHistory: ["Team V (First Selection)"],
    japaneseName: "凪 誠士郎",
    birthday: "May 6",
    heightCm: 190,
    nationality: "Japan",
    abilities: ["Ball trapping"],
    playingStyle: "Kills any pass dead with his first touch and turns it straight into a shot.",
    personality: "Laid-back and easily bored; most things are a hassle to him.",
    rivals: ["isagi"],
    relationships: [{ id: "reo", note: "Partner who brought him into football" }],
    appearances: [MANGA, SEASON_1, SEASON_2, EPISODE_NAGI],
    voiceActor: "Nobunaga Shimazaki",
    pwc: PWC_ROSTER,
  },
  barou: {
    category: "Blue Lock player",
    teamHistory: ["Team X (First Selection)"],
    japaneseName: "馬狼 照英",
    nickname: "King (self-proclaimed)",
    birthday: "June 27",
    heightCm: 187,
    nationality: "Japan",
    abilities: ["Power shooting"],
    playingStyle: "Carries the ball himself and finishes with powerful shots, as the centre of his team.",
    personality: "Proud and domineering; insists on being the star.",
    rivals: ["isagi"],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Junichi Suwabe",
    pwc: PWC_ROSTER,
  },
  chigiri: {
    category: "Blue Lock player",
    entryRank: 292,
    teamHistory: ["Team Z (First Selection)"],
    storyMoments: ["Runs at full speed again after a serious knee injury."],
    japaneseName: "千切 豹馬",
    birthday: "December 23",
    heightCm: 177,
    nationality: "Japan",
    abilities: ["Explosive speed"],
    playingStyle: "Outruns defenders with explosive acceleration.",
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Soma Saito",
    pwc: PWC_ROSTER,
  },
  kunigami: {
    category: "Blue Lock player",
    entryRank: 291,
    dominantFoot: "Left",
    teamHistory: ["Team Z (First Selection)"],
    japaneseName: "國神 錬介",
    birthday: "March 11",
    heightCm: 188,
    nationality: "Japan",
    abilities: ["Long-range left-foot shooting"],
    playingStyle: "Shoots hard from distance with his left foot.",
    appearances: [MANGA, SEASON_1],
    voiceActor: "Yuki Ono",
    pwc: PWC_ROSTER,
  },
  reo: {
    category: "Blue Lock player",
    entryRank: 250,
    teamHistory: ["Team V (First Selection)"],
    japaneseName: "御影 玲王",
    birthday: "August 12",
    heightCm: 185,
    nationality: "Japan",
    abilities: ["All-round ability"],
    playingStyle: "A versatile all-rounder who can fill many roles.",
    relationships: [{ id: "nagi", note: "Partner he brought into football" }],
    appearances: [MANGA, SEASON_1, SEASON_2, EPISODE_NAGI],
    voiceActor: "Yuma Uchida",
    pwc: PWC_ROSTER,
  },
  shidou: {
    category: "Blue Lock player",
    japaneseName: "士道 龍聖",
    birthday: "July 7",
    heightCm: 185,
    nationality: "Japan",
    abilities: ["Penalty-area instinct"],
    playingStyle: "Scores from anywhere inside the penalty area with acrobatic shots.",
    personality: "Wild and aggressive.",
    rivals: ["rin"],
    appearances: [MANGA, SEASON_2],
    voiceActor: "Yuichi Nakamura",
    pwc: PWC_ROSTER,
  },
  sae: {
    category: "Japan U-20 player",
    teamHistory: ["Japan U-20"],
    matches: ["Blue Lock Eleven vs Japan U-20"],
    japaneseName: "糸師 冴",
    birthday: "October 10",
    heightCm: 180,
    nationality: "Japan",
    abilities: ["Playmaking"],
    playingStyle: "A playmaker who creates chances with his passing.",
    relationships: [{ id: "rin", note: "Younger brother" }],
    appearances: [MANGA, SEASON_2],
    voiceActor: "Takahiro Sakurai",
    pwc: PWC_ROSTER,
  },
  aiku: {
    category: "Japan U-20 player",
    teamHistory: ["Japan U-20"],
    matches: ["Blue Lock Eleven vs Japan U-20"],
    japaneseName: "オリヴァ・愛空",
    birthday: "June 30",
    heightCm: 190,
    abilities: ["Defensive reading"],
    playingStyle: "Reads what attackers intend and shuts them down as the last line of defence.",
    appearances: [MANGA, SEASON_2],
    voiceActor: "Satoshi Hino",
    pwc: PWC_ROSTER,
  },
  kaiser: {
    category: "World player",
    teamHistory: ["Bastard München (Neo Egoist League)"],
    japaneseName: "ミヒャエル・カイザー",
    nationality: "Germany",
    abilities: ["Kaiser Impact"],
    rivals: ["isagi"],
    appearances: [MANGA, NEL_ANIME],
    voiceActor: "Mamoru Miyano",
  },
  otoya: {
    category: "Blue Lock player",
    japaneseName: "乙夜 影汰",
    birthday: "December 3",
    heightCm: 177,
    nationality: "Japan",
    abilities: ["Stealth movement"],
    playingStyle: "Moves off the ball unnoticed to appear behind the defence.",
    appearances: [MANGA, SEASON_2],
    voiceActor: "Kengo Kawanishi",
    pwc: PWC_ROSTER,
  },
  hiori: {
    category: "Blue Lock player",
    teamHistory: ["Bastard München (Neo Egoist League)"],
    japaneseName: "氷織 羊",
    birthday: "November 30",
    heightCm: 183,
    nationality: "Japan",
    abilities: ["Passing vision"],
    personality: "Calm and soft-spoken.",
    relationships: [{ id: "isagi", note: "The striker he supports with his passes" }],
    appearances: [MANGA, SEASON_2],
    voiceActor: "Eiji Mikami",
    pwc: PWC_ROSTER,
  },
  sendou: {
    category: "Japan U-20 player",
    teamHistory: ["Japan U-20"],
    matches: ["Blue Lock Eleven vs Japan U-20"],
    japaneseName: "閃堂 秋人",
    birthday: "October 7",
    heightCm: 181,
    nationality: "Japan",
    appearances: [MANGA, SEASON_2],
    voiceActor: "Akihisa Wakayama",
    pwc: PWC_ROSTER,
  },
  niko: {
    category: "Blue Lock player",
    teamHistory: ["Team Y (First Selection)"],
    japaneseName: "二子 一揮",
    birthday: "February 5",
    heightCm: 173,
    nationality: "Japan",
    abilities: ["Game vision"],
    playingStyle: "Reads the whole pitch to direct his team's play.",
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Natsuki Hanae",
    pwc: PWC_ROSTER,
  },
  karasu: {
    category: "Blue Lock player",
    japaneseName: "烏 旅人",
    birthday: "August 15",
    heightCm: 183,
    nationality: "Japan",
    abilities: ["Game analysis"],
    playingStyle: "Analyses opponents and attacks their weakest point.",
    appearances: [MANGA, SEASON_2],
    voiceActor: "Makoto Furukawa",
    pwc: PWC_ROSTER,
  },
  yukimiya: {
    category: "Blue Lock player",
    teamHistory: ["Bastard München (Neo Egoist League)"],
    japaneseName: "雪宮 剣優",
    birthday: "April 28",
    heightCm: 184,
    nationality: "Japan",
    abilities: ["One-on-one dribbling"],
    playingStyle: "Takes defenders on one-on-one with his dribbling.",
    appearances: [MANGA, SEASON_2],
    voiceActor: "Takuya Eguchi",
    pwc: PWC_ROSTER,
  },
  anri: {
    category: "Staff",
    japaneseName: "帝襟 アンリ",
    nationality: "Japan",
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Eri Yukimura",
    pwc: PWC_ROSTER,
  },
  ego: {
    category: "Staff",
    japaneseName: "絵心 甚八",
    nationality: "Japan",
    appearances: [MANGA, SEASON_1, SEASON_2, EPISODE_NAGI],
    voiceActor: "Hiroshi Kamiya",
  },
  gagamaru: {
    category: "Blue Lock player",
    entryRank: 296,
    birthday: "January 2",
    heightCm: 191,
    japaneseName: "我牙丸 吟",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Shugo Nakamura",
  },
  raichi: {
    category: "Blue Lock player",
    entryRank: 294,
    japaneseName: "雷市 陣吾",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    abilities: ["Shooting technique"],
    personality: "Aggressive and loud; he snarls at team-mates and opponents alike.",
    rankingHistory: ["Ranked 294th of 300 on entering Blue Lock"],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Yoshitsugu Matsuoka",
  },
  kuon: {
    category: "Blue Lock player",
    entryRank: 293,
    japaneseName: "久遠 渉",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    abilities: ["Jumping power"],
    personality: "Considerate and attentive to the people around him.",
    rankingHistory: ["Ranked 293rd of 300 on entering Blue Lock"],
    appearances: [MANGA, SEASON_1],
    voiceActor: "Masatomo Nakazawa",
  },
  igarashi: {
    category: "Blue Lock player",
    entryRank: 300,
    japaneseName: "五十嵐 栗夢",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Aoi Ichikawa",
  },
  imamura: {
    category: "Blue Lock player",
    entryRank: 295,
    japaneseName: "今村 遊大",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    appearances: [MANGA, SEASON_1],
    voiceActor: "Shoya Chiba",
  },
  naruhaya: {
    category: "Blue Lock player",
    entryRank: 297,
    japaneseName: "成早 朝日",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    appearances: [MANGA, SEASON_1],
    voiceActor: "Daishi Kajita",
  },
  iemon: {
    category: "Blue Lock player",
    entryRank: 298,
    japaneseName: "伊右衛門 送人",
    nationality: "Japan",
    teamHistory: ["Team Z (First Selection)"],
    appearances: [MANGA, SEASON_1],
    voiceActor: "Ryunosuke Watanuki",
  },
  kira: {
    category: "Blue Lock player",
    entryRank: 289,
    japaneseName: "吉良 涼介",
    nationality: "Japan",
    relationships: [{ id: "isagi", note: "Meets him on the way to Blue Lock" }],
    appearances: [MANGA, SEASON_1],
    voiceActor: "Kenichi Suzumura",
  },
  zantetsu: {
    category: "Blue Lock player",
    entryRank: 241,
    birthday: "October 30",
    heightCm: 187,
    japaneseName: "剣城 斬鉄",
    nationality: "Japan",
    teamHistory: ["Team V (First Selection)"],
    appearances: [MANGA, SEASON_1, SEASON_2, EPISODE_NAGI],
    voiceActor: "Kazuyuki Okitsu",
  },
  aryu: {
    category: "Blue Lock player",
    japaneseName: "蟻生 十兵衛",
    nationality: "Japan",
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Katsuyuki Konishi",
  },
  tokimitsu: {
    category: "Blue Lock player",
    birthday: "March 21",
    heightCm: 183,
    japaneseName: "時光 青志",
    nationality: "Japan",
    appearances: [MANGA, SEASON_1, SEASON_2],
    voiceActor: "Shinnosuke Tachibana",
  },
  nanase: {
    category: "Blue Lock player",
    japaneseName: "七星 虹郎",
    nationality: "Japan",
    appearances: [MANGA, SEASON_2],
    voiceActor: "Sho Hatano",
  },
  kurona: {
    category: "Blue Lock player",
    japaneseName: "黒名 蘭世",
    nationality: "Japan",
    teamHistory: ["Bastard München (Neo Egoist League)"],
    relationships: [{ id: "isagi", note: "Link-up partner at Bastard München" }],
    appearances: [MANGA],
    voiceActor: "Chiaki Kobayashi",
  },
};

const fallbackProfile: CharacterProfile = { category: "Blue Lock player" };

export function getProfile(id: string): CharacterProfile {
  return profiles[id] ?? fallbackProfile;
}

export function hasProfile(id: string): boolean {
  return profiles[id] !== undefined;
}
