import type { TileLanguage } from "./names.ts";
import type { MahjongSuit } from "./types.ts";

type TagLabels = Readonly<Record<TileLanguage, string>> & { readonly reading: string };
type TagDefinition = TagLabels & {
  readonly id: string;
  readonly parent?: string;
  readonly search: Readonly<Record<TileLanguage, readonly string[]>>;
};

/** The catalogue's labels, readings and other spellings for each kind of face. */
export const TAG_DEFINITIONS = [
  {
    id: "suited-tile",
    en: "Suited tile",
    ja: "数牌",
    reading: "すうぱい",
    zh: "序数牌",
    fr: "Tuile numérotée",
    search: {
      en: ["suited tiles", "number tiles", "numbered tiles", "numbers"],
      ja: ["数字の牌", "すーぱい", "suupai"],
      zh: ["数字牌"],
      fr: ["tuiles numérotées", "tuiles de couleur"],
    },
  },
  {
    id: "dots",
    parent: "suited-tile",
    en: "Dots",
    ja: "筒子",
    reading: "ぴんず",
    zh: "筒子",
    fr: "Cercles",
    search: {
      en: ["dot", "circle", "circles", "coins", "pin"],
      ja: ["筒", "ピン", "pinzu"],
      zh: ["饼子", "筒牌"],
      fr: ["cercle", "ronds"],
    },
  },
  {
    id: "bamboo",
    parent: "suited-tile",
    en: "Bamboo",
    ja: "索子",
    reading: "そうず",
    zh: "条子",
    fr: "Bambous",
    search: {
      en: ["bamboos", "sticks", "sou"],
      ja: ["索", "ソーズ", "souzu"],
      zh: ["索子", "条牌"],
      fr: ["bambou", "tiges de bambou"],
    },
  },
  {
    id: "characters",
    parent: "suited-tile",
    en: "Characters",
    ja: "萬子",
    reading: "まんず",
    zh: "万子",
    fr: "Caractères",
    search: {
      en: ["character", "craks", "man", "wan"],
      ja: ["万子", "萬", "まん", "manzu"],
      zh: ["万牌", "万"],
      fr: ["caractère", "caracteres"],
    },
  },
  {
    id: "honour",
    en: "Honour",
    ja: "字牌",
    reading: "じはい",
    zh: "字牌",
    fr: "Honneur",
    search: {
      en: ["honours", "honor", "honors"],
      ja: ["文字の牌", "じぱい", "jihai"],
      zh: ["字类牌"],
      fr: ["honneurs", "tuiles d’honneur"],
    },
  },
  {
    id: "wind",
    parent: "honour",
    en: "Wind",
    ja: "風牌",
    reading: "かぜはい",
    zh: "风牌",
    fr: "Vent",
    search: {
      en: ["winds", "wind honours", "wind honors", "direction tiles"],
      ja: ["風の牌", "ふうはい", "kazehai"],
      zh: ["四风", "风字牌"],
      fr: ["vents", "quatre vents"],
    },
  },
  {
    id: "dragon",
    parent: "honour",
    en: "Dragon",
    ja: "三元牌",
    reading: "さんげんぱい",
    zh: "箭牌",
    fr: "Dragon",
    search: {
      en: ["dragons", "dragon honours", "dragon honors"],
      ja: ["三元", "さんげん", "sangenpai"],
      zh: ["三元牌", "三箭"],
      fr: ["dragons", "trois dragons"],
    },
  },
  {
    id: "bonus",
    en: "Bonus tile",
    ja: "花牌と季節牌",
    reading: "はなはいときせつはい",
    zh: "花牌和季节牌",
    fr: "Tuile bonus",
    search: {
      en: ["bonus tiles", "flowers and seasons"],
      ja: ["ボーナス牌", "ぼーなすはい"],
      zh: ["奖励牌", "花季牌"],
      fr: ["tuiles bonus", "fleurs et saisons"],
    },
  },
  {
    id: "flower",
    parent: "bonus",
    en: "Flower",
    ja: "花牌",
    reading: "はなはい",
    zh: "花牌",
    fr: "Fleur",
    search: {
      en: ["flowers", "blossoms"],
      ja: ["花", "はなぱい", "hanahai"],
      zh: ["四花"],
      fr: ["fleurs", "tuiles fleurs"],
    },
  },
  {
    id: "season",
    parent: "bonus",
    en: "Season",
    ja: "季節牌",
    reading: "きせつはい",
    zh: "季节牌",
    fr: "Saison",
    search: {
      en: ["seasons", "four seasons"],
      ja: ["季節", "きせつぱい", "kisetsuhai"],
      zh: ["四季", "季牌"],
      fr: ["saisons", "quatre saisons"],
    },
  },
  {
    id: "red-five",
    parent: "suited-tile",
    en: "Red five",
    ja: "赤い五",
    reading: "あかいご",
    zh: "红五",
    fr: "Cinq rouge",
    search: {
      en: ["red fives", "red 5", "red 5s"],
      ja: ["赤五", "あかご", "赤ウー", "aka go", "aka five"],
      zh: ["红色五"],
      fr: ["cinq rouges", "5 rouge", "5 rouges"],
    },
  },
] as const satisfies readonly TagDefinition[];

/** A stable id from the face catalogue's tag vocabulary.
 *
 * @example
 * ```ts
 * import type { TileTagId } from "@johnmorrisdotca/jarajara";
 *
 * const id: TileTagId = "wind";
 * console.log(id);
 * ```
 */
export type TileTagId = (typeof TAG_DEFINITIONS)[number]["id"];

/** The localized names of a kind of tile, with its Japanese reading and optional parent.
 *
 * @example
 * ```ts
 * import { TAGS, type TileTag } from "@johnmorrisdotca/jarajara";
 *
 * const tag: TileTag | undefined = TAGS.find(({ id }) => id === "wind");
 * console.log(tag?.en);
 * ```
 */
export type TileTag = TagLabels & { readonly id: TileTagId; readonly parent?: TileTagId };

/** The face catalogue's tag vocabulary, in English, Japanese, Simplified Chinese and French.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/jarajara";
 *
 * console.log(TAGS.find(({ id }) => id === "wind")?.en);
 * ```
 */
export const TAGS: readonly TileTag[] = TAG_DEFINITIONS.map(({ search: _search, ...tag }) => tag);

const SUIT_TAGS: Readonly<Record<MahjongSuit, TileTagId>> = {
  characters: "characters",
  circles: "dots",
  bamboo: "bamboo",
  winds: "wind",
  dragons: "dragon",
  flowers: "flower",
  seasons: "season",
};

const PARENT_TAGS = new Map(TAGS.map(({ id, parent }) => [id, parent]));

/** The codes of the fives of characters, circles and bamboo: the tiles a set may make red.
 *
 * @example
 * ```ts
 * import { RED_FIVE_CODES } from "@johnmorrisdotca/jarajara/faces";
 * console.log(RED_FIVE_CODES);
 * ```
 */
export const RED_FIVE_CODES = ["e", "n", "w"] as const;

/** Classify a catalogue face by its suit and whether it has a riichi red variant. */
export function tagsForFace(suit: MahjongSuit, code: string): readonly TileTagId[] {
  const tags = new Set<TileTagId>();
  const add = (tag: TileTagId) => {
    for (let id: TileTagId | undefined = tag; id !== undefined && !tags.has(id); id = PARENT_TAGS.get(id)) {
      tags.add(id);
    }
  };
  add(SUIT_TAGS[suit]);
  if ((RED_FIVE_CODES as readonly string[]).includes(code)) add("red-five");
  return [...tags].sort();
}
