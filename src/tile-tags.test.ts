import { describe, expect, it } from "vitest";
import { runCli } from "./cli.ts";
import { RIICHI } from "./designs/riichi.ts";
import { RIICHI_BLACK } from "./designs/riichi-black.ts";
import { JarajaraViewer } from "./element.ts";
import { RED_FIVE_CODES } from "./faces-entry.ts";
import { faceOf, facets, findFace, findFaces, MAHJONG_FACES, readTiles, setInventory, TAGS } from "./index.ts";
import { TAG_DEFINITIONS } from "./tile-tags.ts";

const codesOf = (text: string): string => findFaces(text).map(({ code }) => code).join("");

describe("face catalogue tags", () => {
  it("has unique ids, all languages and readings, and resolves every parent without a cycle", () => {
    const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
    expect(byId.size).toBe(TAGS.length);
    expect(TAGS).toHaveLength(11);
    for (const tag of TAG_DEFINITIONS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\u3041-\u3096ー]+$/);
      const used = MAHJONG_FACES.filter(({ tags }) => tags.includes(tag.id));
      expect(used.length, tag.id).toBeGreaterThan(0);
      for (const lang of ["en", "ja", "zh", "fr"] as const) {
        expect(tag[lang], `${tag.id} ${lang}`).toMatch(/\S/);
        expect(tag.search[lang].length).toBeGreaterThan(0);
        for (const spelling of [tag[lang], ...tag.search[lang]]) {
          expect(spelling).toMatch(/\S/);
          expect(findFaces(spelling), spelling).toEqual(used);
        }
      }
      expect(findFaces(tag.reading), tag.reading).toEqual(used);
      expect(findFaces(tag.id), tag.id).toEqual(used);
      const seen = new Set([tag.id]);
      for (let parent = byId.get(tag.id)?.parent; parent !== undefined; parent = byId.get(parent)?.parent) {
        expect(byId.has(parent), parent).toBe(true);
        expect(seen.has(parent), parent).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("tags every face in order, includes every parent, and shares the records with inventory", () => {
    expect(MAHJONG_FACES).toHaveLength(42);
    expect(setInventory().map(({ face }) => face)).toEqual(MAHJONG_FACES);
    expect(setInventory().reduce((sum, { copies }) => sum + copies, 0)).toBe(144);
    const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
    for (const face of MAHJONG_FACES) {
      expect(faceOf(face.code)).toBe(face);
      expect(face.tags.length, face.code).toBeGreaterThan(0);
      expect(face.tags).toEqual([...new Set(face.tags)].sort());
      for (const id of face.tags) {
        const tag = byId.get(id);
        expect(tag).toBeDefined();
        if (tag?.parent !== undefined) expect(face.tags).toContain(tag.parent);
      }
    }
  });

  it("finds the intended kinds and rank across fields, in set order", () => {
    expect(codesOf("wind honours")).toBe("BCDE");
    expect(codesOf("bonus tiles")).toBe("IJKLMNOP");
    expect(codesOf("red fives")).toBe("enw");
    expect(codesOf("red-five dots")).toBe("n");
    expect(codesOf("west wind honours")).toBe("D");
    expect(codesOf("three dots suited tile")).toBe("l");
    expect(codesOf("フウハイ")).toBe("BCDE");
    expect(codesOf("奖励牌")).toBe("IJKLMNOP");
    expect(codesOf("cinq rouges")).toBe("enw");
    expect(findFaces("flarblequonk")).toEqual([]);
    expect(findFaces("")).toEqual([]);
  });

  it("keeps exact code, name, notation and legacy group lookups", () => {
    expect(codesOf("B")).toBe("B");
    expect(codesOf("b")).toBe("b");
    expect(codesOf("east wind")).toBe("B");
    expect(codesOf("东风")).toBe("B");
    expect(codesOf("vent d’Est")).toBe("B");
    expect(codesOf("bamboo flower")).toBe("L");
    expect(codesOf("bamboo")).toBe("stuvwxyzA");
    expect(codesOf("terminal")).toBe("aijrsA");
    expect(findFace("0p")).toBe(faceOf("n"));
    expect(findFace("wind honours")).toBeNull();
    expect(readTiles("123m 0p east plum")).toEqual(["a", "b", "c", "n", "B", "I"]);
  });

  it("gives the three faces that have red art in both designs their variant tag", () => {
    const tagged = findFaces("red fives");
    expect(tagged.map(({ code }) => code)).toEqual([...RED_FIVE_CODES]);
    for (const design of [RIICHI, RIICHI_BLACK]) {
      expect(Object.keys(design.red ?? {}).sort()).toEqual([...RED_FIVE_CODES]);
    }
    expect(tagged.every(({ rank, tags }) => rank === 5 && tags.includes("suited-tile"))).toBe(true);
  });

  it("combines text and filters and counts matching faces once per tag", () => {
    expect(findFaces("", { tag: ["wind", "honour"] })).toHaveLength(7);
    expect(findFaces("wind honours", { tag: "dragon" })).toEqual([]);
    expect(findFaces("bonus tiles", { tag: "season" }).map(({ code }) => code).join("")).toBe("MNOP");
    expect(facets().tags).toEqual({
      "suited-tile": 27,
      dots: 9,
      bamboo: 9,
      characters: 9,
      honour: 7,
      wind: 4,
      dragon: 3,
      bonus: 8,
      flower: 4,
      season: 4,
      "red-five": 3,
    });
    expect(facets("bonus tiles", { tag: "season" }).tags).toMatchObject({ bonus: 4, flower: 0, season: 4 });
    expect(facets("", { tag: ["wind", "honour"] }).tags.honour).toBe(7);
    expect(Object.values(facets("flarblequonk").tags).every((count) => count === 0)).toBe(true);
  });

  it("finds kinds in the tile viewer and returns the same tags in command-line JSON", () => {
    const viewer = new JarajaraViewer();
    let query = "";
    viewer.setAttribute = (_attribute, value) => {
      query = value;
    };
    viewer.getAttribute = () => query;
    expect(viewer.lookup("wind honours")).toBe(4);
    expect(viewer.found.join("")).toBe("BCDE");
    expect(viewer.lookup("flarblequonk")).toBe(0);
    const result = runCli(["tile", "bonus", "tiles", "--json"]);
    expect(result.code).toBe(0);
    expect(JSON.parse(result.out) as unknown).toMatchObject({
      tiles: findFaces("bonus tiles").map(({ code, tags }) => ({ code, tags })),
    });
  });
});
