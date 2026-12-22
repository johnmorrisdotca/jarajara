---
title: API, theming and limits / API・見た目の設定・上限と範囲
section: explanation
order: 13
description: Package entries, style properties, cloth colours and supported limits. / エントリー、見た目の設定、卓布の色、対応する範囲をまとめています。
---

## API / API リファレンス

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/jarajara` | the set (`MAHJONG_FACES`, `faceOf`, `tilesMatch`, `matchClass`, `bonusRuleOf`, `setPairs`, `pairPoints`), names and lookup (`faceWords`, `tileName`, `findFace`, `findFaces`, `readTiles`, `writeTiles`, `readNotation`, `writeNotation`, `TILE_GROUPS`, `groupFaces`, `setInventory`, `copiesOf`, `countTiles`), arranging (`arrangeTiles`, `arrangeIndexes`, `groupTiles`, `mixTiles`, `sortSlots`, `readSlotKeys`, `describeSlot`), the layouts (`MAHJONG_LAYOUTS`, `MORE_LAYOUTS`, `ALL_LAYOUTS`, `layoutFor`, `layoutExtent`), the board (`geometryOf`, `isFree`, `freeSlots`, `freePairs`, `blockedBy`, `canTake`, `takePair`, `tilesLeft`, `isCleared`, `hintFor`, `matchesOf`), dealing (`layPairs`, `pairsLeft`, `shuffleTiles`), games as text (`encodeMoves`, `decodeMoves`, `playSolve`, `dealFits`), `seededRandom` and `shuffled` |
| `@johnmorrisdotca/jarajara/awase` | `generateAwase(size, level, seed)`, `checkAwase(size, givens, answer)`, `freshAwaseSeed(rule)`, `bonusRuleOfSeed`, `clearRate`; options and challenges: `AWASE_CHALLENGES`, `awaseRules`, `startRun`, `runTake`, `runShuffle`, `runUndo`, `runHint(run, chosen?)`, `runStart`, `runTick`, `runRemaining`, `runPairs`, `runMarked`, `readRun`, `dailyAwase` |
| `@johnmorrisdotca/jarajara/table` | `startTable`, `readTable`, `tablePairs`, `playAtTable`, `takeAtTable`, `undoAtTable`, `computerPair`, `encodeTable`, `decodeTable`, `seatName`, `SEAT_WINDS` |
| `@johnmorrisdotca/jarajara/faces` | `tileSvg`, `tileFaceSvg`, `tileFaceSymbols`, `faceWords`, `layoutSvg`, `layoutBox`, `layoutFrame`, `tileAt`, `TILE_BOX`, the block (`blockColours`, `blockSvg`, `shadowSvg`, `faceEdgeSvg`, `TILE_DEPTH`, `TILE_MIRRORS`), the backs (`tileBackSvg`, `tileBackFace`, `backBase`, `TILE_BACKS`), designs (`jarajaraDesign`, `loadTileDesign`, `TILE_DESIGNS`, `redFiveIndexes`), cloths (`JARAJARA_CLOTHS`, `CLOTHS`, `isCloth`, `clothVars`), and the colours `TILE_INK`, `TILE_BODY`, `TILE_MARKS` |
| `@johnmorrisdotca/jarajara/tile-sounds` | `createTileSounds`, `TILE_SOUND_KINDS`, `MOST_SOUNDS_AT_ONCE`, `soundTimes` |
| `@johnmorrisdotca/jarajara/sounds` | `TILE_SOUND_DATA`, the recordings as base64 AAC |
| `@johnmorrisdotca/jarajara/designs/riichi` | `RIICHI`: the regular riichi tiles as drawings, over a hundred kilobytes |
| `@johnmorrisdotca/jarajara/designs/riichi-black` | `RIICHI_BLACK`: the black riichi tiles as drawings, over a hundred kilobytes |
| `@johnmorrisdotca/jarajara/element` | the element classes (`JarajaraTile`, `JarajaraRack`, `JarajaraLayout`, `JarajaraTable`, `JarajaraGroup`, `JarajaraSet`, `JarajaraViewer`), `hintPair`, `setPageSounds`, `MOST_SOUNDING`, `rackPlaces`, `rackWidth`, `ELEMENT_SIZES`, `STRINGS`, `followLanguage`, `languageOf`, `allowanceOf` |
| `@johnmorrisdotca/jarajara/element/define` | defines the seven tags on the page, for its effect |

Every function is pure: it returns new values and never changes what it was
given.

## Theming / 見た目の設定

Nothing here is branded. The tiles are light objects and their colours are fixed, since a tile looks the same on any table (`TILE_INK`, `TILE_BODY` and `TILE_MARKS` hold them, to read); the table under them is the page's. The tags are themed by custom properties, which pass into their shadow roots, so a page sets only the ones it wants different, on the tag or above it:

| Property | What it styles | Default |
| --- | --- | --- |
| `--jarajara-tile-width` | the width of a tile in `<jarajara-tile>` and in the viewers, when no `size` or `width` says | `48px` |
| `--jarajara-pad` | the padding between a cloth's rim and the board | `14px` |
| `--jarajara-box` | the board's box, as a ratio, under `box` | the ratio `box` names |
| `--jarajara-felt` | a cloth's felt | set by `cloth` |
| `--jarajara-felt-deep` | a cloth's deep edge | set by `cloth` |
| `--jarajara-felt-ink` | the ink written on a cloth, and its rim | `#f3efe4` |
| `--jarajara-focus` | the ring round a tile, a rack's tile or a viewer's choice that has the keyboard | `#b5452c` |
| `--jarajara-marker` | the dot of a marked tile | `#f2b134` |
| `--jarajara-note` | the board's line of notes, such as "That tile is not free" | `#b5452c` |
| `--jarajara-flip-ms` | how long a tile takes to turn over | `520ms` |

```css
jarajara-layout { --jarajara-pad: 8px; --jarajara-note: #7a1f12; }
jarajara-tile { --jarajara-tile-width: 64px; --jarajara-flip-ms: 300ms; }
```

A `cloth` is one choice of the three felt properties, which `clothVars(name)` gives as an object for a page that wants the felt without a tag:

| Cloth | Felt | Deep edge | Ink |
| --- | --- | --- | --- |
| `green` | `#2f5d4a` | `#1f4135` | `#f3efe4` |
| `blue` | `#2865a6` | `#1a4677` | `#f3efe4` |
| `red` | `#a3342e` | `#7a231f` | `#f3efe4` |
| `black` | `#2f3236` | `#1b1d20` | `#ece8dc` |
| `wood` | `#e2ba7a` | `#c4954f` | `#2b1d0e` |

The buttons and the viewer's box are drawn light too, with dark text, whatever the page's theme; on a dark page the tags look best on a `cloth`. The demo's felt and cloth patches are the family's [`demo/family.css`](../../demo/family.css). The parts of the tags carry `part` names (`back`, `board`, `button`, `clock`, `controls`, `face`, `frame`, `marker`, `rack`, `seats`, `status` and `tile`) for anything a property cannot reach.

## Limits / 上限と範囲

All of these are held by tests, and the ones with a name are exported.

| Limit | Value | Where |
| --- | --- | --- |
| The set | 144 tiles in 42 faces | `MAHJONG_FACES`, `setInventory` |
| Layouts | thirteen, 8 to 576 tiles, widths 4, 8 to 17, 20 and 26 | `ALL_LAYOUTS`, `layoutFor` |
| Levels | `easy`, `medium`, `hard` | `generateAwase` |
| A seed | a whole number from 1 to 2,147,483,647 | `SEED_MOST`, `freshAwaseSeed` |
| Seeds for the identical rule | 1,500,000,000 to 1,599,999,999 | `AWASE_SAME_BLOCK`, `bonusRuleOfSeed` |
| A table | 2 to 4 players, a name up to 20 characters | `AWASE_TABLE` |
| Challenges | seven | `AWASE_CHALLENGES` |
| A solve | each pair is its two slots in four base-36 characters, a shuffle is `*` | `encodeMoves`, `decodeMoves` |
| What a check does | plays the moves once: a few thousand steps at most, no search | `checkAwase` |
| Clicks at once | 12 from one element, and 8 from one call of the sound player | `MOST_SOUNDING`, `MOST_SOUNDS_AT_ONCE` |
| A tile's width | at most 600 pixels, from `width` | `<jarajara-tile>`, the viewers |
| The riichi designs | over a hundred kilobytes of drawings each, fetched when first asked for | `/designs/riichi`, `/designs/riichi-black` |
| The recordings | tens of kilobytes as text, fetched when the first sound plays | `/sounds` |

Making a deal plays five deals out (see [Awase](tiles-and-rules.md#awase)), so a server that only checks should never make one: `checkAwase` plays only the moves it is given.

## Accessibility / アクセシビリティ

- **Tiles and boards are named in English, Japanese, Chinese or French.** A single tile, a rack's tiles and the viewers' tiles have a name a screen reader says ("east wind", 東), and a layout is labelled with how many tiles are left. The board's line of how the game stands ("132 tiles left · 12 pairs you can take") and its notes ("That tile is not free") are a polite live region, so a change is spoken without moving focus.
- **A tile is not told by its picture alone.** Every suit tile and wind carries its number or letter small in the corner, for a reader who does not count dots at a glance or read 東 as east, and with `show-free` a blocked tile is washed darker, which is a second sign beside the free tile's full colour.
- **The keyboard.** A flippable tile and a rack's tiles are keyboard controls: Tab to one, Enter or Space to turn it or pick it up, and the arrow keys to move along a rack. The buttons of a game (New deal, Undo, Hint, Shuffle, Flip) are native buttons at least 44 pixels high, and so are the demo's options.
- **Reduced motion.** A tile turning, a rack rearranging, a spin and a pair lifting off are all skipped under `prefers-reduced-motion: reduce`.
- **Colour and contrast.** The tiles are light objects with fixed colours, and every tile is drawn with a seam and a raised edge so that a row of tiles can be counted in every design, black ones included; the colour pairs of the felts have not been measured against WCAG contrast ratios.
- **Sound is optional** and never the only sign of anything: off unless a page turns it on, and every move also changes the picture and the live line.
- **Not yet: playing a layout by keyboard.** A layout's tiles are played by pointer; moving between the free tiles and choosing one is on the [Roadmap](#roadmap--今後の予定). A page that needs it today can call `take(a, b)` and `hint()` from its own controls, as the demo's buttons do. Touch targets inside a layout are the tiles' own size, which depends on the board's box.
- **Not yet: Japanese read by a native reader** (see [Languages](../../README.md#languages--対応言語)).

## Roadmap / 今後の予定

Not here yet, and each welcome as an [issue](https://github.com/johnmorrisdotca/jarajara/issues):

次の機能はまだありません。[イシュー](https://github.com/johnmorrisdotca/jarajara/issues)を歓迎します。

- Playing a layout by keyboard: moving between the free tiles and choosing one.
  キーボードで配置を遊ぶ機能です。取れる牌の間を移動して選べるようにします。
- A board turned a quarter, and free rotation. `docs/LOOK.md` says what they would take.
  盤を90度回したり、自由に回転させたりする機能です。必要な作業は `docs/LOOK.md` に書いてあります。
- More layouts: [suggest one](https://github.com/johnmorrisdotca/jarajara/issues/new?template=suggest-a-layout.md).
  配置の追加です。[新しい配置を提案できます](https://github.com/johnmorrisdotca/jarajara/issues/new?template=suggest-a-layout.md)。

Left out on purpose: any account, ranking or storage. A page keeps its own games: `jarajara-take` and `jarajara-deal` hand over what is needed, `moves` is the game as text and `restore(moves)` plays it back. The first five layouts, and every deal made on them, never change.

アカウント、ランキング、保存機能は意図して入れていません。対局はページ側で保存します。`jarajara-take` と `jarajara-deal` が必要な情報を渡し、`moves` が対局を文字列で表し、`restore(moves)` で再生できます。最初の5つの配置と、それらで作る配りは変わりません。
