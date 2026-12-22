import { TAG_DEFINITIONS, TAGS, type TileTagId } from "./tile-tags.ts";
import { EMPTY_SLOT, faceOf, isFaceCode, MAHJONG_FACES } from "./tiles.ts";
import type { MahjongFace, MahjongSuit, TaggedMahjongFace } from "./types.ts";

/**
 * WHAT A TILE IS CALLED, and finding one from what somebody typed. A face has an English name ("3 of circles",
 * "east wind", "plum (flower)") and a Japanese one (三筒, 東, 梅); `findFace` turns either, or a code, or the notation
 * riichi players write hands in (`3p`, `1z`), back into the face. Pure text, no drawing, so a server can use it.
 */

/** The two languages a tile is named in.
 *
 * @example
 * ```ts
 * import type { TileLanguage } from "@johnmorrisdotca/jarajara";
 *
 * const value: TileLanguage = "ja";
 * console.log(value);
 * ```
 */
export type TileLanguage = "en" | "ja" | "zh" | "fr";

const TILE_LANGUAGES = ["en", "ja", "zh", "fr"] as const;

const WIND_NAMES = ["east", "south", "west", "north"] as const;
const DRAGON_NAMES = ["red", "green", "white"] as const;
const FLOWER_NAMES = ["plum", "orchid", "chrysanthemum", "bamboo"] as const;
const SEASON_NAMES = ["spring", "summer", "autumn", "winter"] as const;
const NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八", "九"] as const;
const SUIT_KANJI: Partial<Record<MahjongSuit, string>> = { characters: "萬", circles: "筒", bamboo: "索" };
const WIND_KANJI = ["東", "南", "西", "北"] as const;
const DRAGON_KANJI = ["中", "發", "白"] as const;
const FLOWER_KANJI = ["梅", "蘭", "菊", "竹"] as const;
const SEASON_KANJI = ["春", "夏", "秋", "冬"] as const;
const SUIT_HANZI: Partial<Record<MahjongSuit, string>> = { characters: "万", circles: "筒", bamboo: "条" };
const WIND_HANZI = ["东风", "南风", "西风", "北风"] as const;
const DRAGON_HANZI = ["红中", "发财", "白板"] as const;
const FLOWER_HANZI = ["梅", "兰", "菊", "竹"] as const;
const SUIT_FR: Partial<Record<MahjongSuit, string>> = { characters: "caractères", circles: "cercles", bamboo: "bambous" };
const WIND_FR = ["vent d'Est", "vent du Sud", "vent d'Ouest", "vent du Nord"] as const;
const DRAGON_FR = ["dragon rouge", "dragon vert", "dragon blanc"] as const;
const FLOWER_FR = ["prunier (fleur)", "orchidée (fleur)", "chrysanthème (fleur)", "bambou (fleur)"] as const;
const SEASON_FR = ["printemps (saison)", "été (saison)", "automne (saison)", "hiver (saison)"] as const;

/** What a face is called, in English: "3 of characters", "east wind", "red dragon", "plum (flower)".
 *
 * @param face - The decoded suit and rank of one tile face.
 * @returns What a face is called, in English: "3 of characters", "east wind", "red dragon", "plum (flower)".
 * @example
 * ```ts
 * import { faceOf } from "@johnmorrisdotca/jarajara";
 * import { faceWords } from "@johnmorrisdotca/jarajara/faces";
 *
 * const face = faceOf("a")!;
 * console.log(faceWords(face));
 * ```
 */
export function faceWords(face: MahjongFace): string {
  switch (face.suit) {
    case "characters":
    case "circles":
    case "bamboo":
      return `${face.rank} of ${face.suit}`;
    case "winds":
      return `${WIND_NAMES[face.rank - 1]} wind`;
    case "dragons":
      return `${DRAGON_NAMES[face.rank - 1]} dragon`;
    case "flowers":
      return `${FLOWER_NAMES[face.rank - 1]} (flower)`;
    case "seasons":
      return `${SEASON_NAMES[face.rank - 1]} (season)`;
  }
}

/** What a face is called in Japanese: 三萬, 五筒, 七索, 東, 中, 梅, 春.
 *
 * @param face - The decoded suit and rank of one tile face.
 * @returns What a face is called in Japanese: 三萬, 五筒, 七索, 東, 中, 梅, 春.
 * @example
 * ```ts
 * import { faceOf, faceWordsJa } from "@johnmorrisdotca/jarajara";
 *
 * const face = faceOf("a")!;
 * console.log(faceWordsJa(face));
 * ```
 */
export function faceWordsJa(face: MahjongFace): string {
  switch (face.suit) {
    case "characters":
    case "circles":
    case "bamboo":
      return `${NUMERALS[face.rank - 1]}${SUIT_KANJI[face.suit]}`;
    case "winds":
      return WIND_KANJI[face.rank - 1]!;
    case "dragons":
      return DRAGON_KANJI[face.rank - 1]!;
    case "flowers":
      return FLOWER_KANJI[face.rank - 1]!;
    case "seasons":
      return SEASON_KANJI[face.rank - 1]!;
  }
}

/** A tile's name in a language, from its code; the code itself for a letter that is no face.
 *
 * @param code - The one-character face code or tile identifier.
 * @param language - The English or Japanese display language.
 * @returns A tile's name in a language, from its code; the code itself for a letter that is no face.
 * @example
 * ```ts
 * import { tileName } from "@johnmorrisdotca/jarajara";
 *
 * console.log(tileName("F","ja"));
 * ```
 */
export function tileName(code: string, language: TileLanguage = "en"): string {
  const face = faceOf(code);
  if (face === null) return code;
  if (language === "zh") {
    if (face.suit === "winds") return WIND_HANZI[face.rank - 1]!;
    if (face.suit === "dragons") return DRAGON_HANZI[face.rank - 1]!;
    if (face.suit === "flowers") return FLOWER_HANZI[face.rank - 1]!;
    if (face.suit === "seasons") return SEASON_KANJI[face.rank - 1]!;
    return `${NUMERALS[face.rank - 1]}${SUIT_HANZI[face.suit]}`;
  }
  if (language === "fr") {
    if (face.suit === "winds") return WIND_FR[face.rank - 1]!;
    if (face.suit === "dragons") return DRAGON_FR[face.rank - 1]!;
    if (face.suit === "flowers") return FLOWER_FR[face.rank - 1]!;
    if (face.suit === "seasons") return SEASON_FR[face.rank - 1]!;
    return `${face.rank} de ${SUIT_FR[face.suit]}`;
  }
  return language === "ja" ? faceWordsJa(face) : faceWords(face);
}

/** What a suit or group is called, in English and in Japanese.
 *
 * @example
 * ```ts
 * import { SUIT_WORDS } from "@johnmorrisdotca/jarajara";
 * console.log(SUIT_WORDS);
 * ```
 */
export const SUIT_WORDS: Readonly<Record<MahjongSuit, { en: string; ja: string; zh: string; fr: string }>> = {
  characters: { en: "Characters", ja: "萬子", zh: "万子", fr: "Caractères" },
  circles: { en: "Circles", ja: "筒子", zh: "筒子", fr: "Cercles" },
  bamboo: { en: "Bamboo", ja: "索子", zh: "条子", fr: "Bambous" },
  winds: { en: "Winds", ja: "風牌", zh: "风牌", fr: "Vents" },
  dragons: { en: "Dragons", ja: "三元牌", zh: "箭牌", fr: "Dragons" },
  flowers: { en: "Flowers", ja: "花牌", zh: "花牌", fr: "Fleurs" },
  seasons: { en: "Seasons", ja: "季節牌", zh: "季节牌", fr: "Saisons" },
};

/**
 * THE GROUPS A SET FALLS INTO, for a viewer: each suit, and the bigger families people name them by: `honours`
 * (winds and dragons), `bonus` (flowers and seasons), the `numbers` (the three suits), and the `terminals` (the
 * ones and nines) and `simples` (two to eight) a hand is judged by.
 *
 * @example
 * ```ts
 * import { TILE_GROUPS } from "@johnmorrisdotca/jarajara";
 * console.log(TILE_GROUPS);
 * ```
 */
export const TILE_GROUPS = [
  "characters",
  "circles",
  "bamboo",
  "winds",
  "dragons",
  "flowers",
  "seasons",
  "numbers",
  "honours",
  "bonus",
  "terminals",
  "simples",
] as const;

/** A group's name.
 *
 * @example
 * ```ts
 * import type { TileGroup } from "@johnmorrisdotca/jarajara";
 *
 * const value: TileGroup = "dragons";
 * console.log(value);
 * ```
 */
export type TileGroup = (typeof TILE_GROUPS)[number];

const NUMBER_SUITS: readonly MahjongSuit[] = ["characters", "circles", "bamboo"];

/** Whether a text names a group.
 *
 * @param text - The unknown text or encoded record to interpret.
 * @returns Whether a text names a group.
 * @example
 * ```ts
 * import { isTileGroup } from "@johnmorrisdotca/jarajara";
 *
 * console.log(isTileGroup("dragons"));
 * ```
 */
export function isTileGroup(text: unknown): text is TileGroup {
  return typeof text === "string" && (TILE_GROUPS as readonly string[]).includes(text);
}

/** The faces of a group, in the set's order.
 *
 * @param group - The native tile group identifier.
 * @returns The faces of a group, in the set's order.
 * @example
 * ```ts
 * import { groupFaces } from "@johnmorrisdotca/jarajara";
 *
 * console.log(groupFaces("dragons"));
 * ```
 */
export function groupFaces(group: TileGroup): TaggedMahjongFace[] {
  switch (group) {
    case "numbers":
      return MAHJONG_FACES.filter((face) => NUMBER_SUITS.includes(face.suit));
    case "honours":
      return MAHJONG_FACES.filter((face) => face.suit === "winds" || face.suit === "dragons");
    case "bonus":
      return MAHJONG_FACES.filter((face) => face.suit === "flowers" || face.suit === "seasons");
    case "terminals":
      return MAHJONG_FACES.filter((face) => NUMBER_SUITS.includes(face.suit) && (face.rank === 1 || face.rank === 9));
    case "simples":
      return MAHJONG_FACES.filter((face) => NUMBER_SUITS.includes(face.suit) && face.rank >= 2 && face.rank <= 8);
    default:
      return MAHJONG_FACES.filter((face) => face.suit === group);
  }
}

/** What a group is called, in English and in Japanese.
 *
 * @param group - The native tile group identifier.
 * @param language - The English or Japanese display language.
 * @returns What a group is called, in English and in Japanese.
 * @example
 * ```ts
 * import { groupWords } from "@johnmorrisdotca/jarajara";
 *
 * console.log(groupWords("dragons","ja"));
 * ```
 */
export function groupWords(group: TileGroup, language: TileLanguage = "en"): string {
  const words: Record<string, { en: string; ja: string; zh: string; fr: string }> = {
    ...SUIT_WORDS,
    numbers: { en: "Numbers", ja: "数牌", zh: "序数牌", fr: "Tuiles numérotées" },
    honours: { en: "Honours", ja: "字牌", zh: "字牌", fr: "Honneurs" },
    bonus: { en: "Bonus tiles", ja: "花牌と季節牌", zh: "花牌和季节牌", fr: "Tuiles bonus" },
    terminals: { en: "Terminals", ja: "老頭牌", zh: "幺九牌", fr: "Terminales" },
    simples: { en: "Simples", ja: "中張牌", zh: "中张牌", fr: "Simples" },
  };
  return words[group]![language];
}

/** How many of a face the set holds: four of every ordinary face, one of each flower and season.
 *
 * @param code - The one-character face code or tile identifier.
 * @returns How many of a face the set holds: four of every ordinary face, one of each flower and season.
 * @example
 * ```ts
 * import { copiesOf } from "@johnmorrisdotca/jarajara";
 *
 * console.log(copiesOf("I"));
 * ```
 */
export function copiesOf(code: string): number {
  const face = faceOf(code);
  if (face === null) return 0;
  return face.suit === "flowers" || face.suit === "seasons" ? 1 : 4;
}

/** The whole set as an inventory: each of the 42 faces and how many of it the 144 tiles hold.
 *
 * @returns The whole set as an inventory: each of the 42 faces and how many of it the 144 tiles hold.
 * @example
 * ```ts
 * import { setInventory } from "@johnmorrisdotca/jarajara";
 *
 * console.log(setInventory().reduce((n,row)=>n+row.copies,0));
 * ```
 */
export function setInventory(): { face: TaggedMahjongFace; copies: number }[] {
  return MAHJONG_FACES.map((face) => ({ face, copies: copiesOf(face.code) }));
}

/** How many of each face a list of tiles holds, by code; faces it holds none of are left out.
 *
 * @param codes - The tile face codes in current order.
 * @returns How many of each face a list of tiles holds, by code; faces it holds none of are left out.
 * @example
 * ```ts
 * import { countTiles } from "@johnmorrisdotca/jarajara";
 *
 * console.log([...countTiles(["a","a","b"])]);
 * ```
 */
export function countTiles(codes: Iterable<string>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const code of codes) if (isFaceCode(code)) counts.set(code, (counts.get(code) ?? 0) + 1);
  return counts;
}

const WORD_NUMBERS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
};
const SUIT_WORDS_IN: Record<string, MahjongSuit> = {
  characters: "characters",
  character: "characters",
  man: "characters",
  wan: "characters",
  萬: "characters",
  萬子: "characters",
  万: "characters",
  circles: "circles",
  circle: "circles",
  dots: "circles",
  dot: "circles",
  coins: "circles",
  pin: "circles",
  筒: "circles",
  筒子: "circles",
  bamboo: "bamboo",
  bamboos: "bamboo",
  sticks: "bamboo",
  sou: "bamboo",
  索: "bamboo",
  索子: "bamboo",
};
const NOTATION_SUITS: Record<string, MahjongSuit> = {
  m: "characters",
  p: "circles",
  s: "bamboo",
  z: "winds",
  f: "flowers",
  t: "seasons",
};

const faceBy = (suit: MahjongSuit, rank: number): TaggedMahjongFace | null =>
  MAHJONG_FACES.find((face) => face.suit === suit && face.rank === rank) ?? null;

/** The names the honours and bonus tiles go by besides their English ones: Japanese readings and the kanji. */
const ALIASES: Record<string, [MahjongSuit, number]> = {
  east: ["winds", 1],
  "east wind": ["winds", 1],
  ton: ["winds", 1],
  東: ["winds", 1],
  south: ["winds", 2],
  "south wind": ["winds", 2],
  nan: ["winds", 2],
  南: ["winds", 2],
  west: ["winds", 3],
  "west wind": ["winds", 3],
  shaa: ["winds", 3],
  sha: ["winds", 3],
  西: ["winds", 3],
  north: ["winds", 4],
  "north wind": ["winds", 4],
  pei: ["winds", 4],
  北: ["winds", 4],
  red: ["dragons", 1],
  "red dragon": ["dragons", 1],
  chun: ["dragons", 1],
  中: ["dragons", 1],
  green: ["dragons", 2],
  "green dragon": ["dragons", 2],
  hatsu: ["dragons", 2],
  發: ["dragons", 2],
  発: ["dragons", 2],
  white: ["dragons", 3],
  "white dragon": ["dragons", 3],
  haku: ["dragons", 3],
  白: ["dragons", 3],
  plum: ["flowers", 1],
  "plum flower": ["flowers", 1],
  "plum blossom": ["flowers", 1],
  梅: ["flowers", 1],
  orchid: ["flowers", 2],
  "orchid flower": ["flowers", 2],
  蘭: ["flowers", 2],
  chrysanthemum: ["flowers", 3],
  "chrysanthemum flower": ["flowers", 3],
  mum: ["flowers", 3],
  菊: ["flowers", 3],
  "bamboo flower": ["flowers", 4],
  "flower bamboo": ["flowers", 4],
  竹: ["flowers", 4],
  spring: ["seasons", 1],
  "spring season": ["seasons", 1],
  春: ["seasons", 1],
  summer: ["seasons", 2],
  "summer season": ["seasons", 2],
  夏: ["seasons", 2],
  autumn: ["seasons", 3],
  fall: ["seasons", 3],
  "autumn season": ["seasons", 3],
  秋: ["seasons", 3],
  winter: ["seasons", 4],
  "winter season": ["seasons", 4],
  冬: ["seasons", 4],
};

/** A number in a tile's name: a digit, an English word, or a kanji numeral. */
function rankIn(token: string): number | null {
  if (/^[1-9]$/.test(token)) return Number(token);
  if (token in WORD_NUMBERS) return WORD_NUMBERS[token]!;
  const kanji = NUMERALS.indexOf(token as (typeof NUMERALS)[number]);
  return kanji === -1 ? null : kanji + 1;
}

const lookupWords = (text: string): string =>
  text.toLowerCase().replace(/[-_()]+/g, " ").replace(/\s+/g, " ").trim();

/**
 * The tile a text names, or null. It takes a face's code (`F`, case matters: one letter is a code); its English
 * name in any usual spelling ("3 of circles", "circles 3", "three circles", "east wind", "plum", "red dragon"); its
 * Japanese name (三筒, 東, 中) or the readings players use (`ton`, `haku`); and the notation hands are written in,
 * a number and a suit letter: `3m` characters, `3p` circles, `3s` bamboo, `1z`–`4z` the winds and `5z`–`7z` white,
 * green and red (the riichi order), plus `1f` and `1t` for the flowers and seasons, which are Jarajara's own.
 * `0m`, `0p` and `0s` are the red fives, which are fives here.
 *
 * @param text - The unknown text or encoded record to interpret.
 * @returns The tile a text names, or null. It takes a face's code (`F`, case matters: one letter is a code); its English name in any usual spelling ("3 of circles", "circles 3", "three circles", "east wind", "plum", "red dragon"); its Japanese name (三筒, 東, 中) or the readings players use (`ton`, `haku`); and the notation hands are written in, a number and a suit letter: `3m` characters, `3p` circles, `3s` bamboo, `1z`–`4z` the winds and `5z`–`7z` white, green and red (the riichi order), plus `1f` and `1t` for the flowers and seasons, which are Jarajara's own. `0m`, `0p` and `0s` are the red fives, which are fives here.
 * @example
 * ```ts
 * import { findFace } from "@johnmorrisdotca/jarajara";
 *
 * console.log(findFace("red dragon"));
 * ```
 */
export function findFace(text: string): TaggedMahjongFace | null {
  if (typeof text !== "string") return null;
  const raw = text.trim();
  if (raw.length === 0) return null;
  if (raw.length === 1 && isFaceCode(raw)) return faceOf(raw);
  const lower = lookupWords(raw)
    .replace(/\b(tiles?|of the|the)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const alias = ALIASES[lower] ?? ALIASES[raw];
  if (alias !== undefined) return faceBy(alias[0], alias[1]);
  // The notation: a digit and a suit letter.
  const note = /^([0-9])([mpsz]|f|t)$/.exec(lower);
  if (note !== null) {
    const rank = Number(note[1]) === 0 ? 5 : Number(note[1]);
    const suit = NOTATION_SUITS[note[2]!]!;
    if (suit === "winds")
      return rank <= 4
        ? faceBy("winds", rank)
        : rank <= 7
          ? faceBy("dragons", ({ 5: 3, 6: 2, 7: 1 } as Record<number, number>)[rank]!)
          : null;
    return faceBy(suit, rank);
  }
  // A number and a suit, either way round, with or without "of".
  const tokens = lower
    .replace(/\bof\b/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const spaced = tokens.length === 1 ? raw.match(/^([一二三四五六七八九1-9])\s*(萬子?|万|筒子?|索子?)$/) : null;
  const parts = spaced === null ? tokens : [spaced[1]!, spaced[2]!];
  if (parts.length === 2) {
    const [a, b] = parts as [string, string];
    const rank = rankIn(a) ?? rankIn(b);
    const suit = SUIT_WORDS_IN[a] ?? SUIT_WORDS_IN[b];
    if (rank !== null && suit !== undefined) return faceBy(suit, rank);
    // "flower 2", "season 4"
    const bonus = a === "flower" || b === "flower" ? "flowers" : a === "season" || b === "season" ? "seasons" : null;
    if (rank !== null && bonus !== null && rank <= 4) return faceBy(bonus, rank);
  }
  return null;
}

const GROUP_ALIASES: ReadonlyMap<string, TileGroup> = new Map([
  ["wind", "winds"],
  ["dragon", "dragons"],
  ["flower", "flowers"],
  ["season", "seasons"],
  ["honour", "honours"],
  ["honor", "honours"],
  ["honors", "honours"],
  ["circle", "circles"],
  ["character", "characters"],
  ["terminal", "terminals"],
  ["simple", "simples"],
  ["number", "numbers"],
]);

function namedGroup(text: string): TileGroup | undefined {
  const group = text.trim().toLowerCase().replace(/[-_\s]+/g, " ");
  return isTileGroup(group) ? group : GROUP_ALIASES.get(group);
}

const searchKey = (text: string): string =>
  lookupWords(
    text
      .normalize("NFKC")
      .replace(/[\u30a1-\u30f6]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
      .replace(/’/g, "'"),
  );

const TAG_SEARCH_TERMS = new Map(
  TAG_DEFINITIONS.map(({ id, reading, search, ...labels }) => {
    const names = TILE_LANGUAGES.flatMap((language) => [labels[language], ...search[language]]);
    return [id, [id, reading, ...names].map(searchKey)] as const;
  }),
);

const faceNames = (face: TaggedMahjongFace): string[] =>
  TILE_LANGUAGES.map((language) => searchKey(tileName(face.code, language)));

function facesNamed(text: string): readonly TaggedMahjongFace[] {
  const one = findFace(text);
  if (one !== null) return [one];
  const group = namedGroup(text);
  if (group !== undefined) return groupFaces(group);
  const key = searchKey(text);
  const exact = MAHJONG_FACES.filter((face) => faceNames(face).includes(key));
  if (exact.length > 0) return exact;
  const tags = TAGS.filter(({ id }) => TAG_SEARCH_TERMS.get(id)?.includes(key));
  if (tags.length > 0) return MAHJONG_FACES.filter((face) => tags.some(({ id }) => face.tags.includes(id)));

  const words = key.split(" ");
  return MAHJONG_FACES.filter((face) => {
    const terms = [...faceNames(face), ...face.tags.flatMap((id) => TAG_SEARCH_TERMS.get(id) ?? [])];
    const known = new Set(terms.flatMap((term) => term.split(" ")));
    return words.every(
      (word) => known.has(word) || (Object.hasOwn(WORD_NUMBERS, word) && known.has(String(WORD_NUMBERS[word]))),
    );
  });
}

/** Structured filters for searching the face catalogue.
 *
 * @example
 * ```ts
 * import { findFaces, type FaceSearchOptions } from "@johnmorrisdotca/jarajara";
 *
 * const options: FaceSearchOptions = { tag: ["wind", "dragon"] };
 * console.log(findFaces("", options).length);
 * ```
 */
export type FaceSearchOptions = { readonly tag?: TileTagId | readonly TileTagId[] };

function facesWithTags(faces: readonly TaggedMahjongFace[], tag: FaceSearchOptions["tag"]): TaggedMahjongFace[] {
  const tags = typeof tag === "string" ? [tag] : tag;
  return tags === undefined || tags.length === 0
    ? [...faces]
    : faces.filter((face) => tags.some((id) => face.tags.includes(id)));
}

/** The faces a text names, including kinds of tile in any of the catalogue's languages.
 *
 * @param text - An exact name, code, notation, group or words from tile names and tags. Use an empty string to filter by tag alone.
 * @param options - One tag id or several that match any of them.
 * @returns Exact face or group matches first, otherwise the faces matching the text by kind, in set order. An empty query without a tag gives no faces.
 * @example
 * ```ts
 * import { findFaces } from "@johnmorrisdotca/jarajara";
 *
 * console.log(findFaces("wind honours").map(({ code }) => code).join(""));
 * ```
 */
export function findFaces(text: string, options: FaceSearchOptions = {}): TaggedMahjongFace[] {
  if (typeof text !== "string") return [];
  if (text.trim() === "") return options.tag === undefined ? [] : facesWithTags(MAHJONG_FACES, options.tag);
  return facesWithTags(facesNamed(text), options.tag);
}

/** How many matching faces carry each tag, including inherited tags.
 *
 * @param text - A face search query, or empty for the whole catalogue.
 * @param options - The same optional tag filter as `findFaces`.
 * @returns Counts by tag id, including zero counts. Each face contributes once per tag.
 * @example
 * ```ts
 * import { facets } from "@johnmorrisdotca/jarajara";
 *
 * console.log(facets("wind honours").tags.honour);
 * ```
 */
export function facets(text = "", options: FaceSearchOptions = {}): { tags: Readonly<Record<TileTagId, number>> } {
  const faces = text.trim() === "" ? facesWithTags(MAHJONG_FACES, options.tag) : findFaces(text, options);
  const tags = Object.fromEntries(TAGS.map(({ id }) => [id, 0])) as Record<TileTagId, number>;
  for (const face of faces) for (const id of face.tags) tags[id] += 1;
  return { tags };
}

/** One suit's letter in the hand notation, and which letter a face is written with. */
const NOTATION_OF = (face: MahjongFace): { suit: string; rank: number } => {
  switch (face.suit) {
    case "characters":
      return { suit: "m", rank: face.rank };
    case "circles":
      return { suit: "p", rank: face.rank };
    case "bamboo":
      return { suit: "s", rank: face.rank };
    case "winds":
      return { suit: "z", rank: face.rank };
    case "dragons":
      return { suit: "z", rank: ({ 1: 7, 2: 6, 3: 5 } as Record<number, number>)[face.rank]! };
    case "flowers":
      return { suit: "f", rank: face.rank };
    case "seasons":
      return { suit: "t", rank: face.rank };
  }
};

/**
 * Tiles written the way hands are: digits then a suit letter, `123m456p789s1112z`. Runs of one suit share its
 * letter. Anything that is no tile is left out. `readNotation` is its inverse.
 *
 * @param codes - The tile face codes in current order.
 * @returns Tiles written the way hands are: digits then a suit letter, `123m456p789s1112z`. Runs of one suit share its letter. Anything that is no tile is left out. `readNotation` is its inverse.
 * @example
 * ```ts
 * import { writeNotation } from "@johnmorrisdotca/jarajara";
 *
 * console.log(writeNotation(["a","b","c"]));
 * ```
 */
export function writeNotation(codes: Iterable<string>): string {
  let out = "";
  let digits = "";
  let suit = "";
  for (const code of codes) {
    const face = faceOf(code);
    if (face === null) continue;
    const note = NOTATION_OF(face);
    if (note.suit !== suit && digits !== "") {
      out += digits + suit;
      digits = "";
    }
    suit = note.suit;
    digits += String(note.rank);
  }
  return out + (digits === "" ? "" : digits + suit);
}

/** Whether a text is written as hand notation, `123m456p`: nothing but digit runs each closed by a suit letter.
 *
 * @param text - The unknown text or encoded record to interpret.
 * @returns Whether a text is written as hand notation, `123m456p`: nothing but digit runs each closed by a suit letter.
 * @example
 * ```ts
 * import { isNotation } from "@johnmorrisdotca/jarajara";
 *
 * console.log(isNotation("123m"));
 * ```
 */
export function isNotation(text: string): boolean {
  return /^(?:[0-9]+[mpszft])+$/i.test(text.trim());
}

/** The tiles a hand's notation writes, as codes in the order written; null when the text is not notation or names a tile there is not (`8z`).
 *
 * @param text - The unknown text or encoded record to interpret.
 * @returns The tiles a hand's notation writes, as codes in the order written; null when the text is not notation or names a tile there is not (`8z`).
 * @example
 * ```ts
 * import { readNotation } from "@johnmorrisdotca/jarajara";
 *
 * console.log(readNotation("123m456p"));
 * ```
 */
export function readNotation(text: string): string[] | null {
  const trimmed = text.trim().toLowerCase();
  if (!isNotation(trimmed)) return null;
  const codes: string[] = [];
  for (const [, digits, suit] of trimmed.matchAll(/([0-9]+)([mpszft])/g)) {
    for (const digit of digits!) {
      const face = findFace(`${digit}${suit}`);
      if (face === null) return null;
      codes.push(face.code);
    }
  }
  return codes;
}

/**
 * A LIST OF TILES AS TEXT, read the forgiving way: each word is a tile's name (`east`, `red-dragon`, `3p`) or a
 * run of one-letter codes (`abcF`), and hand notation (`123m456p`) is read as it is written. Words that are no
 * tile are dropped, and so is `.`, the empty slot. A bare word that is a name wins over its letters, so `east` is the
 * east wind and not four tiles.
 *
 * @param text - The unknown text or encoded record to interpret.
 * @returns A LIST OF TILES AS TEXT, read the forgiving way: each word is a tile's name (`east`, `red-dragon`, `3p`) or a run of one-letter codes (`abcF`), and hand notation (`123m456p`) is read as it is written. Words that are no tile are dropped, and so is `.`, the empty slot. A bare word that is a name wins over its letters, so `east` is the east wind and not four tiles.
 * @example
 * ```ts
 * import { readTiles } from "@johnmorrisdotca/jarajara";
 *
 * console.log(readTiles("123m456p"));
 * ```
 */
export function readTiles(text: string | null | undefined): string[] {
  if (typeof text !== "string") return [];
  const out: string[] = [];
  for (const word of text.split(/[\s,;]+/).filter(Boolean)) {
    const notation = readNotation(word);
    if (notation !== null) {
      out.push(...notation);
      continue;
    }
    const named = word.length > 1 ? findFace(word) : null;
    if (named !== null) {
      out.push(named.code);
      continue;
    }
    // The name of a suit or a group is not a run of codes, however its letters spell.
    if (word.length > 1 && (word.toLowerCase() in SUIT_WORDS_IN || namedGroup(word) !== undefined)) continue;
    for (const letter of word) if (letter !== EMPTY_SLOT && isFaceCode(letter)) out.push(letter);
  }
  return out;
}

/** Tiles as their one-letter codes run together, `abcF`: what `readTiles` reads and a layout's cells are written in.
 *
 * @param codes - The tile face codes in current order.
 * @returns Tiles as their one-letter codes run together, `abcF`: what `readTiles` reads and a layout's cells are written in.
 * @example
 * ```ts
 * import { writeTiles } from "@johnmorrisdotca/jarajara";
 *
 * console.log(writeTiles(["a","b","c"]));
 * ```
 */
export function writeTiles(codes: Iterable<string>): string {
  return [...codes].filter(isFaceCode).join("");
}
