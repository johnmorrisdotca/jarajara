# Finding tiles by kind

`findFaces` takes names and search words for each kind in English, Japanese, Simplified Chinese and French.
`TAGS` gives those kinds' names, Japanese readings and parent ids. Each face carries its tag ids, parents included.

```ts
import { facets, findFaces, TAGS } from "@johnmorrisdotca/jarajara";

console.log(findFaces("wind honours").map(({ code }) => code).join("")); // BCDE
console.log(findFaces("bonus tiles", { tag: "season" }).length);         // 4
console.log(findFaces("red fives").map(({ code }) => code).join(""));    // enw
console.log(facets("wind honours").tags.honour);                        // 4 faces
console.log(TAGS.find(({ id }) => id === "wind")?.fr);                   // Vent
```

Pass several tag ids to match any of them, or use an empty search with a tag filter to browse by id alone.
`facets()` counts each face under each of its tags. A face tagged `red-five` has red artwork in the riichi designs,
which you can draw with the `red` option. The tile viewer and the `tile` command accept the same searches.
