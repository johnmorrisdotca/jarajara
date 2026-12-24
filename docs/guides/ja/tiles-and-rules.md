---
title: 牌・ルール・要素
section: explanation
order: 12
description: 牌の図柄、配置、合わせのルール、描画、要素、絵柄、音について説明します。
---

## 牌

萬子・筒子・索子はそれぞれ1〜9が4枚ずつ、4種類の風牌と3種類の三元牌も4枚ずつです。花牌と季節牌はそれぞれ4種類が1枚ずつあります。42種類、144枚の牌を1文字ずつで表すので、配置全体は1つの文字列になります。

| 文字 | 図柄 |
| --- | --- |
| `a`–`i` | 一萬〜九萬 |
| `j`–`r` | 一筒〜九筒 |
| `s`–`A` | 一索〜九索 |
| `B`–`E` | 風牌の東・南・西・北 |
| `F`–`H` | 三元牌の中・發・白 |
| `I`–`L` | 花牌の梅・蘭・菊・竹 |
| `M`–`P` | 季節牌の春・夏・秋・冬 |

同じ図柄の牌が組になります。花牌と季節牌の組み合わせ方は「ボーナス牌のルール」で選べます。通常の `group` ではどの花牌同士、どの季節牌同士でも組になります。`same` では同じ図柄だけが組になり、配るときも同じ図柄を2枚ずつ使います。

上に牌が載っておらず、左か右のどちらかが空いている牌が**取れる牌**です。取れる牌だけを取り除けます。

## 配置

| 幅 | 名前 | 牌の枚数 | 段数 |
| --- | --- | --- | --- |
| 4 | Tiny | 8 | 3 |
| 8 | Torii | 64 | 3 |
| 9 | Fuji | 100 | 5 |
| 10 | Castle | 120 | 5 |
| 11 | Pagoda | 94 | 4 |
| 12 | Fortress | 116 | 3 |
| 13 | Pyramid | 142 | 4 |
| 14 | Bridge | 84 | 4 |
| 15 | Turtle | 144 | 5 |
| 16 | Butterfly | 112 | 4 |
| 17 | Dragon | 142 | 4 |
| 20 | Wall | 288 | 5 |
| 26 | Palace | 576 | 6 |

亀は、このひとり遊びが初めて公開されたときから使われている配置です。配置のサイズは横に並ぶ牌の枚数（幅）で、配置の識別子にもなっています。テスト用の小は、4組取ると空になります。`MAHJONG_LAYOUTS` には最初の5つの配置があり、itsutsu.com に保存された対局で使われるため変わりません。次の6つは、誰でも描ける形を Jarajara が独自に描いたもので、`MORE_LAYOUTS` にあります。最後の2つは大きな配置で、`MEGA_LAYOUTS` にあります。`ALL_LAYOUTS` にはすべてが入っています。

2つの大きな配置には、牌一式を複数組使います。**長城**は万里の長城の一部です。厚さは牌4枚分で、上に通路があり、両端に見張り台、中央に5段の門楼があります。牌は288枚で2組分です。**宮殿**は、門のある壁が中庭を囲む配置です。壁の角と門の両側に塔があり、中央の大広間は6段に積み上がっています。牌は576枚で4組分です。どちらもほかの配置と同じように逆順に配るため、すべての牌を取れます。宮殿でもノートパソコンで0.1秒未満で配れます。通常のルールでは何組分の牌を使っても花牌・季節牌はそれぞれ1枚ずつなので、追加の各組のボーナス牌8枚は通常の牌4組になります。コンピューターだけの卓でも遊べ、宮殿では1手に数百分の1秒かかります。どの配置も同じ逆順の配り方で配って取り切れます。テストでは配置と難しさごとに複数のシードで配り、それぞれの解答を最後まで再生します。

## 合わせ

```ts
import { checkAwase, freshAwaseSeed, generateAwase } from "@johnmorrisdotca/jarajara/awase";
```

牌は、取れる位置に1組ずつ逆順で置いていくので、**どの配りもすべての牌を取れます**。難しさは、手を選び違えてもどれだけ取り切りやすいかで決まります。シードから5通りの配りを作り、取れる組を毎回無作為に選んで最後まで試します。`easy` は最も取り切れることが多い配り、`hard` は最も少ない配りです。取れる組がなくなったら、配置に残った牌をその場で混ぜられます。混ぜ方は配りから決まるので、再生でも同じになります。

解答は文字列で書きます。各組の2つの位置は36進数（`"0a1c"`）、混ぜる操作は `*` です。`checkAwase` は配りに対して手を再生し、最後に配置が空かを確かめます。数千ステップで済み、探索しないため、サーバーで安全に実行できます。

### オプションとチャレンジ

同じ配りを別の目標で遊べます。ヒント、混ぜる回数、戻す操作を使えるようにしたり、制限したり、なしにしたりできます。7つのチャレンジでは、配りに目標と時計を加えます。配り自体は変わらないので、どの場合もすべての牌を取れます。

```ts
import { dailyAwase, generateAwase, readRun, runHint, runTake, startRun } from "@johnmorrisdotca/jarajara/awase";

const deal = generateAwase(15, "medium", 12345);
let run = startRun(deal, { challenge: "rush", hints: 3, shuffles: 1 });   // a game: plain data
const hint = runHint(run);                                                // { run, pair } or null once the hints are spent
run = runTake(hint!.run, ...hint!.pair, Date.now()) ?? run;               // the new game, or null where the rules say no
readRun(run, Date.now());                                                 // { state, because, remainingMs, goal, multiplier, ... }
dailyAwase("2026-10-01");                                                 // today's layout, level, seed and challenge, from the date alone
```

7つのチャレンジの目標と設定値については、[docs/CHALLENGES.md](../../CHALLENGES.md) をご覧ください。対局自体には時計がありません。各操作に、自分で管理する時計の時刻をミリ秒単位で `at` として渡すので、テストやサーバーでの再生ができます。`<jarajara-layout challenge="spark" timer controls>` で遊べ、時計は残り時間を表示します。チャレンジの発想は Mah のチャレンジモードが元になっています（[CREDITS.md](../../../CREDITS.md) 参照）。コード、設定値、配置は Jarajara 独自のものです。

## 卓で合わせ

```ts no-check
import { computerPair, playAtTable, readTable, startTable } from "@johnmorrisdotca/jarajara/table";

let table = startTable(generateAwase(15, "medium", 7), [{ name: "Ann" }, { name: "Computer", computer: true }]);
const pair = computerPair(table)!;                 // the computer's choice for whoever is to move
table = playAtTable(table, pair[0], pair[1])!.table;
readTable(table);                                  // whose turn, the scores, the pairs taken, whether it is over
```

2〜4人で同じ配置を使い、順番に取れる組を1組ずつ取ります。どの組にも得点があり、数牌は1点、1と9は2点、風牌は3点、三元牌は4点、花牌と季節牌の組は2点でもう一度手番があります。手番の人に取れる組がなければ、牌を混ぜてその人が続けます。すべての牌を取った時点で、点が最も多い人が勝ちます。牌はすべて表向きなので、画面を隠さずに1台の端末を回して遊べます。

## 描画

```ts no-check
import { layoutSvg, tileSvg, tileFaceSymbols, TILE_INK } from "@johnmorrisdotca/jarajara/faces";

tileSvg("F");                                      // one tile, the red dragon, as a whole <svg>
layoutSvg(15, cells, { chosen: 12, showFree: true }); // a layout, stacked, far to near, the chosen tile ringed
```

牌の図柄は日本式で、30ピクセルでも読めるように線をすっきり描いています。文字列なので、どのページやフレームワークにも組み込めます。牌は厚みと影のある立体で、Jarajara 独自の絵柄か、FluffyStuff のリーチ麻雀牌で描けます。同じ関数で、裏、卓布、反転した表示、「探す」、ヒントも指定できます。[docs/DRAWING.md](../../DRAWING.md) では、牌の形、枠、裏、卓布、`layoutSvg` のすべてのオプション、ヒントと「探す」の動作を説明しています。

## 要素

7つのカスタム要素を使うと、フレームワークなしでどのページにも牌を置けます。一度読み込んで、タグを書きます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>

<jarajara-tile code="east" size="large" flip></jarajara-tile>
<jarajara-rack tiles="234m567p3456s11z77z" pick capacity="14"></jarajara-rack>
<jarajara-layout size="15" controls timer show-free cloth="green"></jarajara-layout>
```

バンドルする場合は `import "@johnmorrisdotca/jarajara/element/define"` と書けます。`@johnmorrisdotca/jarajara/element` にはクラスだけが入っており、継承したり別の名前で定義したりできます。どちらもサーバーで安全に読み込めます。牌や盤はテキストとして選択できず、どの要素も枠の大きさを保ちます。各要素は英語、日本語、中国語、フランス語に対応しています。要素またはページの `lang` に従い、言語の切り替えにも追従します。

| 要素 | 内容 |
| --- | --- |
| `<jarajara-tile code="F">` | 牌1枚を、任意の絵柄や裏で表向き・裏向きにできます。`flip`（および `sound`）でタップ時に裏返せます。`marked` と `spin()` も使えます。 |
| `<jarajara-rack tiles="…">` | 手元に牌を並べます。`hide()`、`show()`、`toggle(tiles?)`、`sort(order?)`、`group("suit" \| "kind")`、`ungroup()`、`unsort()`、`mixUp(seed?)`、`take(tile)`、`add(tile, at?)`、`replace()`、`lift()`、`lower()`、`mark()`、`unmark()`、`spin()` が使えます。`pick` を指定すると、タップで牌が持ち上がります。 |
| `<jarajara-layout size="15">` | 積み重ねた配置で「合わせ」を遊べます。取れる牌を2枚選んで取る操作、ヒント、混ぜる、戻す、時計、ヒントと混ぜる回数の上限、7つのチャレンジがあります。同じ牌を枠で囲んだり、同じ配置を x、y、z の順に整列して表示したりもできます。 |
| `<jarajara-table players="3">` | 2〜4人の卓で「合わせ」を遊べます。人が座らない席にはコンピューターが入ります。 |
| `<jarajara-viewer query="east">` | 牌をコード、英語や日本語の名前、手牌の表記で調べ、どんな牌かを表示します。 |
| `<jarajara-group group="winds">` | 牌一式の中から、萬子・筒子・索子のいずれかや、`honours`、`bonus`、`terminals`、`simples` などのグループを表示します。 |
| `<jarajara-set>` | 42種類の牌とそれぞれの枚数、または144枚すべてを一覧で表示します。`tiles` を渡すと手牌に含まれる牌を数えます。 |

各タグのすべての属性、メソッド、イベントは、[docs/ELEMENTS.md](../../ELEMENTS.md) にタグごとの表で載せています。表とコードが合っていることはテストで確認しています。

## 絵柄

標準は Jarajara 独自の牌で、追加の読み込みはありません。もう1つは FluffyStuff のリーチ麻雀牌（パブリックドメイン、CC0）で、通常版と黒があり、それぞれ専用の裏と赤五があります。花牌と季節牌の図柄はないため、その牌は Jarajara の絵柄のままです。各絵柄は初めて指定されたときに読み込むので、標準のままなら読み込みません。

```html
<jarajara-tile code="F" design="riichi"></jarajara-tile>
<jarajara-layout size="9" design="riichi-black" red-fives></jarajara-layout>
<jarajara-rack tiles="123m055p" design="riichi" red-fives></jarajara-rack>
```

```ts no-check
import { loadTileDesign, tileSvg, layoutSvg } from "@johnmorrisdotca/jarajara/faces";

const design = await loadTileDesign("riichi");     // or "riichi-black"; "jarajara" is always at hand
tileSvg("e", { design, red: true });                // the red five of characters
layoutSvg(9, cells, { design, redFives: true });   // the first five of each suit, in slot order, is red
```

`TILE_DESIGNS` に絵柄の一覧があります。専用の裏には絵柄と同じ名前がついています（`back="riichi"`）。要素に絵柄を指定して `back` を省くと、その絵柄の専用の裏が使われます。絵柄の出典とライセンスは [CREDITS.md](../../../CREDITS.md) にあります。

## 音

```ts
import { createTileSounds } from "@johnmorrisdotca/jarajara/tile-sounds";

const sounds = createTileSounds();            // nothing fetched, no audio context, until the first sound
sounds.play("shuffle");                       // pick, place, flip, pair, shuffle, win
sounds.play("place", { count: 13, delay: 900 });
```

牌の音は Kenney の Casino Audio（CC0）から切り出したもので、最初に鳴らすときに読み込みます。読み込みやデコードができない場合は、ブラウザーで作る短いクリック音を使います。音を再生できない環境では、エラーを出さずに無音になります。どの要素も `sound` を指定すると音が鳴り、省くと無音です。牌や牌立ての操作（裏返す、回す、並べ替える、グループに分ける、混ぜる、持ち上げる、下ろす、印をつける、取り出す、加える、配る）のほか、盤で牌を選ぶ、ヒントを出す、組を取る、戻す、混ぜる、すべての牌を取る、卓で組を取る操作にも音があります。録音は `@johnmorrisdotca/jarajara/sounds` にあり、文字列で数十キロバイトです。

## 牌を調べる

```ts
import { findFace, findFaces, readTiles, writeNotation, setInventory, groupFaces, tileName } from "@johnmorrisdotca/jarajara";

findFace("three circles")?.code;     // "l"
findFace("三筒")?.code;              // "l"
findFace("7z")?.code;                // "F", the red dragon, in the notation riichi hands are written in
readTiles("123m456p east plum");     // ["a","b","c","m","n","o","B","I"]
writeNotation(["a", "b", "c", "B"]); // "123m1z"
tileName("B", "ja");                 // "東"
setInventory();                      // 42 faces, each with how many of it the 144 tiles hold
```

表記は、萬子が `123m`、筒子が `123p`、索子が `123s`、風牌が `1z`〜`4z`、白・發・中が `5z`〜`7z` です。花牌の `1f` と季節牌の `1t` は Jarajara 独自の表記です。`0m`、`0p`、`0s` はそれぞれ5として読み取ります。

`findFaces`、`TAGS`、`facets` を使って、[種類から牌を探す](../../FACE-TAGS.md)こともできます。

## 牌の並べ替えとグループ分け

```ts no-check
import { arrangeTiles, groupTiles, mixTiles, sortSlots, readSlotKeys } from "@johnmorrisdotca/jarajara";

arrangeTiles(hand, "suit");          // "suit", "rank", "kind", "code" or "dealt"
groupTiles(hand, "kind");            // [numbers, honours, bonus tiles]
mixTiles(hand, 42);                  // another order, the same one for the same seed
sortSlots(layout, ["-z", "x", "y"]); // a layout's slots from the top of the stacks, then across
```
