---
title: More examples / その他の使用例
section: how-to
order: 11
description: More recipes for Awase, SVG, hand notation, styling and the command line. / 合わせ、SVG、手牌の表記、見た目の設定、コマンドラインの使用例を紹介します。
---

## Recipes / 使用例

### Play a deal to the end / 最後まで遊ぶ

Everything the tags do is a function of strings. A deal is cells, one letter a slot; the geometry of what lies on and beside every slot is worked out once; `hintFor` is the pair that lifts the layers highest; `takePair` is the next cells.

タグの動作はすべて文字列を扱う関数で行います。配った牌は、位置ごとに1文字を割り当てた `cells` です。各位置の上や横に何があるかは一度だけ計算します。`hintFor` は最も上の段を崩せる組を返し、`takePair` は組を取った後の `cells` を返します。

```ts
import { geometryOf, hintFor, isCleared, layoutFor, takePair, tilesLeft } from "@johnmorrisdotca/jarajara";
import { generateAwase } from "@johnmorrisdotca/jarajara/awase";

const geometry = geometryOf(layoutFor(15)!);                    // the Turtle
let cells = generateAwase(15, "medium", 12345).givens;          // 144 tiles
let pairs = 0;
for (let hint = hintFor(geometry, cells, "group"); hint.pair !== null; hint = hintFor(geometry, cells, "group")) {
  cells = takePair(cells, hint.pair[0], hint.pair[1]);
  pairs += 1;
}
console.log(pairs, "pairs taken;", tilesLeft(cells), "tiles left; cleared:", isCleared(cells));
```

```text
72 pairs taken; 0 tiles left; cleared: true
```

### Keep a game as text, and play it back / 対局を文字列で保存して再生する

A solve is each pair as its two slots in base 36, and a shuffle as `*`. `decodeMoves` reads it, `playSolve` plays it on a deal, and `encodeMoves` writes it again.

解答は、組ごとに2つの位置を36進数で書き、混ぜる操作を `*` で表します。`decodeMoves` で読み取り、`playSolve` で配りに対して再生し、`encodeMoves` で再び文字列にできます。

```ts
import { decodeMoves, encodeMoves, playSolve } from "@johnmorrisdotca/jarajara";
import { generateAwase } from "@johnmorrisdotca/jarajara/awase";

const deal = generateAwase(4, "easy", 7);
const moves = decodeMoves(deal.solution, 8)!;                   // [{ pair: [7, 4] }, { pair: [6, 5] }, …]
console.log(moves.length, "moves;", encodeMoves(moves) === deal.solution);
console.log(playSolve(4, deal.givens, moves)!);                  // what is left, and how many shuffles it took
console.log(decodeMoves("0g", 8));                              // not a pair of slots: null
```

```text
4 moves; true
{ cells: '........', shuffles: 0 }
null
```

### The game of the day / 今日の一局

`dailyAwase` makes the same game for everybody from the date alone: the layout, the level, the seed and the challenge.

`dailyAwase` は日付だけで、全員に同じ配置、難しさ、シード、チャレンジを用意します。

```ts
import { dailyAwase } from "@johnmorrisdotca/jarajara/awase";

console.log(dailyAwase("2026-10-01"));
console.log(dailyAwase("2026-10-01").seed === dailyAwase("2026-10-01").seed);
```

```text
{
  date: '2026-10-01',
  size: 13,
  level: 'hard',
  seed: 473803850,
  challenge: 'gold'
}
true
```

### Awase at a table, played by computers / コンピューター同士で卓を囲んで合わせを遊ぶ

Two to four players share one layout and take turns; a computer is a seat with `computer: true`. Here two seats play a whole game of the Torii, one pair each turn, until the layout is clear.

2〜4人で同じ配置を使い、順番に遊びます。コンピューターの席は `computer: true` で指定します。以下では2席が鳥居の配置で、手番ごとに1組ずつ取り、すべての牌を取り切るまで遊びます。

```ts
import { generateAwase } from "@johnmorrisdotca/jarajara/awase";
import { computerPair, playAtTable, readTable, startTable } from "@johnmorrisdotca/jarajara/table";

let table = startTable(generateAwase(8, "medium", 5), [{ name: "Ann", computer: true }, { name: "Ben", computer: true }])!;
let turns = 0;
while (!readTable(table)!.over) {
  const pair = computerPair(table)!;
  table = playAtTable(table, pair[0], pair[1])!.table;
  turns += 1;
}
const result = readTable(table)!;
console.log(turns, "turns; scores", result.scores, "pairs", result.pairs, "winners", result.winners);
```

```text
32 turns; scores [ 25, 30 ] pairs [ 16, 16 ] winners [ 1 ]
```

### The tiles as SVG text, on a server / サーバーで牌を SVG の文字列として描く

The faces are strings, so a server, a build step or an email can draw them. A tile is one `<svg>`, and a layout is one `<svg>` with every tile in it, stacked far to near.

牌の図柄は文字列なので、サーバー、ビルドの工程、メールでも描けます。1枚の牌は1つの `<svg>` です。配置も1つの `<svg>` で、すべての牌を奥から手前へ重ねて描きます。

```ts
import { layoutSvg, tileSvg } from "@johnmorrisdotca/jarajara/faces";
import { generateAwase } from "@johnmorrisdotca/jarajara/awase";

const dragon = tileSvg("F");                                    // the red dragon, as a whole <svg>
console.log(dragon!.startsWith("<svg"), dragon!.length > 500);
const board = layoutSvg(15, generateAwase(15, "medium", 12345).givens, { showFree: true, cloth: "green" })!;
console.log(board.startsWith("<svg"), (board.match(/data-slot=/g) ?? []).length, "tiles drawn");
```

```text
true true
true 144 tiles drawn
```

### Sort, group and mix a hand / 手牌を並べ替え、分け、混ぜる

`arrangeTiles` puts a hand in an order, `groupTiles` splits it, and `mixTiles` shuffles it from a seed, the same for the same seed.

`arrangeTiles` で手牌を並べ、`groupTiles` でグループに分け、`mixTiles` でシードを使って混ぜます。同じシードなら同じ並びになります。

```ts
import { arrangeTiles, groupTiles, mixTiles, readTiles } from "@johnmorrisdotca/jarajara";

const hand = readTiles("5p1m9s7z2m");
console.log(arrangeTiles(hand, "suit").join(""), "|", groupTiles(hand, "kind").map((group) => group.join("")).join(" / "));
console.log(mixTiles(hand, 42).join(""), mixTiles(hand, 42).join("") === mixTiles(hand, 42).join(""));
```

```text
abnAF | abnA / F
nbAaF true
```

### A table of three, in a page / ページに3人用の卓を置く

`players` is how many sit down, `people` how many of the seats are people's, and the rest are computers; every pair taken is an event.

`players` は卓につく人数、`people` はそのうち人が座る席の数です。残りはコンピューターが座ります。1組取るたびにイベントが発生します。

```html
<jarajara-table players="3" people="1" names="Ann" size="10" cloth="blue" delay="500"></jarajara-table>
<script>
  document.querySelector("jarajara-table").addEventListener("jarajara-table", (event) => console.log(event.detail.scores, event.detail.over));
</script>
```

### A look of your own / 見た目を変える

The tags are themed by custom properties, which pass into their shadow roots, and the felt is one of the family's five cloths.

タグの見た目は、シャドウルートにも渡るカスタムプロパティーで設定します。フェルトは、シリーズで共通の5種類の卓布から選べます。

```css
jarajara-layout { --jarajara-pad: 8px; --jarajara-note: #7a1f12; }
jarajara-tile { --jarajara-tile-width: 64px; --jarajara-flip-ms: 300ms; }
```

### Deal, check and play from a terminal / 端末で配る・確認する・遊ぶ

`jarajara` deals, checks a solve, gives the day's game, looks tiles up and plays computers at a table, in four languages, from the same seeds as the functions. The whole reference is in [docs/COMMAND-LINE.md](../COMMAND-LINE.md).

`jarajara` は牌を配る、解答を確認する、今日の一局を表示する、牌を調べる、卓でコンピューター同士を対戦させる、といった操作ができます。4言語に対応し、関数と同じシードを使えます。詳しくは [docs/COMMAND-LINE.md](../COMMAND-LINE.md) をご覧ください。

```sh
npx @johnmorrisdotca/jarajara deal --layout 4 --seed 7
npx @johnmorrisdotca/jarajara check 0704000506010302 --layout 4 --seed 7
npx @johnmorrisdotca/jarajara tile three circles
npx @johnmorrisdotca/jarajara play --players 3 --layout 8 --seed 5
```

```text
Tiny, 8 tiles, medium, seed 7, usual rule
…
Cleared: 4 pairs and 0 shuffles take every tile.
l  3 of circles  三筒  Circles 3, 4 in the set, written 3p
Awase at a table of 3: Torii, medium, seed 5. 32 pairs taken, 0 shuffles.
…
```

## Integration notes / 組み込み方

### 1. The API alone, on a server / 1. サーバーで API だけを使う

```ts no-check
import { generateAwase, checkAwase } from "@johnmorrisdotca/jarajara/awase";

const { givens } = generateAwase(15, "medium", 12345);   // send `givens` to the browser; keep the seed and the answer
checkAwase(15, givens, answerFromThePlayer);              // { ok: true } or { ok: false, reason, code }, with no search
```

Importing the main entry, `/awase` or `/table` on a server is safe: they touch no page. So are `/faces` (it makes strings) and `/element` (the classes extend nothing where there is no page).

メインエントリー、`/awase`、`/table` はページに触れないので、サーバーでも安全に読み込めます。文字列を作る `/faces` や、ページがなければ何も継承しないクラスを持つ `/element` も同じです。

### 2. One tag, no bundler / 2. バンドラーなしでタグを使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-tile code="east" size="large" flip></jarajara-tile>
<jarajara-layout id="game" size="15" controls></jarajara-layout>
<script>
  document.getElementById("game").addEventListener("jarajara-clear", (event) => console.log(event.detail.moves));
</script>
```

### What a developer gets / 開発向けの特長

- **Typed results**, with a doc comment on every export. Every function is pure and returns new values.

  **戻り値に型があります。** すべてのエクスポートに説明のコメントがあります。すべての関数は純粋で、新しい値を返します。
- **No dependencies.** ES modules, an entry per concern, and `sideEffects` set so that only the define entry has an effect.

  **依存パッケージはありません。** ES モジュールで、用途ごとにエントリーがあり、登録用エントリーだけに副作用があるよう `sideEffects` を設定しています。
- **Where it runs.** See [Browser support](../../README.md#browser-support--対応ブラウザー); on a server, Node 22 or later.

  **動作環境。** [対応ブラウザー](../../README.md#browser-support--対応ブラウザー)をご覧ください。サーバーでは Node 22 以降が必要です。
