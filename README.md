<p align="center"><a href="https://johnmorrisdotca.github.io/jarajara/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/thumbnail.png" alt="Jarajara: the Turtle, a mahjong solitaire layout of the package's own tiles, a few pairs taken." width="1200"></picture></a></p>

<h1 align="center">Jarajara <sub>ジャラジャラ</sub> — Mahjong tiles and mahjong solitaire</h1>

<p align="center"><strong>Mahjong tiles for JavaScript and TypeScript.</strong><br>
The 144-tile set in 42 faces, drawn as SVG, with backs and cloths; custom elements for one tile, a rack, a layout to play, a table and viewers of the set; the stacked layouts tile games are played on; which tiles are free, which match, dealing and shuffling; a game written as text; Awase, the matching solitaire, alone or at a table of two to four with a computer player; and a command line. Seeded, and every deal can be cleared. No dependencies.</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/jarajara/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/jarajara/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jarajara"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/jarajara?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/jarajara/docs/api/main/index.html"><img alt="9.8 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-9.8%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jarajara#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/jarajara/"><strong>Play Awase →</strong></a> · <a href="https://johnmorrisdotca.github.io/jarajara/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/jarajara/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/jarajara/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page header with the language chooser, the Docs and API reference links, five cloth patches and the Help switch, Awase on the Turtle, a layout of 144 solid mahjong tiles stacked five layers high, centred in a frame on a green cloth with six pairs already taken, the line 132 tiles left and 12 pairs you can take, the New deal, Undo, Hint, Shuffle and Flip buttons, and the layout, challenge and level options under it" width="600">
</picture>
<br><em>The demo on a desk: Awase on the Turtle, six pairs taken.</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: Awase on Fuji with the free tiles lit and the blocked ones washed, the line 残り84枚・取れる組11, the buttons 新しく配る, 戻す, ヒント, 混ぜる and 反転, and under them the layout and challenge choices in Japanese" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
</td>
</tr>
</table>

Jarajara is the tiles; the games are played on them. The first is **Awase**
(合わせ), the matching solitaire many know as Mahjong Solitaire or Shanghai:
take the tiles away two at a time, two that match and that are both free,
until the layout is clear. It is played at
[itsutsu.com](https://itsutsu.com/games/mahjong), which this package was taken
out of, and in [the demo](https://johnmorrisdotca.github.io/jarajara/), with
nothing to install.

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/jarajara
```

```ts no-run
import { canTake, freePairs, geometryOf, isCleared, layoutFor, takePair } from "@johnmorrisdotca/jarajara";
import { checkAwase, generateAwase } from "@johnmorrisdotca/jarajara/awase";
import { layoutSvg } from "@johnmorrisdotca/jarajara/faces";

const deal = generateAwase(15, "medium", 12345);   // the Turtle, 144 tiles, from seed 12345
const geometry = geometryOf(layoutFor(15)!);       // what stands on and beside every slot, worked out once

let cells = deal.givens;                           // a face letter a slot, "." for one taken
const [a, b] = freePairs(geometry, cells, "group")[0]!;
if (canTake(geometry, cells, "group", a, b)) cells = takePair(cells, a, b);

document.querySelector("#board")!.innerHTML = layoutSvg(15, cells, { showFree: true })!;
isCleared(cells);                                  // not yet
checkAwase(15, deal.givens, deal.solution);        // { ok: true }: the deal's own answer clears it
```

And in a page, a game to play, with nothing else to set up:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-layout size="15" level="medium" seed="12345" controls timer cloth="green"></jarajara-layout>
```

Or from a terminal, with no code at all:

```sh
npx @johnmorrisdotca/jarajara deal --layout turtle --seed 12345
```

## Who it is for / こんな方に

- **Game sites and apps** that want tiles with the rules already right: a
  deal everybody plays alike from a seed, a finished game a server can check
  by playing it, and the faces drawn as text that goes into any page.
- **Anyone making a tile game of their own**, who wants the set, the free
  rule, the layouts and the drawing, and to write only the game.
- **Pages that just want the tiles**: a tile, a rack to sort and mix, a table
  of the whole set or a tile looked up by name, as one tag each, in English or
  Japanese.
- **People at a terminal**, who want to deal, check or look something up without
  writing code: [the command line](#the-command-line).

## Features / 特長

- **The whole set.** 144 tiles in 42 faces, each written as one letter, so a layout is a string; names in four languages; hands written in the notation riichi players use (`123m456p`).
- **Thirteen stacked layouts**, from a Dragon to a Palace of 576 tiles, each with the geometry of what lies on and beside every slot worked out once. The last two, the Wall (288 tiles) and the Palace (576), are dealt from two and four sets of tiles.
- **Awase, always clearable.** A deal is laid in reverse from a seed, so every deal can be cleared, at three levels. A finished game is written as text and checked by playing it, with no search, so a server can trust it.
- **Options, seven challenges and the day's game.** Hints, shuffles and undo given, limited or taken away; a clock and a goal laid over a deal; and `dailyAwase(date)`, the same game for everybody from the date alone.
- **Awase at a table** of two to four, with a computer in any seat.
- **Solid tiles drawn as SVG text**, in two designs (Jarajara's own, and FluffyStuff's riichi tiles), with five backs and the family's five cloths; a layout seen from the other side, and Find, which lights every tile that matches the one you point at.
- **Seven custom elements**: `<jarajara-tile>`, `<jarajara-rack>`, `<jarajara-layout>`, `<jarajara-table>`, `<jarajara-viewer>`, `<jarajara-group>` and `<jarajara-set>`, with no framework needed and recipes for React, Vue, Svelte and Angular.
- **Sounds, off until asked**: tile clacks, fetched the first time one plays.
- **A command line** that deals, checks a solve, gives the day's game, looks tiles up and plays computers at a table.
- **English and Japanese** everywhere; **Chinese** and **French** in the tags and the command line.
- **No dependencies**, and every function is pure: it returns new values and never changes what it was given.

### What's in it / 収録内容

Each picture is the real thing, drawn by the package's own tags and taken from [the demo](https://johnmorrisdotca.github.io/jarajara/) with `pnpm screenshots:readme`, in light and dark. The deal is the same seed every time.

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/awase-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/awase-desk-light.webp" alt="Awase on the Turtle on a desk, with the free tiles lit: a layout of solid ivory mahjong tiles with numerals, dots, bamboo, winds, dragons, flowers and seasons stacked five layers high on a green felt, the line 132 tiles left and 12 pairs you can take, the clock at 0:00, and the New deal, Undo, Hint, Shuffle and Flip buttons" width="400">
</picture>
<br><em><strong>Awase.</strong> Take two matching free tiles at a time until the layout is clear; every deal can be cleared.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/challenge-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/challenge-desk-light.webp" alt="The Spark challenge on the Torii on a desk: the gate-shaped layout of tiles with one tile ringed in gold, the line 58 tiles left and 9 pairs you can take, the line The spark is on south wind, the clock counting down from 3:00, and the New deal, Undo, Hint, Shuffle and Flip buttons" width="400">
</picture>
<br><em><strong>The challenges.</strong> Seven goals and clocks laid over a deal: here the spark must be passed on before time runs out.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/tiles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/tiles-desk-light.webp" alt="The One tile panel of the demo on a desk: a box to pick a tile (east wind), a design (jarajara) and a back, the size buttons Small, Medium and Large with Large chosen, one large east wind tile on green felt, the code that makes it, and beside it The backs panel with jade, bamboo, blue, red, ink and riichi backs to choose from" width="400">
</picture>
<br><em><strong>One tile.</strong> Any tile, face up or down, in any design and back, turned by a tap.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/rack-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/rack-desk-light.webp" alt="The rack panel of the demo on a desk: a row of fourteen tiles in front of you on green felt, sorted and grouped by suit with gaps between the characters, circles, bamboo and honours, above rows of buttons to hide and show, turn, sort, group, take and add tiles, mark and spin them" width="400">
</picture>
<br><em><strong>A rack.</strong> A hand in front of you, to sort, group, mix, raise and mark.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/set-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/set-desk-light.webp" alt="The set panel of the demo on a desk: a tile looked up by name, east wind with its code, suit, rank, copies in the set and points, a group of the four winds, and the whole set as an inventory of the 42 faces with how many of each, on green felt" width="400">
</picture>
<br><em><strong>The whole set.</strong> Look a tile up, show a group, or count the 42 faces and their copies.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/layouts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/layouts-desk-light.webp" alt="The layouts panel of the demo on a desk: small pictures of all thirteen layouts (Tiny, Torii, Fuji, Castle, Turtle, Pagoda, Fortress, Pyramid, Bridge, Butterfly, Dragon, Wall and Palace) with their tile counts, and under them one layout lined up as a grid of tiles sorted by layer" width="400">
</picture>
<br><em><strong>Thirteen layouts.</strong> From eight tiles to the Palace of 576, each with the geometry of what lies on and beside every slot.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/table-desk-light.webp" alt="The table panel of the demo on a desk: a choice of two, three or four players, and a table on green felt with the Torii layout, a header showing East and Computer 1 with their scores, and the line East, take a pair" width="400">
</picture>
<br><em><strong>A table.</strong> Awase for two to four, with a computer in any seat that is not a person's.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/designs-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/designs-desk-light.webp" alt="The designs panel of the demo on a desk: the choice of jarajara, riichi and riichi-black designs, the Torii layout and a rack of tiles on green felt beside the whole set of faces, and under them the code for the design and the sounds panel" width="400">
</picture>
<br><em><strong>Designs.</strong> Jarajara's own tiles, and FluffyStuff's riichi tiles in regular and black.</em>
</td>
</tr>
</table>

[Rack builder and iframe guide](docs/ELEMENTS.md#embed-a-rack).

## Use it in your project / プロジェクトで使う

Jarajara is four things, each usable without the others: **the rules** (the set, the layouts, free tiles, matching, dealing, Awase and the table, as plain functions over strings), **the drawing** (SVG text), **the tags** (custom elements that draw and play them in a page) and **the command line**. The table under [API](#api) says which entry holds which.

### Install under another name / 別の名前でインストール

```sh
npm install mahjong@npm:@johnmorrisdotca/jarajara
```

```ts no-check
import { MAHJONG_FACES } from "mahjong";
console.log(MAHJONG_FACES.length);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/jarajara
pnpm add @johnmorrisdotca/jarajara
yarn add @johnmorrisdotca/jarajara
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler loads the tags from a CDN (`@1` is the major version).

### 1. The API alone, on a server / 1. サーバーで API だけを使う

```ts no-check
import { generateAwase, checkAwase } from "@johnmorrisdotca/jarajara/awase";

const { givens } = generateAwase(15, "medium", 12345);   // send `givens` to the browser; keep the seed and the answer
checkAwase(15, givens, answerFromThePlayer);              // { ok: true } or { ok: false, reason, code }, with no search
```

Importing the main entry, `/awase` or `/table` on a server is safe: they touch no page. So are `/faces` (it makes strings) and `/element` (the classes extend nothing where there is no page).

### 2. One tag, no bundler / 2. バンドラーなしでタグを使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-tile code="east" size="large" flip></jarajara-tile>
<jarajara-layout id="game" size="15" controls></jarajara-layout>
<script>
  document.getElementById("game").addEventListener("jarajara-clear", (event) => console.log(event.detail.moves));
</script>
```

### 3. A bundler, and a framework / 3. バンドラーとフレームワークを使う

`import "@johnmorrisdotca/jarajara/element/define"` once, in code that runs in the browser, and the seven tags are tags like any other. They draw inside a shadow root, speak through bubbling DOM events (`jarajara-take`, `jarajara-clear` and the rest, each with a `detail`), and are set by attributes, each read again when it changes.

```jsx
// React 19
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/jarajara/element/define";

export function Game({ seed, onCleared }) {
  const game = useRef(null);
  useEffect(() => {
    const listen = (event) => onCleared(event.detail.moves);
    game.current?.addEventListener("jarajara-clear", listen);
    return () => game.current?.removeEventListener("jarajara-clear", listen);
  }, [onCleared]);
  return <jarajara-layout ref={game} size="15" level="medium" seed={seed} controls />;
}
```

```vue
<!-- Vue 3: tell the compiler the tags are not Vue components -->
<script setup>
import "@johnmorrisdotca/jarajara/element/define";
defineProps({ seed: Number });
</script>
<template>
  <jarajara-layout size="15" level="medium" :seed="seed" controls @jarajara-clear="(event) => console.log(event.detail.moves)" />
</template>
<!-- in vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("jarajara-") } } }) -->
```

```svelte
<!-- Svelte 5 -->
<script>
  import "@johnmorrisdotca/jarajara/element/define";
  let { seed } = $props();
  let game;
  $effect(() => {
    const listen = (event) => console.log(event.detail.moves);
    game.addEventListener("jarajara-clear", listen);
    return () => game.removeEventListener("jarajara-clear", listen);
  });
</script>
<jarajara-layout bind:this={game} size="15" level="medium" seed={seed} controls></jarajara-layout>
```

```ts no-check
// Angular: a standalone component with CUSTOM_ELEMENTS_SCHEMA
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/jarajara/element/define";

@Component({
  selector: "app-game",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<jarajara-layout size="15" level="medium" seed="12345" controls (jarajara-clear)="cleared($event)"></jarajara-layout>`,
})
export class Game {
  cleared(event: Event) { console.log((event as CustomEvent).detail.moves); }
}
```

In Next.js or any server-rendering framework, import the define entry from a client component, so the tags are defined in the browser.

React, Vue and Svelte set a **property** on a custom element that has one of the attribute's name, so `<jarajara-tile flip>` would be `tile.flip = true`. Four names are methods too (`flip` on a tile, `group` and `mark` on a rack, `undo` on a layout) and three are read-only values (`seed`, `cells` and `mirror` on a layout): assigning one sets the attribute, and the method still works, so these all do what they say in every framework. `pnpm test:frameworks` builds a page in each of the four and a plain one from the packed tarball, with a layout, a flippable tile and a listener, opens each in Chromium and WebKit, plays the layout to its end and taps the tile, and `e2e/properties.demo.mjs` holds the assignments.

### What a developer gets / 開発向けの特長

- **Typed results**, with a doc comment on every export. Every function is pure and returns new values.
- **No dependencies.** ES modules, an entry per concern, and `sideEffects` set so that only the define entry has an effect.
- **Where it runs.** See [Browser support](#browser-support); on a server, Node 22 or later.

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print. The tags have a complete reference of their own in [docs/ELEMENTS.md](docs/ELEMENTS.md).

### A game on a page with no script of your own / 自分でスクリプトを書かずにページで遊ぶ

Save this as a file and open it: the Turtle, dealt from a seed, with the buttons, the clock and the line that says how the game stands. The tags are defined when the module is imported, and `@1` is the major version.

```html
<!doctype html>
<meta charset="utf-8">
<title>Awase</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-layout size="15" level="medium" seed="12345" controls timer show-free cloth="green"></jarajara-layout>
<p id="log"></p>
<script>
  document.querySelector("jarajara-layout").addEventListener("jarajara-clear", (event) => {
    document.getElementById("log").textContent = `Cleared in ${event.detail.moves.length / 4} pairs and ${event.detail.seconds} seconds`;
  });
</script>
```

### Deal on a server, and check what comes back / サーバーで配ってプレイヤーの手を確認する

The server makes a deal, sends the tiles to the browser and keeps the answer. When the player sends a finished game, `checkAwase` plays it on the deal in a few thousand steps, with no search, and says whether it clears the layout and, if not, why.

```ts
import { checkAwase, generateAwase } from "@johnmorrisdotca/jarajara/awase";

const deal = generateAwase(4, "easy", 7);                       // the Tiny layout: 8 tiles, 4 pairs
console.log(deal.givens, deal.solution);                       // the tiles, a letter a slot; the answer, two slots a pair
console.log(checkAwase(4, deal.givens, deal.solution));        // the deal's own answer clears it
console.log(checkAwase(4, deal.givens, "0001"));               // a pair the rules do not allow
console.log(checkAwase(4, deal.givens, ""));                   // no moves at all
```

```text
LssIdCCd 0704060500030102
{ ok: true }
{ ok: false, reason: 'a move the rules do not allow', code: 'move-not-allowed' }
{ ok: false, reason: 'tiles are left on the layout', code: 'tiles-left' }
```

### Look a tile up, and write a hand / 牌を調べて手牌を書く

Tiles are found by a code, a name in English or Japanese, or the notation riichi players write hands in, and a hand is written back the same way.

```ts
import { findFace, readTiles, setInventory, tileName, writeNotation } from "@johnmorrisdotca/jarajara";

console.log(findFace("three circles")?.code, findFace("三筒")?.code, findFace("7z")?.code);
console.log(readTiles("123m456p east plum"));
console.log(writeNotation(["a", "b", "c", "B"]), tileName("B", "ja"), setInventory().length, "faces");
```

```text
l l F
[ 'a', 'b', 'c', 'm', 'n', 'o', 'B', 'I' ]
123m1z 東 42 faces
```

### A rack in a page / ページに牌立てを置く

A rack lines tiles up in front of you. Give it a hand in notation, let a tap pick tiles up, and call its methods; each answers a promise that settles when the tiles have stopped moving.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-rack id="hand" tiles="234m567p3456s11z77z" pick capacity="14" cloth="green"></jarajara-rack>
<button onclick="hand.sort().then(() => hand.group('suit'))">Sort and group</button>
<button onclick="hand.mixUp(7)">Mix up</button>
<script>
  hand.addEventListener("jarajara-pick", (event) => console.log(event.detail));   // { index, code, lifted }
</script>
```

See [more examples](docs/guides/more-examples.md).

[その他の使用例](docs/guides/more-examples.md)をご覧ください。

## The command line / コマンドライン

```sh
npx @johnmorrisdotca/jarajara --help       # or: npm install -g @johnmorrisdotca/jarajara, then `jarajara`
```

For a terminal, a script or a teacher's handout: the same deals, checks and tiles as the functions, with nothing to write. Every deal comes from its seed, so the same command prints the same tiles on every machine. It has six commands: `layouts`, `deal`, `daily`, `check`, `play` and `tile`; and it speaks English, Japanese, Chinese and French. [docs/COMMAND-LINE.md](docs/COMMAND-LINE.md) shows each command's output and lists every command and option.

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/jarajara/docs/) includes bilingual guides, local search, signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/jarajara/api.html) preserves export anchors.

See [the entry-point table](docs/guides/api-theming-and-limits.md#api--api-リファレンス).

[エントリーの一覧](docs/guides/api-theming-and-limits.md#api--api-リファレンス)をご覧ください。

## Theming / 見た目の設定

See [theming properties, cloth colours and element parts](docs/guides/api-theming-and-limits.md#theming--見た目の設定).

[見た目の設定、卓布の色、要素のパーツ](docs/guides/api-theming-and-limits.md#theming--見た目の設定)をご覧ください。

## Limits / 上限と範囲

See [the supported ranges for layouts, seeds, moves and sounds](docs/guides/api-theming-and-limits.md#limits--上限と範囲).

[配置、シード、操作、音の対応範囲](docs/guides/api-theming-and-limits.md#limits--上限と範囲)をご覧ください。

## Accessibility / アクセシビリティ

- **Tiles and boards are named in English, Japanese, Chinese or French.** A single tile, a rack's tiles and the viewers' tiles have a name a screen reader says ("east wind", 東), and a layout is labelled with how many tiles are left. The board's line of how the game stands ("132 tiles left · 12 pairs you can take") and its notes ("That tile is not free") are a polite live region, so a change is spoken without moving focus.
- **A tile is not told by its picture alone.** Every suit tile and wind carries its number or letter small in the corner, for a reader who does not count dots at a glance or read 東 as east, and with `show-free` a blocked tile is washed darker, which is a second sign beside the free tile's full colour.
- **The keyboard.** A flippable tile and a rack's tiles are keyboard controls: Tab to one, Enter or Space to turn it or pick it up, and the arrow keys to move along a rack. The buttons of a game (New deal, Undo, Hint, Shuffle, Flip) are native buttons at least 44 pixels high, and so are the demo's options.
- **Reduced motion.** A tile turning, a rack rearranging, a spin and a pair lifting off are all skipped under `prefers-reduced-motion: reduce`.
- **Colour and contrast.** The tiles are light objects with fixed colours, and every tile is drawn with a seam and a raised edge so that a row of tiles can be counted in every design, black ones included; the colour pairs of the felts have not been measured against WCAG contrast ratios.
- **Sound is optional** and never the only sign of anything: off unless a page turns it on, and every move also changes the picture and the live line.
- **Not yet: playing a layout by keyboard.** A layout's tiles are played by pointer; moving between the free tiles and choosing one is on the [Roadmap](#roadmap). A page that needs it today can call `take(a, b)` and `hint()` from its own controls, as the demo's buttons do. Touch targets inside a layout are the tiles' own size, which depends on the board's box.
- **Not yet: Japanese read by a native reader** (see [Languages](#languages)).

## Browser support / 対応ブラウザー

The browser requirements, tested engines and server-safe entry points are detailed in [Browser support](docs/browser-support.md).

## Languages / 対応言語

English, Japanese, Chinese (`zh`) and French (`fr`). A tag speaks its own `lang`, or the nearest one above it, or the page's, and follows the page's language when it changes. The words of the tags are `STRINGS` (in `@johnmorrisdotca/jarajara/element`), the tiles' names are `faceWords` and `faceWordsJa` (`tileName(code, language)`), and the command line has its own words in `src/cliWords.ts`. **Japanese: included; not yet reviewed by a native reader. Corrections welcome.** Every string of the tags and the command line is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md), made from the source by `pnpm docs:make` and held by a test, Chinese in [docs/strings-zh.md](./docs/strings-zh.md), French in [docs/strings-fr.md](./docs/strings-fr.md); a wrong one is a *Fix a translation* issue away: [open one](https://github.com/johnmorrisdotca/jarajara/issues/new?template=fix-a-translation.md).

## Roadmap / 今後の予定

Not here yet, and each welcome as an [issue](https://github.com/johnmorrisdotca/jarajara/issues):

- Playing a layout by keyboard: moving between the free tiles and choosing one.
- A board turned a quarter, and free rotation. `docs/LOOK.md` says what they would take.
- More layouts: [suggest one](https://github.com/johnmorrisdotca/jarajara/issues/new?template=suggest-a-layout.md).

Left out on purpose: any account, ranking or storage. A page keeps its own games: `jarajara-take` and `jarajara-deal` hand over what is needed, `moves` is the game as text and `restore(moves)` plays it back. The first five layouts, and every deal made on them, never change.

## Architecture / 構成

The [record and source-layout guide](docs/guides/records-and-seeds.md#source-layout) explains the architecture; [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) preserves the complete tree.

## The name / 名前について

*Jarajara* (ジャラジャラ) is the sound of mahjong tiles being shuffled, the
rattle of a hundred and forty-four of them washed together face down on the
table before a game. It is said in four beats, *ja-ra-ja-ra*. *Awase* (合わせ)
is "matching", "putting together", from *awaseru* (合わせる), to join two
things into a pair.

## Where it comes from, and where it is used / 由来と利用例

Jarajara was built for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games
played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began
with. Its [Mahjong](https://itsutsu.com/games/mahjong) was made there, with its layouts, its deals and its table for
two to four, and once the tiles and the solitaire stood alone it seemed worth sharing them. The deals and table games
the site made before the move are made again, exactly, on every build.

### Used by / 利用例

- [Itsutsu](https://itsutsu.com), for its Mahjong: the tiles, the layouts, the deals, the check and the table.

Using Jarajara in something? Open an *Add my project* issue and we will add you.

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Jarajara is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Jarajara.** The demos of all thirty-two share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm check              # Biome lint, strict types, build, Vitest coverage floor, package and size checks
pnpm test --coverage    # run Vitest with coverage
pnpm test:package       # pack, install and import the package
pnpm test:cli           # run the CLI as a child process
pnpm test:demo          # Playwright with screenshots and axe accessibility checks
pnpm test:frameworks    # test React, Vue, Svelte, Angular and plain pages
pnpm site               # build site/
pnpm test:readme        # run the README examples
pnpm screenshots:readme # update the README pictures
pnpm docs:make          # update the strings reference
```

`pnpm check` で Biome の静的解析と Vitest のカバレッジ下限を確認します。`pnpm test:demo` では Playwright のスクリーンショット比較と axe の検査を実行します。

## Contributing / 貢献する

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development).

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the check or a deal run for a very long time, or text that gets out of a drawing into the page, is for the [security policy](./SECURITY.md), not a public issue.

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md). The latest release, 1.9.0, adds Simplified Chinese.

## Licence / ライセンス

MIT, © John Morris. The tile faces are drawn for this package and are under
the same licence. The riichi designs are FluffyStuff's (public domain) and the sounds Kenney's
(CC0): see [CREDITS.md](CREDITS.md).
