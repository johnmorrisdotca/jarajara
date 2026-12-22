---
title: Tiles, rules and elements / 牌・ルール・要素
section: explanation
order: 12
description: Tile faces, layouts, Awase rules, drawing, elements, designs and sounds. / 牌の図柄、配置、合わせのルール、描画、要素、絵柄、音について説明します。
---

## The tiles / 牌

Three suits of nine, characters 萬子, circles 筒子 and bamboo 索子, four of
each; the four winds and the three dragons, four of each; and one each of the
four flowers and the four seasons. 144 tiles in 42 faces, each written as one
letter so a whole layout is a string:

萬子・筒子・索子はそれぞれ1〜9が4枚ずつ、4種類の風牌と3種類の三元牌も4枚ずつです。花牌と季節牌はそれぞれ4種類が1枚ずつあります。42種類、144枚の牌を1文字ずつで表すので、配置全体は1つの文字列になります。

| Letters / 文字 | Faces / 図柄 |
| --- | --- |
| `a`–`i` | characters 1–9 / 一萬〜九萬 |
| `j`–`r` | circles 1–9 / 一筒〜九筒 |
| `s`–`A` | bamboo 1–9 / 一索〜九索 |
| `B`–`E` | east, south, west, north winds / 風牌の東・南・西・北 |
| `F`–`H` | red, green, white dragons / 三元牌の中・發・白 |
| `I`–`L` | plum, orchid, chrysanthemum, bamboo (flowers) / 花牌の梅・蘭・菊・竹 |
| `M`–`P` | spring, summer, autumn, winter (seasons) / 季節牌の春・夏・秋・冬 |

Two tiles match when they are the same face. The flowers and seasons match in
one of two ways, the bonus rule: `group`, the usual, where any flower takes any
flower and any season any season, or `same`, where only an identical tile
does and the deal holds them in identical pairs.

同じ図柄の牌が組になります。花牌と季節牌の組み合わせ方は「ボーナス牌のルール」で選べます。通常の `group` ではどの花牌同士、どの季節牌同士でも組になります。`same` では同じ図柄だけが組になり、配るときも同じ図柄を2枚ずつ使います。

A tile is **free** when nothing lies on it and it has an open side, left or
right. Only free tiles may be taken.

上に牌が載っておらず、左か右のどちらかが空いている牌が**取れる牌**です。取れる牌だけを取り除けます。

## The layouts / 配置

| Size / 幅 | Name / 名前 | Tiles / 牌の枚数 | Layers / 段数 |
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

The Turtle is the layout the solitaire has been played on since it was first
published. A layout's size is its width in tiles, and names it. Tiny is for
tests, cleared in four pairs. `MAHJONG_LAYOUTS` holds the first five, which
never change (itsutsu.com's kept games are made on them); the next six are
Jarajara's own drawings of shapes anyone may draw, in `MORE_LAYOUTS`; and the
last two are the mega layouts in `MEGA_LAYOUTS`, and `ALL_LAYOUTS` holds them all.

亀は、このひとり遊びが初めて公開されたときから使われている配置です。配置のサイズは横に並ぶ牌の枚数（幅）で、配置の識別子にもなっています。テスト用の小は、4組取ると空になります。`MAHJONG_LAYOUTS` には最初の5つの配置があり、itsutsu.com に保存された対局で使われるため変わりません。次の6つは、誰でも描ける形を Jarajara が独自に描いたもので、`MORE_LAYOUTS` にあります。最後の2つは大きな配置で、`MEGA_LAYOUTS` にあります。`ALL_LAYOUTS` にはすべてが入っています。

The two mega layouts are laid with more than one set of tiles. The **Wall** 長城
is a stretch of the Great Wall: four tiles thick with a walkway along the top, a
watchtower at each end and a gate tower in the middle that rises in five layers,
288 tiles, a double set. The **Palace** 宮殿 is a wall round a courtyard with a
gate, towers at its corners and either side of the gate, and the great hall in
the middle climbing in six steps, 576 tiles, a quadruple set. A deal of either is
laid in reverse like any other, so every deal can be cleared, and is made in
under a tenth of a second (the Palace) on a laptop. Under the usual rule a flower
or a season is dealt once however many sets there are, so the eight bonus tiles
of the further sets are four more pairs of ordinary tiles. A table of computers
works on them, a turn taking a few hundredths of a second on the Palace. Every one is dealt and cleared by the same
reverse dealing, and a test deals each at every level from several seeds and
plays its own answer out.

2つの大きな配置には、牌一式を複数組使います。**長城**は万里の長城の一部です。厚さは牌4枚分で、上に通路があり、両端に見張り台、中央に5段の門楼があります。牌は288枚で2組分です。**宮殿**は、門のある壁が中庭を囲む配置です。壁の角と門の両側に塔があり、中央の大広間は6段に積み上がっています。牌は576枚で4組分です。どちらもほかの配置と同じように逆順に配るため、すべての牌を取れます。宮殿でもノートパソコンで0.1秒未満で配れます。通常のルールでは何組分の牌を使っても花牌・季節牌はそれぞれ1枚ずつなので、追加の各組のボーナス牌8枚は通常の牌4組になります。コンピューターだけの卓でも遊べ、宮殿では1手に数百分の1秒かかります。どの配置も同じ逆順の配り方で配って取り切れます。テストでは配置と難しさごとに複数のシードで配り、それぞれの解答を最後まで再生します。

## Awase / 合わせ

```ts
import { checkAwase, freshAwaseSeed, generateAwase } from "@johnmorrisdotca/jarajara/awase";
```

A deal is laid in reverse, pair by pair onto slots that would be free, so
**every deal can be cleared**. Its level is how forgiving it is: five deals are
laid from the seed and each played out by a player taking any free pair at
random; `easy` is the one that player clears most often, `hard` the one it
clears least. When no pair is left, the tiles still on the layout may be
shuffled where they lie, drawn from the deal so a replay draws the same.

牌は、取れる位置に1組ずつ逆順で置いていくので、**どの配りもすべての牌を取れます**。難しさは、手を選び違えてもどれだけ取り切りやすいかで決まります。シードから5通りの配りを作り、取れる組を毎回無作為に選んで最後まで試します。`easy` は最も取り切れることが多い配り、`hard` は最も少ない配りです。取れる組がなくなったら、配置に残った牌をその場で混ぜられます。混ぜ方は配りから決まるので、再生でも同じになります。

A solve is written as text: each pair its two slots in base 36 (`"0a1c"`), a
shuffle `*`. `checkAwase` plays it on the deal and asks that the layout ends
empty: a few thousand steps, no search, safe to run on a server.

解答は文字列で書きます。各組の2つの位置は36進数（`"0a1c"`）、混ぜる操作は `*` です。`checkAwase` は配りに対して手を再生し、最後に配置が空かを確かめます。数千ステップで済み、探索しないため、サーバーで安全に実行できます。

### Options and challenges / オプションとチャレンジ

The same deal can be played for something else. Hints, shuffles and undo can be given, limited or taken away, and seven
challenges lay a goal and a clock over a deal. None of it changes a deal, so every one can still be cleared.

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

The seven challenges, what each asks and the numbers behind them, are in [docs/CHALLENGES.md](../CHALLENGES.md). A run has no clock of its own: every move is given `at`, milliseconds on any clock you keep, so a run is testable and a server may replay one. `<jarajara-layout challenge="spark" timer controls>` plays them, its clock counting down.
The challenges come from the ideas of Mah's challenge modes (see [CREDITS.md](../../CREDITS.md)); the code, the numbers and the layouts are Jarajara's own.

7つのチャレンジの目標と設定値については、[docs/CHALLENGES.md](../CHALLENGES.md) をご覧ください。対局自体には時計がありません。各操作に、自分で管理する時計の時刻をミリ秒単位で `at` として渡すので、テストやサーバーでの再生ができます。`<jarajara-layout challenge="spark" timer controls>` で遊べ、時計は残り時間を表示します。チャレンジの発想は Mah のチャレンジモードが元になっています（[CREDITS.md](../../CREDITS.md) 参照）。コード、設定値、配置は Jarajara 独自のものです。

## Awase at a table / 卓で合わせ

```ts no-check
import { computerPair, playAtTable, readTable, startTable } from "@johnmorrisdotca/jarajara/table";

let table = startTable(generateAwase(15, "medium", 7), [{ name: "Ann" }, { name: "Computer", computer: true }]);
const pair = computerPair(table)!;                 // the computer's choice for whoever is to move
table = playAtTable(table, pair[0], pair[1])!.table;
readTable(table);                                  // whose turn, the scores, the pairs taken, whether it is over
```

Two to four players share one layout and take turns, each taking one free
pair. Every pair scores: the plain suit tiles one, the ones and nines two, a
wind three, a dragon four, and a flower or season pair two and another turn.
When the player to move has no pair, the tiles are shuffled and they go on.
Most points when the layout is cleared wins. Everything is face up, so one
device can be passed round with no cover screen.

2〜4人で同じ配置を使い、順番に取れる組を1組ずつ取ります。どの組にも得点があり、数牌は1点、1と9は2点、風牌は3点、三元牌は4点、花牌と季節牌の組は2点でもう一度手番があります。手番の人に取れる組がなければ、牌を混ぜてその人が続けます。すべての牌を取った時点で、点が最も多い人が勝ちます。牌はすべて表向きなので、画面を隠さずに1台の端末を回して遊べます。

## Drawing / 描画

```ts no-check
import { layoutSvg, tileSvg, tileFaceSymbols, TILE_INK } from "@johnmorrisdotca/jarajara/faces";

tileSvg("F");                                      // one tile, the red dragon, as a whole <svg>
layoutSvg(15, cells, { chosen: 12, showFree: true }); // a layout, stacked, far to near, the chosen tile ringed
```

The faces are a Japanese-style set in plain strokes that read at thirty pixels, drawn as strings, so they go into any page or framework. A tile is a solid block, with thickness and a shadow, in Jarajara's own design or FluffyStuff's riichi tiles; backs, cloths, mirrored views, Find and hints are options of the same calls. [docs/DRAWING.md](../DRAWING.md) describes the block, the frame, the backs and cloths, every option of `layoutSvg`, and how hints and Find work.

牌の図柄は日本式で、30ピクセルでも読めるように線をすっきり描いています。文字列なので、どのページやフレームワークにも組み込めます。牌は厚みと影のある立体で、Jarajara 独自の絵柄か、FluffyStuff のリーチ麻雀牌で描けます。同じ関数で、裏、卓布、反転した表示、「探す」、ヒントも指定できます。[docs/DRAWING.md](../DRAWING.md) では、牌の形、枠、裏、卓布、`layoutSvg` のすべてのオプション、ヒントと「探す」の動作を説明しています。

## Elements / 要素

Seven custom elements put the tiles on any page, with no framework. Load them once and write the tags:

7つのカスタム要素を使うと、フレームワークなしでどのページにも牌を置けます。一度読み込んで、タグを書きます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>

<jarajara-tile code="east" size="large" flip></jarajara-tile>
<jarajara-rack tiles="234m567p3456s11z77z" pick capacity="14"></jarajara-rack>
<jarajara-layout size="15" controls timer show-free cloth="green"></jarajara-layout>
```

Or `import "@johnmorrisdotca/jarajara/element/define"` in a bundle; `@johnmorrisdotca/jarajara/element` holds the classes alone, to extend or to define under other names. Importing either on a server is safe. Tiles and boards are never text-selectable, every element keeps one steady box, and each speaks English, Japanese, Chinese or French (its own `lang`, or the page's, and it follows a language chooser).

バンドルする場合は `import "@johnmorrisdotca/jarajara/element/define"` と書けます。`@johnmorrisdotca/jarajara/element` にはクラスだけが入っており、継承したり別の名前で定義したりできます。どちらもサーバーで安全に読み込めます。牌や盤はテキストとして選択できず、どの要素も枠の大きさを保ちます。各要素は英語、日本語、中国語、フランス語に対応しています。要素またはページの `lang` に従い、言語の切り替えにも追従します。

| Element / 要素 | What it is / 内容 |
| --- | --- |
| `<jarajara-tile code="F">` | One tile, face up or down, any design and back, turned by a tap with `flip` (and `sound`); `marked`; `spin()` / 牌1枚を、任意の絵柄や裏で表向き・裏向きにできます。`flip`（および `sound`）でタップ時に裏返せます。`marked` と `spin()` も使えます。 |
| `<jarajara-rack tiles="…">` | Tiles lined up in front of you: `hide()`, `show()`, `toggle(tiles?)`, `sort(order?)`, `group("suit" \| "kind")`, `ungroup()`, `unsort()`, `mixUp(seed?)`, `take(tile)`, `add(tile, at?)`, `replace()`, `lift()`, `lower()`, `mark()`, `unmark()`, `spin()`; a tap raises a tile with `pick` / 手元に牌を並べます。`hide()`、`show()`、`toggle(tiles?)`、`sort(order?)`、`group("suit" \| "kind")`、`ungroup()`、`unsort()`、`mixUp(seed?)`、`take(tile)`、`add(tile, at?)`、`replace()`、`lift()`、`lower()`、`mark()`、`unmark()`、`spin()` が使えます。`pick` を指定すると、タップで牌が持ち上がります。 |
| `<jarajara-layout size="15">` | A game of Awase to play on a stacked layout: free tiles, pick two to take, hint, shuffle, undo, a timer, limits on hints and shuffles, the seven challenges, matching tiles ringed, and the same layout lined up sorted by x, y and z / 積み重ねた配置で「合わせ」を遊べます。取れる牌を2枚選んで取る操作、ヒント、混ぜる、戻す、時計、ヒントと混ぜる回数の上限、7つのチャレンジがあります。同じ牌を枠で囲んだり、同じ配置を x、y、z の順に整列して表示したりもできます。 |
| `<jarajara-table players="3">` | Awase at a table of two to four, with computers in the seats that are not people's / 2〜4人の卓で「合わせ」を遊べます。人が座らない席にはコンピューターが入ります。 |
| `<jarajara-viewer query="east">` | A tile looked up by its code, a name in English or Japanese, or hand notation, with what it is / 牌をコード、英語や日本語の名前、手牌の表記で調べ、どんな牌かを表示します。 |
| `<jarajara-group group="winds">` | A group of the set shown: a suit, `honours`, `bonus`, `terminals`, `simples`, … / 牌一式の中から、萬子・筒子・索子のいずれかや、`honours`、`bonus`、`terminals`、`simples` などのグループを表示します。 |
| `<jarajara-set>` | The whole set as an inventory: 42 faces and their counts, or all 144 tiles; given `tiles`, it counts what a hand holds / 42種類の牌とそれぞれの枚数、または144枚すべてを一覧で表示します。`tiles` を渡すと手牌に含まれる牌を数えます。 |

Every attribute of every tag, its methods and its events are in [docs/ELEMENTS.md](../ELEMENTS.md), in a table for each tag, held to the code by a test.

各タグのすべての属性、メソッド、イベントは、[docs/ELEMENTS.md](../ELEMENTS.md) にタグごとの表で載せています。表とコードが合っていることはテストで確認しています。

## Designs / 絵柄

Jarajara's own tiles are the default and cost nothing extra. A second design is FluffyStuff's riichi tiles (public
domain, CC0), regular and black, with their own backs and the red fives; they draw no flowers or seasons, so those stay
Jarajara's own within them. Each is fetched the first time it is asked for, so a page that stays with the default never
loads them.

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

`TILE_DESIGNS` lists them. A design's own back is named like the design (`back="riichi"`), and an element given a
design and no `back` shows that design's own. Where the drawings come from and under what licence is in
[CREDITS.md](../../CREDITS.md).

`TILE_DESIGNS` に絵柄の一覧があります。専用の裏には絵柄と同じ名前がついています（`back="riichi"`）。要素に絵柄を指定して `back` を省くと、その絵柄の専用の裏が使われます。絵柄の出典とライセンスは [CREDITS.md](../../CREDITS.md) にあります。

## Sounds / 音

```ts
import { createTileSounds } from "@johnmorrisdotca/jarajara/tile-sounds";

const sounds = createTileSounds();            // nothing fetched, no audio context, until the first sound
sounds.play("shuffle");                       // pick, place, flip, pair, shuffle, win
sounds.play("place", { count: 13, delay: 900 });
```

Tile clacks cut from Kenney's Casino Audio (CC0), loaded the first time one is played; where they cannot be loaded or
decoded, a short click made in the browser stands in, and a platform with no audio is silent without an error. Every
element takes `sound` and is silent without it: every action of a tile and a rack (turned, spun, sorted, grouped, mixed, raised,
lowered, marked, taken out, put in, dealt), and of a board a tile chosen, a hint, a pair taken, an undo, a shuffle and a cleared layout, a
pair at a table. The recordings are `@johnmorrisdotca/jarajara/sounds`,
tens of kilobytes as text.

牌の音は Kenney の Casino Audio（CC0）から切り出したもので、最初に鳴らすときに読み込みます。読み込みやデコードができない場合は、ブラウザーで作る短いクリック音を使います。音を再生できない環境では、エラーを出さずに無音になります。どの要素も `sound` を指定すると音が鳴り、省くと無音です。牌や牌立ての操作（裏返す、回す、並べ替える、グループに分ける、混ぜる、持ち上げる、下ろす、印をつける、取り出す、加える、配る）のほか、盤で牌を選ぶ、ヒントを出す、組を取る、戻す、混ぜる、すべての牌を取る、卓で組を取る操作にも音があります。録音は `@johnmorrisdotca/jarajara/sounds` にあり、文字列で数十キロバイトです。

## Looking tiles up / 牌を調べる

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

The notation is `123m` characters, `123p` circles, `123s` bamboo, `1z`–`4z` the winds and `5z`–`7z` white, green and red dragons, and Jarajara's own `1f` flowers and `1t` seasons. `0m`, `0p` and `0s` read as fives.

表記は、萬子が `123m`、筒子が `123p`、索子が `123s`、風牌が `1z`〜`4z`、白・發・中が `5z`〜`7z` です。花牌の `1f` と季節牌の `1t` は Jarajara 独自の表記です。`0m`、`0p`、`0s` はそれぞれ5として読み取ります。

Tiles can also be [found by kind](../FACE-TAGS.md) with `findFaces`, `TAGS` and `facets`.

`findFaces`、`TAGS`、`facets` を使って、[種類から牌を探す](../FACE-TAGS.md)こともできます。

## Sorting and grouping tiles / 牌の並べ替えとグループ分け

```ts no-check
import { arrangeTiles, groupTiles, mixTiles, sortSlots, readSlotKeys } from "@johnmorrisdotca/jarajara";

arrangeTiles(hand, "suit");          // "suit", "rank", "kind", "code" or "dealt"
groupTiles(hand, "kind");            // [numbers, honours, bonus tiles]
mixTiles(hand, 42);                  // another order, the same one for the same seed
sortSlots(layout, ["-z", "x", "y"]); // a layout's slots from the top of the stacks, then across
```
