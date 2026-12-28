<p align="center"><a href="https://johnmorrisdotca.github.io/jarajara/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/thumbnail.png" alt="Jarajara: the Turtle, a mahjong solitaire layout of the package's own tiles, a few pairs taken." width="1200"></picture></a></p>

<h1 align="center">Jarajara <sub>ジャラジャラ</sub> — Mahjong tiles and mahjong solitaire</h1>

<p align="center"><strong>Mahjong tiles for JavaScript and TypeScript.</strong><br>
The 144-tile set in 42 faces, drawn as SVG, with backs and cloths; custom elements for one tile, a rack, a layout to play, a table and viewers of the set; the stacked layouts tile games are played on; which tiles are free, which match, dealing and shuffling; a game written as text; Awase, the matching solitaire, alone or at a table of two to four with a computer player; and a command line. Seeded, and every deal can be cleared. No dependencies.</p>

<p align="center" lang="ja"><strong>JavaScript と TypeScript で使える麻雀牌です。</strong><br>42種類、144枚の牌を、裏や卓布とともに SVG で描きます。牌1枚、牌立て、遊べる配置、卓、牌の一覧を表示するカスタム要素があります。牌を積み重ねた配置、取れる牌と一致する牌の判定、牌を配る・混ぜる機能、対局の文字列での記録もそろっています。組を取るひとり遊び「合わせ」は、ひとりでも、コンピューターが加わる2〜4人の卓でも遊べます。コマンドラインもあります。シードを使い、どの配りもすべての牌を取れます。依存パッケージはありません。</p>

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
<br><em lang="ja">デスクトップで見るデモです。亀の配置で「合わせ」を遊び、6組取ったところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: Awase on Fuji with the free tiles lit and the blocked ones washed, the line 残り84枚・取れる組11, the buttons 新しく配る, 戻す, ヒント, 混ぜる and 反転, and under them the layout and challenge choices in Japanese" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em lang="ja">スマートフォンで見る日本語のデモです。端末の明るい表示と暗い表示に対応しています。</em>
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

Jarajara は麻雀牌のパッケージで、ゲームはその牌を使って遊びます。最初のゲームは「合わせ」です。麻雀ソリティアや上海として知られるひとり遊びで、取れる牌の中から同じ組を2枚ずつ取り、配置の牌をすべて取ります。このパッケージの元になった [itsutsu.com](https://itsutsu.com/games/mahjong) と [デモ](https://johnmorrisdotca.github.io/jarajara/) で、インストールせずに遊べます。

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

ページに置けば、ほかの準備なしで遊べます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-layout size="15" level="medium" seed="12345" controls timer cloth="green"></jarajara-layout>
```

Or from a terminal, with no code at all:

コードを書かずに、端末からも使えます。

```sh
npx @johnmorrisdotca/jarajara deal --layout turtle --seed 12345
```

## Who it is for / こんな方に

- **Game sites and apps** that want tiles with the rules already right: a
  deal everybody plays alike from a seed, a finished game a server can check
  by playing it, and the faces drawn as text that goes into any page.

  **ゲームのサイトやアプリ**向けです。同じシードから全員に同じ牌を配り、サーバーで手を再生して完了した対局を確認できます。牌の図柄は、どのページにも置ける文字列として描きます。
- **Anyone making a tile game of their own**, who wants the set, the free
  rule, the layouts and the drawing, and to write only the game.

  **自分で牌を使ったゲームを作る方**向けです。牌一式、取れる牌のルール、配置、描画がそろっているので、ゲームの部分だけを書けます。
- **Pages that just want the tiles**: a tile, a rack to sort and mix, a table
  of the whole set or a tile looked up by name, as one tag each, in English or
  Japanese.

  **牌だけを表示したいページ**向けです。牌1枚、並べ替えたり混ぜたりできる牌立て、牌一式の一覧、名前で調べた牌を、それぞれ1つのタグで英語または日本語で表示できます。
- **People at a terminal**, who want to deal, check or look something up without
  writing code: [the command line](#the-command-line--コマンドライン).

  **端末を使う方**向けです。[コマンドライン](#the-command-line--コマンドライン)から、コードを書かずに牌を配る、対局を確認する、牌を調べるといった操作ができます。

## Features / 特長

- **The whole set.** 144 tiles in 42 faces, each written as one letter, so a layout is a string; names in four languages; hands written in the notation riichi players use (`123m456p`).

  **牌一式。** 42種類、144枚の牌があります。牌を1文字で表すので、配置は1つの文字列になります。名前は4言語に対応し、手牌はリーチ麻雀で使われる表記（`123m456p`）で書けます。
- **Thirteen stacked layouts**, from a Dragon to a Palace of 576 tiles, each with the geometry of what lies on and beside every slot worked out once. The last two, the Wall (288 tiles) and the Palace (576), are dealt from two and four sets of tiles.

  **積み重ねた配置が13種類。** 龍から576枚の宮殿まであります。各位置の上や横に何があるかは一度だけ計算します。最後の2つ、長城（288枚）と宮殿（576枚）には、それぞれ2組分と4組分の牌を使います。
- **Awase, always clearable.** A deal is laid in reverse from a seed, so every deal can be cleared, at three levels. A finished game is written as text and checked by playing it, with no search, so a server can trust it.

  **すべての牌を取れる「合わせ」。** シードから逆順に牌を配るので、どの配りでも、3段階のどの難しさでもすべての牌を取れます。完了した対局は文字列で書き、手を再生するだけで確認できます。探索が不要なので、サーバーで結果を確かめられます。
- **Options, seven challenges and the day's game.** Hints, shuffles and undo given, limited or taken away; a clock and a goal laid over a deal; and `dailyAwase(date)`, the same game for everybody from the date alone.

  **オプション、7つのチャレンジ、今日の一局。** ヒント、混ぜる回数、戻す操作を使えるようにしたり、制限したり、なしにしたりできます。配りに時間と目標を設定でき、`dailyAwase(date)` では日付だけで全員に同じ一局が用意されます。
- **Awase at a table** of two to four, with a computer in any seat.

  **卓で合わせ。** 2〜4人で遊べ、どの席にもコンピューターを入れられます。
- **Solid tiles drawn as SVG text**, in two designs (Jarajara's own, and FluffyStuff's riichi tiles), with five backs and the family's five cloths; a layout seen from the other side, and Find, which lights every tile that matches the one you point at.

  **立体の牌を SVG の文字列で描きます。** Jarajara 独自の牌と、FluffyStuff のリーチ麻雀牌の2種類の絵柄、5種類の裏、シリーズ共通の5種類の卓布があります。配置を反対側から見たり、「探す」で指した牌と同じ牌をすべて明るくしたりできます。
- **Seven custom elements**: `<jarajara-tile>`, `<jarajara-rack>`, `<jarajara-layout>`, `<jarajara-table>`, `<jarajara-viewer>`, `<jarajara-group>` and `<jarajara-set>`, with no framework needed and recipes for React, Vue, Svelte and Angular.

  **7つのカスタム要素。** `<jarajara-tile>`、`<jarajara-rack>`、`<jarajara-layout>`、`<jarajara-table>`、`<jarajara-viewer>`、`<jarajara-group>`、`<jarajara-set>` があります。フレームワークなしで使え、下で紹介する4つのフレームワークでの使用例もあります。
- **Sounds, off until asked**: tile clacks, fetched the first time one plays.

  **音は指定するまで鳴りません。** 牌の音は、初めて鳴らすときに読み込みます。
- **A command line** that deals, checks a solve, gives the day's game, looks tiles up and plays computers at a table.

  **コマンドライン。** 牌を配る、解答を確認する、今日の一局を表示する、牌を調べる、卓でコンピューター同士を対戦させる、といった操作ができます。
- **English and Japanese** everywhere; **Chinese** and **French** in the tags and the command line.

  すべてが**英語と日本語**に対応し、タグとコマンドラインは**中国語**と**フランス語**にも対応しています。
- **No dependencies**, and every function is pure: it returns new values and never changes what it was given.

  **依存パッケージはありません。** すべての関数は純粋です。渡された値は変えず、新しい値を返します。

### What's in it / 収録内容

Each picture is the real thing, drawn by the package's own tags and taken from [the demo](https://johnmorrisdotca.github.io/jarajara/) with `pnpm screenshots:readme`, in light and dark. The deal is the same seed every time.

どの画像も、このパッケージのタグによる実際の表示を、`pnpm screenshots:readme` で[デモ](https://johnmorrisdotca.github.io/jarajara/)から撮ったものです。明るい表示と暗い表示があり、毎回同じシードで牌を配っています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/awase-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/awase-desk-light.webp" alt="Awase on the Turtle on a desk, with the free tiles lit: a layout of solid ivory mahjong tiles with numerals, dots, bamboo, winds, dragons, flowers and seasons stacked five layers high on a green felt, the line 132 tiles left and 12 pairs you can take, the clock at 0:00, and the New deal, Undo, Hint, Shuffle and Flip buttons" width="400">
</picture>
<br><em><strong>Awase.</strong> Take two matching free tiles at a time until the layout is clear; every deal can be cleared.</em>
<br><em lang="ja"><strong>合わせ。</strong> 取れる牌の中から同じ組を2枚ずつ取って、配置を空にします。どの配りもすべての牌を取れます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/challenge-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/challenge-desk-light.webp" alt="The Spark challenge on the Torii on a desk: the gate-shaped layout of tiles with one tile ringed in gold, the line 58 tiles left and 9 pairs you can take, the line The spark is on south wind, the clock counting down from 3:00, and the New deal, Undo, Hint, Shuffle and Flip buttons" width="400">
</picture>
<br><em><strong>The challenges.</strong> Seven goals and clocks laid over a deal: here the spark must be passed on before time runs out.</em>
<br><em lang="ja"><strong>チャレンジ。</strong> 配りに重ねる7つの目標と制限時間です。この例では、時間内に火花を移します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/tiles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/tiles-desk-light.webp" alt="The One tile panel of the demo on a desk: a box to pick a tile (east wind), a design (jarajara) and a back, the size buttons Small, Medium and Large with Large chosen, one large east wind tile on green felt, the code that makes it, and beside it The backs panel with jade, bamboo, blue, red, ink and riichi backs to choose from" width="400">
</picture>
<br><em><strong>One tile.</strong> Any tile, face up or down, in any design and back, turned by a tap.</em>
<br><em lang="ja"><strong>牌1枚。</strong> どの牌でも、絵柄や裏を選んで表向き・裏向きで表示し、タップで裏返せます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/rack-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/rack-desk-light.webp" alt="The rack panel of the demo on a desk: a row of fourteen tiles in front of you on green felt, sorted and grouped by suit with gaps between the characters, circles, bamboo and honours, above rows of buttons to hide and show, turn, sort, group, take and add tiles, mark and spin them" width="400">
</picture>
<br><em><strong>A rack.</strong> A hand in front of you, to sort, group, mix, raise and mark.</em>
<br><em lang="ja"><strong>牌立て。</strong> 手元に並べた手牌を並べ替え、グループに分け、混ぜ、持ち上げ、印をつけられます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/set-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/set-desk-light.webp" alt="The set panel of the demo on a desk: a tile looked up by name, east wind with its code, suit, rank, copies in the set and points, a group of the four winds, and the whole set as an inventory of the 42 faces with how many of each, on green felt" width="400">
</picture>
<br><em><strong>The whole set.</strong> Look a tile up, show a group, or count the 42 faces and their copies.</em>
<br><em lang="ja"><strong>牌一式。</strong> 牌を調べ、グループを表示し、42種類の図柄とそれぞれの枚数を確かめられます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/layouts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/layouts-desk-light.webp" alt="The layouts panel of the demo on a desk: small pictures of all thirteen layouts (Tiny, Torii, Fuji, Castle, Turtle, Pagoda, Fortress, Pyramid, Bridge, Butterfly, Dragon, Wall and Palace) with their tile counts, and under them one layout lined up as a grid of tiles sorted by layer" width="400">
</picture>
<br><em><strong>Thirteen layouts.</strong> From eight tiles to the Palace of 576, each with the geometry of what lies on and beside every slot.</em>
<br><em lang="ja"><strong>13種類の配置。</strong> 8枚の配置から576枚の宮殿まであり、どの配置でも各位置の上や横に何があるかが決まっています。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/table-desk-light.webp" alt="The table panel of the demo on a desk: a choice of two, three or four players, and a table on green felt with the Torii layout, a header showing East and Computer 1 with their scores, and the line East, take a pair" width="400">
</picture>
<br><em><strong>A table.</strong> Awase for two to four, with a computer in any seat that is not a person's.</em>
<br><em lang="ja"><strong>卓。</strong> 2〜4人用の「合わせ」です。人が座らない席にはコンピューターが入ります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/designs-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jarajara/main/docs/images/designs-desk-light.webp" alt="The designs panel of the demo on a desk: the choice of jarajara, riichi and riichi-black designs, the Torii layout and a rack of tiles on green felt beside the whole set of faces, and under them the code for the design and the sounds panel" width="400">
</picture>
<br><em><strong>Designs.</strong> Jarajara's own tiles, and FluffyStuff's riichi tiles in regular and black.</em>
<br><em lang="ja"><strong>絵柄。</strong> Jarajara 独自の牌と、FluffyStuff のリーチ麻雀牌（通常版と黒）です。</em>
</td>
</tr>
</table>

[Rack builder and iframe guide](docs/ELEMENTS.md#embed-a-rack).

[牌立てビルダーと iframe のガイド](docs/ELEMENTS.md#embed-a-rack)。

## Use it in your project / プロジェクトで使う

Jarajara is four things, each usable without the others: **the rules** (the set, the layouts, free tiles, matching, dealing, Awase and the table, as plain functions over strings), **the drawing** (SVG text), **the tags** (custom elements that draw and play them in a page) and **the command line**. The [entry-point table](docs/guides/api-theming-and-limits.md#api) says which entry holds which.

Jarajara は、別々に使える4つの部分から成ります。**ルール**（牌一式、配置、取れる牌、一致する牌、配り、合わせ、卓を、文字列を扱う関数として提供）、**描画**（SVG の文字列）、**タグ**（ページで描画し、遊べるカスタム要素）、**コマンドライン**です。どのエントリーに何があるかは、[エントリーの一覧](docs/guides/ja/api-theming-and-limits.md#api-リファレンス)で確認できます。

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

型を同梱した ES モジュール専用のパッケージです。ブラウザーの外では Node 22 以降が必要です。バンドラーを使わないページでは CDN からタグを読み込みます（`@1` はメジャーバージョンです）。

### A bundler, and a framework / バンドラーとフレームワークを使う

`import "@johnmorrisdotca/jarajara/element/define"` once, in code that runs in the browser, and the seven tags are tags like any other. They draw inside a shadow root, speak through bubbling DOM events (`jarajara-take`, `jarajara-clear` and the rest, each with a `detail`), and are set by attributes, each read again when it changes.

ブラウザーで動くコードで `import "@johnmorrisdotca/jarajara/element/define"` を一度実行すると、7つのタグをほかのタグと同じように使えます。タグはシャドウルート内に描画し、バブリングする DOM イベント（`jarajara-take`、`jarajara-clear` など。どれにも `detail` があります）で通知します。設定には属性を使い、属性が変わるたびに読み直します。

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

サーバー側でレンダリングするフレームワークを使うときは、クライアントコンポーネントから登録用エントリーを読み込み、ブラウザーでタグが定義されるようにします。

React, Vue and Svelte set a **property** on a custom element that has one of the attribute's name, so `<jarajara-tile flip>` would be `tile.flip = true`. Four names are methods too (`flip` on a tile, `group` and `mark` on a rack, `undo` on a layout) and three are read-only values (`seed`, `cells` and `mirror` on a layout): assigning one sets the attribute, and the method still works, so these all do what they say in every framework. `pnpm test:frameworks` builds a page in each of the four and a plain one from the packed tarball, with a layout, a flippable tile and a listener, opens each in Chromium and WebKit, plays the layout to its end and taps the tile, and `e2e/properties.demo.mjs` holds the assignments.

React、Vue、Svelte は、カスタム要素に属性と同じ名前の**プロパティー**があると、それを設定します。たとえば `<jarajara-tile flip>` は `tile.flip = true` になります。そのうち4つの名前はメソッドにも使われ（牌の `flip`、牌立ての `group` と `mark`、配置の `undo`）、3つは読み取り専用の値です（配置の `seed`、`cells`、`mirror`）。代入すると属性が設定され、メソッドもそのまま使えるので、どのフレームワークでも意図どおりに動きます。`pnpm test:frameworks` は、配布用のアーカイブから4つのフレームワークと素のページに、配置、裏返せる牌、イベントリスナーを組み込みます。それぞれを2つのブラウザーエンジンで開き、最後まで遊んで牌をタップします。代入の動作は `e2e/properties.demo.mjs` で確認しています。

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print. The tags have a complete reference of their own in [docs/ELEMENTS.md](docs/ELEMENTS.md).

各例は、そのままコピーして動かせます。TypeScript の例は、CI でビルド済みのパッケージに対して実行しています（`pnpm test:readme`）。推測で書いた例はなく、記載の出力は実際に表示されるものです。タグの詳しいリファレンスは [docs/ELEMENTS.md](docs/ELEMENTS.md) にあります。

### A game on a page with no script of your own / 自分でスクリプトを書かずにページで遊ぶ

Save this as a file and open it: the Turtle, dealt from a seed, with the buttons, the clock and the line that says how the game stands. The tags are defined when the module is imported, and `@1` is the major version.

ファイルとして保存して開くと、シードから配った亀の配置に、ボタン、時計、進み具合が表示されます。モジュールを読み込むとタグが定義されます。`@1` はメジャーバージョンです。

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

サーバーは牌を配り、ブラウザーに牌を送り、解答を手元に残します。プレイヤーが完了した対局を送ると、`checkAwase` は探索せずに数千ステップでその手を再生します。すべての牌を取れたか、取れなかった場合はその理由を返します。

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

コード、英語や日本語の名前、リーチ麻雀で使う手牌の表記で、牌を調べられます。手牌も同じ表記で書き出せます。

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

牌立ては手元に牌を並べます。手牌を表記で渡し、タップで牌を持ち上げたり、メソッドを呼んだりできます。各メソッドが返す Promise は、牌の動きが止まると処理が完了します。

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

[その他の使用例](docs/guides/ja/more-examples.md)をご覧ください。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Installation and the first seeded deal.<br>インストールと、シードを使った最初の配りを説明します。 |
| [More examples / その他の使用例](docs/guides/more-examples.md) | Integration notes and recipes for Awase, SVG, hands, styling and the terminal.<br>組み込み方と、合わせ、SVG、手牌、見た目の設定、端末で使える例です。 |
| [Tiles, rules and elements / 牌・ルール・要素](docs/guides/tiles-and-rules.md) | The set, stacked layouts, scoring, drawing, custom elements, designs and sounds.<br>牌一式、積み重ねた配置、得点、描画、カスタム要素、絵柄、音を説明します。 |
| [Solo play / ひとり遊び](docs/guides/play-awase.md) · [Shared table / 対戦卓](docs/guides/shared-table.md) | Challenges and scoring at a table for two to four.<br>チャレンジと2〜4人の卓での得点を説明します。 |
| [Hands / 手牌](docs/guides/names-and-racks.md) · [Drawing / 描画](docs/guides/draw-and-designs.md) · [Embedding / 埋め込み](docs/guides/embed-and-sounds.md) | Notation, sorting, design selection, elements and sounds.<br>表記、並べ替え、絵柄の選択、要素、音を説明します。 |
| [Stacked layouts / 積み重ねた配置](docs/guides/stacked-layouts.md) · [Records and seeds / 記録とシード](docs/guides/records-and-seeds.md) | Tile coordinates, replay and reproducible deals.<br>牌の座標、記録の再生、再現できる配りを説明します。 |
| [API, theming and limits / API・見た目の設定・上限と範囲](docs/guides/api-theming-and-limits.md) | Entries, style properties, limits and accessibility.<br>エントリー、見た目の設定、上限と範囲、アクセシビリティをまとめています。 |
| [Troubleshooting / 問題の確認](docs/guides/troubleshooting.md) · [Upgrading / 更新](docs/guides/upgrading.md) | Common problems, compatibility and migration.<br>よくある問題、互換性、移行について説明します。 |

## The command line / コマンドライン

```sh
npx @johnmorrisdotca/jarajara --help       # or: npm install -g @johnmorrisdotca/jarajara, then `jarajara`
```

For a terminal, a script or a teacher's handout: the same deals, checks and tiles as the functions, with nothing to write. Every deal comes from its seed, so the same command prints the same tiles on every machine. It has six commands: `layouts`, `deal`, `daily`, `check`, `play` and `tile`; and it speaks English, Japanese, Chinese and French. [docs/COMMAND-LINE.md](docs/COMMAND-LINE.md) shows each command's output and lists every command and option.

端末、スクリプト、授業の配布資料で使えます。コードを書かずに、関数と同じ配り、確認、牌が使えます。どの配りもシードから作るので、同じコマンドはどのマシンでも同じ牌を表示します。コマンドは `layouts`、`deal`、`daily`、`check`、`play`、`tile` の6つで、英語、日本語、中国語、フランス語に対応しています。[docs/COMMAND-LINE.md](docs/COMMAND-LINE.md) では、各コマンドの出力例と、すべてのコマンドとオプションを確認できます。

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/jarajara/docs/) includes bilingual guides, local search, signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/jarajara/api.html) preserves export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/jarajara/docs/)には、2言語のガイド、ローカル検索、シグネチャ、引数、戻り値、動作を確認した例があります。`pnpm docs:site` でソースから作ります。[API の索引](https://johnmorrisdotca.github.io/jarajara/api.html)では、エクスポートへのアンカーが保たれます。

See [the entry-point table](docs/guides/api-theming-and-limits.md#api).

[エントリーの一覧](docs/guides/ja/api-theming-and-limits.md#api-リファレンス)をご覧ください。

## Theming / 見た目の設定

See [theming properties, cloth colours and element parts](docs/guides/api-theming-and-limits.md#theming).

[見た目の設定、卓布の色、要素のパーツ](docs/guides/ja/api-theming-and-limits.md#見た目の設定)をご覧ください。

## Limits / 上限と範囲

See [the supported ranges for layouts, seeds, moves and sounds](docs/guides/api-theming-and-limits.md#limits).

[配置、シード、操作、音の対応範囲](docs/guides/ja/api-theming-and-limits.md#上限と範囲)をご覧ください。

## Accessibility / アクセシビリティ

See [keyboard controls, reduced motion, colour and sound](docs/guides/api-theming-and-limits.md#accessibility).

[キーボード操作、動きを減らす設定、色、音の説明](docs/guides/ja/api-theming-and-limits.md#アクセシビリティ)をご覧ください。

## Browser support / 対応ブラウザー

The browser requirements, tested engines and server-safe entry points are detailed in [Browser support](docs/browser-support.md).

ブラウザーの要件、動作を確認したエンジン、サーバーで安全に使えるエントリーは、[対応ブラウザー](docs/browser-support.md)に詳しく記載しています。

## Languages / 対応言語

English, Japanese, Chinese (`zh`) and French (`fr`). A tag speaks its own `lang`, or the nearest one above it, or the page's, and follows the page's language when it changes. The words of the tags are `STRINGS` (in `@johnmorrisdotca/jarajara/element`), the tiles' names are `faceWords` and `faceWordsJa` (`tileName(code, language)`), and the command line has its own words in `src/cliWords.ts`. **Japanese: included; not yet reviewed by a native reader. Corrections welcome.** Every string of the tags and the command line is listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md), made from the source by `pnpm docs:make` and held by a test, Chinese in [docs/strings-zh.md](./docs/strings-zh.md), French in [docs/strings-fr.md](./docs/strings-fr.md); a wrong one is a *Fix a translation* issue away: [open one](https://github.com/johnmorrisdotca/jarajara/issues/new?template=fix-a-translation.md).

英語、日本語、中国語（`zh`）、フランス語（`fr`）に対応しています。タグは、自分自身、最も近い親側の要素、ページの順に `lang` を参照し、ページの言語が変わればそれに従います。タグの文言は `@johnmorrisdotca/jarajara/element` の `STRINGS`、牌の名前は `faceWords` と `faceWordsJa`（`tileName(code, language)`）、コマンドラインの文言は `src/cliWords.ts` にあります。**日本語は収録していますが、まだ母語話者の確認を受けていません。修正を歓迎します。** タグとコマンドラインの文言は、すべて英語と並べて日本語は [docs/strings-ja.md](./docs/strings-ja.md)、中国語は [docs/strings-zh.md](./docs/strings-zh.md)、フランス語は [docs/strings-fr.md](./docs/strings-fr.md) に載せています。`pnpm docs:make` でソースから生成し、テストで確認します。誤りを見つけたら *Fix a translation* の[イシューを作成してください](https://github.com/johnmorrisdotca/jarajara/issues/new?template=fix-a-translation.md)。

## Roadmap / 今後の予定

See [the roadmap](docs/guides/api-theming-and-limits.md#roadmap) for planned controls and layouts.

[今後の予定](docs/guides/ja/api-theming-and-limits.md#今後の予定)では、追加予定の操作や配置を紹介します。

## Architecture / 構成

The [record and source-layout guide](docs/guides/records-and-seeds.md#source-layout) explains the architecture; [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) preserves the complete tree.

[記録とソース構成のガイド](docs/guides/records-and-seeds.md#source-layout)で構成を説明しています。全体のツリーは [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) にあります。

<a name="the-name"></a>

## The name / 名前について

*Jarajara* (ジャラジャラ) is the sound of mahjong tiles being shuffled, the
rattle of a hundred and forty-four of them washed together face down on the
table before a game. It is said in four beats, *ja-ra-ja-ra*. *Awase* (合わせ)
is "matching", "putting together", from *awaseru* (合わせる), to join two
things into a pair.

*Jarajara*（ジャラジャラ）は、対局の前に144枚の麻雀牌を裏返し、卓の上で混ぜるときに鳴る音です。*ja-ra-ja-ra* と4拍で発音します。*Awase*（合わせ）は、2つのものを1組にする「合わせる」から来た言葉で、そろえることや組み合わせることを指します。

## Where it comes from, and where it is used / 由来と利用例

Jarajara was built for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games
played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began
with. Its [Mahjong](https://itsutsu.com/games/mahjong) was made there, with its layouts, its deals and its table for
two to four, and once the tiles and the solitaire stood alone it seemed worth sharing them. The deals and table games
the site made before the move are made again, exactly, on every build.

Jarajara は、ボードゲーム、パズル、カードゲーム、サイコロゲームを自分のペースで遊べるサイト [Itsutsu](https://itsutsu.com) のために作りました。*Itsutsu*（五つ）は日本語で「5つ」という意味で、サイトの最初のゲームである五目並べにちなんでいます。配置、配り、2〜4人の卓を備えた [Mahjong](https://itsutsu.com/games/mahjong) をそこで作り、牌とひとり遊びが単独で使える形になったので、公開することにしました。切り出す前にサイトで作った配りと卓の対局は、ビルドのたびにまったく同じ形で再現されます。

### Used by / 利用例

- [Itsutsu](https://itsutsu.com), for its Mahjong: the tiles, the layouts, the deals, the check and the table.

  [Itsutsu](https://itsutsu.com) の Mahjong で、牌、配置、配り、解答の確認、卓に使っています。

Using Jarajara in something? Open an *Add my project* issue and we will add you.

Jarajara を使ったプロジェクトがあれば、*Add my project* のイシューを作成してください。ここに追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Jarajara is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Jarajara は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Jarajara.** All the demos share one header and footer and link to each other.

**このパッケージは Jarajara です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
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

`pnpm check` runs static analysis and checks the test coverage floor. `pnpm test:demo` compares screenshots and runs accessibility checks.

`pnpm check` で Biome の静的解析と Vitest のカバレッジ下限を確認します。`pnpm test:demo` では Playwright のスクリーンショット比較と axe の検査を実行します。

## Contributing / 貢献する

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)に記載しています。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the check or a deal run for a very long time, or text that gets out of a drawing into the page, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)に従ってください。解答の確認や配りが極端に長くかかる方法や、描画内の文字列がページに漏れ出す問題は、公開イシューではなく[セキュリティポリシー](./SECURITY.md)に沿って報告してください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## Licence / ライセンス

MIT, © John Morris. The tile faces are drawn for this package and are under
the same licence. The riichi designs are FluffyStuff's (public domain) and the sounds Kenney's
(CC0): see [CREDITS.md](CREDITS.md).

MIT ライセンスです（© John Morris）。牌の図柄はこのパッケージ用に描いたもので、同じライセンスです。リーチ麻雀牌の絵柄は FluffyStuff の作品（パブリックドメイン）、音は Kenney の作品（CC0）です。[CREDITS.md](CREDITS.md) をご覧ください。
