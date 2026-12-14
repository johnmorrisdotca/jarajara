// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../element-define.ts";
import type {
  JarajaraGroup,
  JarajaraLayout,
  JarajaraRack,
  JarajaraTable,
  JarajaraTile,
  JarajaraViewer,
} from "../element.ts";
import { mixTiles } from "../index.ts";
import { readTable, tablePairs } from "../table.ts";

beforeEach(() => {
  document.documentElement.lang = "en";
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
});

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("a rack in a page", () => {
  it("keeps the raised, marked and turned tiles with their identities when tiles are added or removed", async () => {
    document.body.innerHTML = '<div><jarajara-rack tiles="12m3p"></jarajara-rack></div>';
    const rack = document.querySelector<JarajaraRack>("jarajara-rack")!;
    const changed = vi.fn();
    const taken = vi.fn();
    rack.parentElement!.addEventListener("jarajara-rack", changed);
    rack.addEventListener("jarajara-take", taken);
    rack.lift(1);
    rack.mark(2);
    await rack.toggle(2);

    await rack.add("east", "front");
    expect(rack.tiles).toEqual(["B", "a", "b", "l"]);
    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({
          lifted: [2],
          marked: [3],
          turned: [3],
        }),
      }),
    );

    expect(await rack.take("1m")).toBe("a");
    expect(taken).toHaveBeenCalledWith(expect.objectContaining({ detail: { code: "a", index: 1 } }));
    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({
          tiles: ["B", "b", "l"],
          lifted: [1],
          marked: [2],
          turned: [2],
        }),
      }),
    );
    expect(await rack.take("9s")).toBeNull();
    expect(taken).toHaveBeenCalledTimes(1);
  });

  it("picks a single tile by keyboard and reports the dealt index even in sorted order", async () => {
    document.body.innerHTML = '<jarajara-rack tiles="31m2m" pick="one"></jarajara-rack>';
    const rack = document.querySelector<JarajaraRack>("jarajara-rack")!;
    const picked = vi.fn();
    rack.addEventListener("jarajara-pick", picked);
    await rack.sort("rank");
    const slots = () => [...rack.shadowRoot!.querySelectorAll<HTMLElement>("[data-index]")];
    expect(slots().map((tile) => tile.dataset.index)).toEqual(["1", "2", "0"]);
    slots()[0]!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, composed: true }));
    expect(picked).toHaveBeenLastCalledWith(expect.objectContaining({ detail: { index: 1, code: "a", lifted: true } }));
    slots()[1]!.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, composed: true }));
    expect(picked).toHaveBeenLastCalledWith(expect.objectContaining({ detail: { index: 2, code: "b", lifted: true } }));
    expect(
      slots()
        .filter((tile) => tile.getAttribute("aria-pressed") === "true")
        .map((tile) => tile.dataset.index),
    ).toEqual(["2"]);
  });

  it("uses the supplied shuffle seed and takes a marked, raised or hidden tile to its new place", async () => {
    document.body.innerHTML = '<jarajara-rack tiles="123m45p1z" marked="2" lifted="4" turned="5"></jarajara-rack>';
    const rack = document.querySelector<JarajaraRack>("jarajara-rack")!;
    const original = rack.tiles;
    await rack.mixUp(37);
    const mixed = rack.tiles;
    expect(mixed).toEqual(mixTiles(original, 37));
    expect(mixed).not.toEqual(original);
    expect(rack.shadowRoot!.querySelector(".marker")?.closest(".slot")?.getAttribute("data-index")).toBe(
      String(mixed.indexOf("c")),
    );
    expect(rack.lifted).toEqual(["n"]);
    const down = rack.shadowRoot!.querySelector('[data-down="true"]');
    expect(down?.getAttribute("data-index")).toBe(String(mixed.indexOf("B")));
    expect(down?.querySelector(".face svg")).toBeNull();
  });
});

describe("an Awase layout in a page", () => {
  it("restores a saved game atomically and preserves its position when the board is turned or sorted", () => {
    document.body.innerHTML = '<jarajara-layout size="4" seed="7" controls hints="1"></jarajara-layout>';
    const game = document.querySelector<JarajaraLayout>("jarajara-layout")!;
    const taken = vi.fn();
    game.addEventListener("jarajara-take", taken);
    const original = game.cells;
    const pair = game.hint()!;
    expect(game.hint()).toBeNull();
    expect(game.take(...pair)).toBe(true);
    expect(taken).toHaveBeenCalledWith(
      expect.objectContaining({ detail: expect.objectContaining({ pair, tilesLeft: 6 }) }),
    );
    const saved = game.moves;
    const position = game.cells;

    expect(game.restore(saved + saved)).toBe(false);
    expect(game.restore("unreadable")).toBe(false);
    expect(game.cells).toBe(position);
    expect(game.moves).toBe(saved);
    expect(game.restore("")).toBe(true);
    expect(game.cells).toBe(original);
    expect(game.restore(saved)).toBe(true);
    expect(game.flipView()).toBe("horizontal");
    game.sortBy("-z y x");
    expect(game.cells).toBe(position);
    expect(game.moves).toBe(saved);
    expect(game.undo()).toBe(true);
    expect(game.cells).toBe(original);
  });

  it("shares a human move with the host, then lets the computer act after its delay", async () => {
    vi.useFakeTimers();
    document.body.innerHTML = '<jarajara-table size="4" seed="7" names="Hana" people="1" delay="20"></jarajara-table>';
    const game = document.querySelector<JarajaraTable>("jarajara-table")!;
    const played = vi.fn();
    game.addEventListener("jarajara-table", played);
    const pair = tablePairs(game.table!)[0]!;
    for (const slot of pair) {
      game
        .shadowRoot!.querySelector(`[data-slot="${slot}"]`)!
        .dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
    }
    expect(played).toHaveBeenCalledTimes(1);
    expect(played).toHaveBeenLastCalledWith(
      expect.objectContaining({ detail: expect.objectContaining({ seat: 0, pair }) }),
    );
    expect(game.shadowRoot!.querySelector('[aria-current="true"]')?.getAttribute("data-seat")).toBe("1");
    await vi.advanceTimersByTimeAsync(19);
    expect(played).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(played).toHaveBeenCalledTimes(2);
    expect(played).toHaveBeenLastCalledWith(expect.objectContaining({ detail: expect.objectContaining({ seat: 1 }) }));
    expect(readTable(game.table!)?.taken).toHaveLength(2);
  });
});

describe("tiles in a page", () => {
  it("changes the tile's accessible name with the page language and turns it over by keyboard", async () => {
    document.body.innerHTML = '<jarajara-tile code="east" flip></jarajara-tile>';
    const tile = document.querySelector<JarajaraTile>("jarajara-tile")!;
    const flipped = vi.fn();
    tile.addEventListener("jarajara-flip", flipped);
    expect(tile.getAttribute("aria-label")).toBe("east wind");
    expect(tile.getAttribute("role")).toBe("button");
    document.documentElement.lang = "ja";
    await vi.waitFor(() => expect(tile.getAttribute("aria-label")).toBe("東"));
    tile.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(tile.faceDown).toBe(true);
    expect(flipped).toHaveBeenLastCalledWith(expect.objectContaining({ detail: { code: "B", faceDown: true } }));
    expect(tile.getAttribute("aria-label")).not.toContain("東");
    tile.click();
    expect(tile.faceDown).toBe(false);
    expect(tile.getAttribute("aria-label")).toBe("東");
  });

  it("names a tile in French when the page is French", async () => {
    document.body.innerHTML = '<jarajara-tile code="east"></jarajara-tile>';
    const tile = document.querySelector<JarajaraTile>("jarajara-tile")!;
    document.documentElement.lang = "fr-CA";
    await vi.waitFor(() => expect(tile.getAttribute("aria-label")).toBe("vent d'Est"));
  });

  it("lets a viewer choose a face from a group and announces an empty result", () => {
    document.body.innerHTML = '<jarajara-viewer query="winds" editable></jarajara-viewer>';
    const viewer = document.querySelector<JarajaraViewer>("jarajara-viewer")!;
    const picked = vi.fn();
    viewer.addEventListener("jarajara-view", picked);
    expect(viewer.found).toEqual(["B", "C", "D", "E"]);
    const shadow = viewer.shadowRoot!;
    shadow.querySelector<HTMLButtonElement>('[data-pick="C"]')!.click();
    expect(shadow.querySelector(".card jarajara-tile")?.getAttribute("code")).toBe("C");
    expect(picked).toHaveBeenLastCalledWith(expect.objectContaining({ detail: { code: "C", query: "winds" } }));

    const input = shadow.querySelector("input")!;
    input.value = "???";
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, composed: true }));
    expect(viewer.found).toEqual([]);
    expect(shadow.querySelector('[role="status"]')?.textContent).toBe("No tile is called that.");
    expect(shadow.querySelector(".card")).toBeNull();
  });

  it("lets a hand override the named group and identifies which face was picked", () => {
    document.body.innerHTML = '<jarajara-group group="winds" captions="off"></jarajara-group>';
    const group = document.querySelector<JarajaraGroup>("jarajara-group")!;
    const picked = vi.fn();
    group.addEventListener("jarajara-view", picked);
    expect(group.shadowRoot!.querySelector("h3")?.textContent).toBe("Winds");
    expect(group.shown).toEqual(["B", "C", "D", "E"]);

    group.setAttribute("tiles", "13m1z");
    expect(group.shown).toEqual(["a", "c", "B"]);
    expect(group.shadowRoot!.querySelector("h3")).toBeNull();
    expect(group.shadowRoot!.querySelector(".name")).toBeNull();
    group.shadowRoot!.querySelector<HTMLElement>('[data-code="c"]')!.click();
    expect(picked).toHaveBeenCalledWith(expect.objectContaining({ detail: { code: "c" } }));
  });

  it("shows the same hand as counts per face or as individual tiles in the complete set", () => {
    document.body.innerHTML = '<jarajara-set tiles="11m13z"></jarajara-set>';
    const set = document.querySelector("jarajara-set")!;
    const shadow = set.shadowRoot!;
    expect(set.getAttribute("aria-label")).toBe("4 of 144 tiles");
    expect(shadow.querySelectorAll("figure")).toHaveLength(42);
    expect(shadow.querySelector('[data-code="a"] .copies')?.textContent).toBe("2/4");
    expect(shadow.querySelector('[data-code="b"][data-dim="true"] .copies')?.textContent).toBe("0/4");
    set.setAttribute("mode", "tiles");
    expect(shadow.querySelectorAll("figure")).toHaveLength(144);
    expect(shadow.querySelectorAll("figure:not([data-dim])")).toHaveLength(4);
    expect(shadow.querySelectorAll('figure[data-code="a"]:not([data-dim])')).toHaveLength(2);
  });
});
