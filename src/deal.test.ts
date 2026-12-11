import { describe, expect, it } from "vitest";

import { freePairs, geometryOf, shuffleTiles } from "./index.ts";

describe("shuffling a partly cleared layout", () => {
  const geometry = geometryOf({
    size: 4,
    key: "a tower and a tile",
    slots: [
      { x: 0, y: 0, z: 0 },
      { x: 6, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 0, y: 0, z: 2 },
    ],
  });

  it("lays one playable pair when removing it will leave a blocked stack", () => {
    const cells = "aabb";
    expect(freePairs(geometry, cells, "group")).toEqual([]);
    const shuffled = shuffleTiles(geometry, cells, "group", 1)!;
    expect([...shuffled].sort().join("")).toBe(cells);
    expect(freePairs(geometry, shuffled, "group")).toEqual([[1, 3]]);
    expect(shuffleTiles(geometry, cells, "group", 1)).toBe(shuffled);
  });

  it("cannot help when the only matching tiles are stacked on each other", () => {
    expect(shuffleTiles(geometry, "a.a.", "group", 1)).toBeNull();
  });
});
