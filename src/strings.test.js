import { describe, expect, it } from "vitest";
import { CLI_STRINGS, LAYOUT_NAMES_FR, LAYOUT_NAMES_JA, LAYOUT_NAMES_ZH } from "./cliWords.ts";
import { ALL_LAYOUTS } from "./layouts.ts";
import { groupWords, readNotation, setInventory, TILE_GROUPS, tileName } from "./names.ts";
import { STRINGS } from "./ui/strings.ts";

const braces = (line) => [...new Set([...line.matchAll(/\{(\w+)\}/g)].map((found) => found[1]))].sort();

describe("every language has every word", () => {
  for (const [code, layoutNames] of [
    ["ja", LAYOUT_NAMES_JA],
    ["zh", LAYOUT_NAMES_ZH],
    ["fr", LAYOUT_NAMES_FR],
  ]) {
    it(`${code}: the tags' and the command line's words, with the same braces as the English`, () => {
      for (const table of [STRINGS, CLI_STRINGS]) {
        expect(Object.keys(table[code])).toEqual(Object.keys(table.en));
        for (const key of Object.keys(table.en)) {
          expect(table[code][key].trim(), key).not.toBe("");
          // Every place English fills is kept ("pairs" or "pair" is a word only English needs), and a line may also
          // name the layout, as the Japanese layout list does.
          const own = braces(table[code][key]);
          for (const name of braces(table.en[key]))
            if (name !== "pairsWord") expect(own, `${key} {${name}}`).toContain(name);
          for (const name of own) expect([...braces(table.en[key]), "name"], `${key} {${name}}`).toContain(name);
        }
      }
    });

    it(`${code}: every tile, group and layout has a name`, () => {
      for (const { face } of setInventory()) expect(tileName(face.code, code), face.code).not.toBe(face.code);
      for (const group of TILE_GROUPS) expect(groupWords(group, code), group).toBeTruthy();
      for (const layout of ALL_LAYOUTS) expect(layoutNames[layout.key], layout.key).toBeTruthy();
    });
  }

  it("names the tiles in Simplified Chinese as a mahjong table does", () => {
    expect(readNotation("1m5p9s1z5z6z7z").map((code) => tileName(code, "zh"))).toEqual([
      "一万",
      "五筒",
      "九条",
      "东风",
      "白板",
      "发财",
      "红中",
    ]);
  });

  it("names the tiles in French as a mahjong table does", () => {
    expect(readNotation("1m5p9s1z5z6z7z").map((code) => tileName(code, "fr"))).toEqual([
      "1 de caractères",
      "5 de cercles",
      "9 de bambous",
      "vent d'Est",
      "dragon blanc",
      "dragon vert",
      "dragon rouge",
    ]);
    expect(tileName("?", "fr")).toBe("?");
    expect(groupWords("honours", "fr")).toBe("Honneurs");
  });
});
