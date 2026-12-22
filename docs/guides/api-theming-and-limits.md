---
title: API, theming and limits / API・見た目の設定・上限と範囲
section: explanation
order: 13
description: Package entries, style properties, cloth colours and supported limits. / エントリー、見た目の設定、卓布の色、対応する範囲をまとめています。
---

## API / API リファレンス

| Import / インポート先 | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/jarajara` | the set (`MAHJONG_FACES`, `faceOf`, `tilesMatch`, `matchClass`, `bonusRuleOf`, `setPairs`, `pairPoints`), names and lookup (`faceWords`, `tileName`, `findFace`, `findFaces`, `readTiles`, `writeTiles`, `readNotation`, `writeNotation`, `TILE_GROUPS`, `groupFaces`, `setInventory`, `copiesOf`, `countTiles`), arranging (`arrangeTiles`, `arrangeIndexes`, `groupTiles`, `mixTiles`, `sortSlots`, `readSlotKeys`, `describeSlot`), the layouts (`MAHJONG_LAYOUTS`, `MORE_LAYOUTS`, `ALL_LAYOUTS`, `layoutFor`, `layoutExtent`), the board (`geometryOf`, `isFree`, `freeSlots`, `freePairs`, `blockedBy`, `canTake`, `takePair`, `tilesLeft`, `isCleared`, `hintFor`, `matchesOf`), dealing (`layPairs`, `pairsLeft`, `shuffleTiles`), games as text (`encodeMoves`, `decodeMoves`, `playSolve`, `dealFits`), `seededRandom` and `shuffled`<br>牌一式（`MAHJONG_FACES`、`faceOf`、`tilesMatch`、`matchClass`、`bonusRuleOf`、`setPairs`、`pairPoints`）、名前と検索（`faceWords`、`tileName`、`findFace`、`findFaces`、`readTiles`、`writeTiles`、`readNotation`、`writeNotation`、`TILE_GROUPS`、`groupFaces`、`setInventory`、`copiesOf`、`countTiles`）、並べ方（`arrangeTiles`、`arrangeIndexes`、`groupTiles`、`mixTiles`、`sortSlots`、`readSlotKeys`、`describeSlot`）、配置（`MAHJONG_LAYOUTS`、`MORE_LAYOUTS`、`ALL_LAYOUTS`、`layoutFor`、`layoutExtent`）、盤（`geometryOf`、`isFree`、`freeSlots`、`freePairs`、`blockedBy`、`canTake`、`takePair`、`tilesLeft`、`isCleared`、`hintFor`、`matchesOf`）、配り（`layPairs`、`pairsLeft`、`shuffleTiles`）、対局の文字列（`encodeMoves`、`decodeMoves`、`playSolve`、`dealFits`）、`seededRandom` と `shuffled` |
| `@johnmorrisdotca/jarajara/awase` | `generateAwase(size, level, seed)`, `checkAwase(size, givens, answer)`, `freshAwaseSeed(rule)`, `bonusRuleOfSeed`, `clearRate`; options and challenges: `AWASE_CHALLENGES`, `awaseRules`, `startRun`, `runTake`, `runShuffle`, `runUndo`, `runHint(run, chosen?)`, `runStart`, `runTick`, `runRemaining`, `runPairs`, `runMarked`, `readRun`, `dailyAwase`<br>`generateAwase(size, level, seed)`、`checkAwase(size, givens, answer)`、`freshAwaseSeed(rule)`、`bonusRuleOfSeed`、`clearRate`。オプションとチャレンジには `AWASE_CHALLENGES`、`awaseRules`、`startRun`、`runTake`、`runShuffle`、`runUndo`、`runHint(run, chosen?)`、`runStart`、`runTick`、`runRemaining`、`runPairs`、`runMarked`、`readRun`、`dailyAwase` があります。 |
| `@johnmorrisdotca/jarajara/table` | `startTable`, `readTable`, `tablePairs`, `playAtTable`, `takeAtTable`, `undoAtTable`, `computerPair`, `encodeTable`, `decodeTable`, `seatName`, `SEAT_WINDS` |
| `@johnmorrisdotca/jarajara/faces` | `tileSvg`, `tileFaceSvg`, `tileFaceSymbols`, `faceWords`, `layoutSvg`, `layoutBox`, `layoutFrame`, `tileAt`, `TILE_BOX`, the block (`blockColours`, `blockSvg`, `shadowSvg`, `faceEdgeSvg`, `TILE_DEPTH`, `TILE_MIRRORS`), the backs (`tileBackSvg`, `tileBackFace`, `backBase`, `TILE_BACKS`), designs (`jarajaraDesign`, `loadTileDesign`, `TILE_DESIGNS`, `redFiveIndexes`), cloths (`JARAJARA_CLOTHS`, `CLOTHS`, `isCloth`, `clothVars`), and the colours `TILE_INK`, `TILE_BODY`, `TILE_MARKS`<br>`tileSvg`、`tileFaceSvg`、`tileFaceSymbols`、`faceWords`、`layoutSvg`、`layoutBox`、`layoutFrame`、`tileAt`、`TILE_BOX`、牌の形（`blockColours`、`blockSvg`、`shadowSvg`、`faceEdgeSvg`、`TILE_DEPTH`、`TILE_MIRRORS`）、裏（`tileBackSvg`、`tileBackFace`、`backBase`、`TILE_BACKS`）、絵柄（`jarajaraDesign`、`loadTileDesign`、`TILE_DESIGNS`、`redFiveIndexes`）、卓布（`JARAJARA_CLOTHS`、`CLOTHS`、`isCloth`、`clothVars`）、色（`TILE_INK`、`TILE_BODY`、`TILE_MARKS`） |
| `@johnmorrisdotca/jarajara/tile-sounds` | `createTileSounds`, `TILE_SOUND_KINDS`, `MOST_SOUNDS_AT_ONCE`, `soundTimes` |
| `@johnmorrisdotca/jarajara/sounds` | `TILE_SOUND_DATA`, the recordings as base64 AAC<br>`TILE_SOUND_DATA` は base64 形式の AAC の録音です。 |
| `@johnmorrisdotca/jarajara/designs/riichi` | `RIICHI`: the regular riichi tiles as drawings, over a hundred kilobytes<br>`RIICHI` は通常版のリーチ麻雀牌の図柄で、100キロバイトを超えます。 |
| `@johnmorrisdotca/jarajara/designs/riichi-black` | `RIICHI_BLACK`: the black riichi tiles as drawings, over a hundred kilobytes<br>`RIICHI_BLACK` は黒のリーチ麻雀牌の図柄で、100キロバイトを超えます。 |
| `@johnmorrisdotca/jarajara/element` | the element classes (`JarajaraTile`, `JarajaraRack`, `JarajaraLayout`, `JarajaraTable`, `JarajaraGroup`, `JarajaraSet`, `JarajaraViewer`), `hintPair`, `setPageSounds`, `MOST_SOUNDING`, `rackPlaces`, `rackWidth`, `ELEMENT_SIZES`, `STRINGS`, `followLanguage`, `languageOf`, `allowanceOf`<br>要素のクラス（`JarajaraTile`、`JarajaraRack`、`JarajaraLayout`、`JarajaraTable`、`JarajaraGroup`、`JarajaraSet`、`JarajaraViewer`）、`hintPair`、`setPageSounds`、`MOST_SOUNDING`、`rackPlaces`、`rackWidth`、`ELEMENT_SIZES`、`STRINGS`、`followLanguage`、`languageOf`、`allowanceOf` |
| `@johnmorrisdotca/jarajara/element/define` | defines the seven tags on the page, for its effect<br>読み込むとページに7つのタグを定義します。 |

Every function is pure: it returns new values and never changes what it was
given.

すべての関数は純粋で、渡された値を変えずに新しい値を返します。

## Theming / 見た目の設定

Nothing here is branded. The tiles are light objects and their colours are fixed, since a tile looks the same on any table (`TILE_INK`, `TILE_BODY` and `TILE_MARKS` hold them, to read); the table under them is the page's. The tags are themed by custom properties, which pass into their shadow roots, so a page sets only the ones it wants different, on the tag or above it:

ブランド表示はありません。牌は明るい色で、どの卓でも同じ見た目になるよう色は固定しています（`TILE_INK`、`TILE_BODY`、`TILE_MARKS` から読み取れます）。下に敷く卓布はページ側で決めます。タグの見た目は、シャドウルートにも渡るカスタムプロパティーで設定します。変えたい項目だけを、タグかその親側の要素に設定します。

| Property / プロパティー | What it styles / 設定する箇所 | Default / 既定値 |
| --- | --- | --- |
| `--jarajara-tile-width` | the width of a tile in `<jarajara-tile>` and in the viewers, when no `size` or `width` says<br>`size` や `width` が指定されていないときの、`<jarajara-tile>` とビューアーの牌の幅 | `48px` |
| `--jarajara-pad` | the padding between a cloth's rim and the board<br>卓布の縁から盤までの余白 | `14px` |
| `--jarajara-box` | the board's box, as a ratio, under `box`<br>`box` で指定する盤の枠の縦横比 | the ratio `box` names<br>`box` の指定値 |
| `--jarajara-felt` | a cloth's felt<br>卓布のフェルト | set by `cloth`<br>`cloth` で指定 |
| `--jarajara-felt-deep` | a cloth's deep edge<br>卓布の濃い縁 | set by `cloth`<br>`cloth` で指定 |
| `--jarajara-felt-ink` | the ink written on a cloth, and its rim<br>卓布の文字と縁の色 | `#f3efe4` |
| `--jarajara-focus` | the ring round a tile, a rack's tile or a viewer's choice that has the keyboard<br>キーボードでフォーカスしている牌、牌立ての牌、ビューアーの選択肢を囲む枠 | `#b5452c` |
| `--jarajara-marker` | the dot of a marked tile<br>印をつけた牌の点 | `#f2b134` |
| `--jarajara-note` | the board's line of notes, such as "That tile is not free"<br>盤の「その牌は取れません」などの案内を表示する行 | `#b5452c` |
| `--jarajara-flip-ms` | how long a tile takes to turn over<br>牌が裏返るまでの時間 | `520ms` |

```css
jarajara-layout { --jarajara-pad: 8px; --jarajara-note: #7a1f12; }
jarajara-tile { --jarajara-tile-width: 64px; --jarajara-flip-ms: 300ms; }
```

A `cloth` is one choice of the three felt properties, which `clothVars(name)` gives as an object for a page that wants the felt without a tag:

`cloth` は、フェルトを設定する3つのプロパティーの組み合わせです。タグを置かずにフェルトの色を使いたいページでは、`clothVars(name)` からオブジェクトとして受け取れます。

| Cloth / 卓布 | Felt / フェルト | Deep edge / 濃い縁 | Ink / 文字色 |
| --- | --- | --- | --- |
| `green` | `#2f5d4a` | `#1f4135` | `#f3efe4` |
| `blue` | `#2865a6` | `#1a4677` | `#f3efe4` |
| `red` | `#a3342e` | `#7a231f` | `#f3efe4` |
| `black` | `#2f3236` | `#1b1d20` | `#ece8dc` |
| `wood` | `#e2ba7a` | `#c4954f` | `#2b1d0e` |

The buttons and the viewer's box are drawn light too, with dark text, whatever the page's theme; on a dark page the tags look best on a `cloth`. The demo's felt and cloth patches are the family's [`demo/family.css`](../../demo/family.css). The parts of the tags carry `part` names (`back`, `board`, `button`, `clock`, `controls`, `face`, `frame`, `marker`, `rack`, `seats`, `status` and `tile`) for anything a property cannot reach.

ページのテーマにかかわらず、ボタンとビューアーの枠も明るい色に濃い文字で描きます。暗いページでは、`cloth` の上にタグを置くとよく見えます。デモのフェルトと卓布の見本は、シリーズ共通の [`demo/family.css`](../../demo/family.css) を使っています。プロパティーで届かない箇所は、タグの `part` 名（`back`、`board`、`button`、`clock`、`controls`、`face`、`frame`、`marker`、`rack`、`seats`、`status`、`tile`）で設定できます。

## Limits / 上限と範囲

All of these are held by tests, and the ones with a name are exported.

すべてテストで確認しており、名前のあるものはエクスポートしています。

| Limit / 項目 | Value / 値 | Where / 参照先 |
| --- | --- | --- |
| The set<br>牌一式 | 144 tiles in 42 faces<br>42種類、144枚 | `MAHJONG_FACES`, `setInventory` |
| Layouts<br>配置 | thirteen, 8 to 576 tiles, widths 4, 8 to 17, 20 and 26<br>13種類、8〜576枚。幅は4、8〜17、20、26 | `ALL_LAYOUTS`, `layoutFor` |
| Levels<br>難しさ | `easy`, `medium`, `hard` | `generateAwase` |
| A seed<br>シード | a whole number from 1 to 2,147,483,647<br>1〜2,147,483,647の整数 | `SEED_MOST`, `freshAwaseSeed` |
| Seeds for the identical rule<br>同一ルール用のシード | 1,500,000,000 to 1,599,999,999 | `AWASE_SAME_BLOCK`, `bonusRuleOfSeed` |
| A table<br>卓 | 2 to 4 players, a name up to 20 characters<br>2〜4人、名前は20文字まで | `AWASE_TABLE` |
| Challenges<br>チャレンジ | seven<br>7つ | `AWASE_CHALLENGES` |
| A solve<br>解答 | each pair is its two slots in four base-36 characters, a shuffle is `*`<br>1組の2つの位置を36進数の4文字で表し、混ぜる操作を `*` で表します。 | `encodeMoves`, `decodeMoves` |
| What a check does<br>確認の動作 | plays the moves once: a few thousand steps at most, no search<br>手を一度再生します。多くても数千ステップで、探索はしません。 | `checkAwase` |
| Clicks at once<br>同時に鳴るクリック音 | 12 from one element, and 8 from one call of the sound player<br>1つの要素から12音、音を鳴らす関数の1回の呼び出しから8音 | `MOST_SOUNDING`, `MOST_SOUNDS_AT_ONCE` |
| A tile's width<br>牌の幅 | at most 600 pixels, from `width`<br>`width` で最大600ピクセル | `<jarajara-tile>`, the viewers<br>`<jarajara-tile>` とビューアー |
| The riichi designs<br>リーチ麻雀牌の絵柄 | over a hundred kilobytes of drawings each, fetched when first asked for<br>それぞれ100キロバイト超の図柄を、最初に指定されたときに読み込みます。 | `/designs/riichi`, `/designs/riichi-black` |
| The recordings<br>録音 | tens of kilobytes as text, fetched when the first sound plays<br>文字列で数十キロバイトあり、最初の音を鳴らすときに読み込みます。 | `/sounds` |

Making a deal plays five deals out (see [Awase](tiles-and-rules.md#awase)), so a server that only checks should never make one: `checkAwase` plays only the moves it is given.

配りを作ると5つの配りを最後まで試します（[合わせ](tiles-and-rules.md#awase)を参照）。確認だけを行うサーバーでは、配りを作らないでください。`checkAwase` は渡された手だけを再生します。

## Accessibility / アクセシビリティ

- **Tiles and boards are named in English, Japanese, Chinese or French.** A single tile, a rack's tiles and the viewers' tiles have a name a screen reader says ("east wind", 東), and a layout is labelled with how many tiles are left. The board's line of how the game stands ("132 tiles left · 12 pairs you can take") and its notes ("That tile is not free") are a polite live region, so a change is spoken without moving focus.
  **牌と盤には英語、日本語、中国語、フランス語の名前があります。** 牌1枚、牌立ての牌、ビューアーの牌にはスクリーンリーダーが読む名前（「east wind」「東」など）があり、配置のラベルには残りの枚数が入ります。盤には進み具合（「残り132枚・取れる組12」）や案内（「その牌は取れません」）を表示する控えめなライブリージョンがあり、フォーカスを動かさずに変更が読み上げられます。
- **A tile is not told by its picture alone.** Every suit tile and wind carries its number or letter small in the corner, for a reader who does not count dots at a glance or read 東 as east, and with `show-free` a blocked tile is washed darker, which is a second sign beside the free tile's full colour.
  **牌は図柄だけで見分ける必要はありません。** 筒の数をひと目で数えにくい方や、「東」を east と読めない方のために、数牌と風牌の隅に数字や文字を小さく表示します。`show-free` では取れない牌を暗くし、元の色のまま表示される取れる牌と見分ける手がかりを増やします。
- **The keyboard.** A flippable tile and a rack's tiles are keyboard controls: Tab to one, Enter or Space to turn it or pick it up, and the arrow keys to move along a rack. The buttons of a game (New deal, Undo, Hint, Shuffle, Flip) are native buttons at least 44 pixels high, and so are the demo's options.
  **キーボード。** 裏返せる牌と牌立ての牌はキーボードで操作できます。Tab で牌を選び、Enter または Space で裏返すか持ち上げ、矢印キーで牌立ての中を移動します。ゲームのボタン（新しく配る、戻す、ヒント、混ぜる、反転）とデモのオプションは、高さ44ピクセル以上の標準のボタンです。
- **Reduced motion.** A tile turning, a rack rearranging, a spin and a pair lifting off are all skipped under `prefers-reduced-motion: reduce`.
  **動きを減らす設定。** `prefers-reduced-motion: reduce` では、牌を裏返す、牌立てで牌を並べ替える、牌を回す、組が浮き上がるアニメーションを省きます。
- **Colour and contrast.** The tiles are light objects with fixed colours, and every tile is drawn with a seam and a raised edge so that a row of tiles can be counted in every design, black ones included; the colour pairs of the felts have not been measured against WCAG contrast ratios.
  **色とコントラスト。** 牌は明るい固定色で、黒を含むどの絵柄でも並んだ牌を数えられるよう、各牌に継ぎ目と盛り上がった縁を描いています。フェルトの色の組み合わせは、WCAG のコントラスト比に照らして測定していません。
- **Sound is optional** and never the only sign of anything: off unless a page turns it on, and every move also changes the picture and the live line.
  **音は任意**で、音だけで伝える情報はありません。ページ側で有効にするまでは無音です。どの操作でも表示と読み上げ用の行が変わります。
- **Not yet: playing a layout by keyboard.** A layout's tiles are played by pointer; moving between the free tiles and choosing one is on the [Roadmap](https://github.com/johnmorrisdotca/jarajara/blob/main/docs/guides/api-theming-and-limits.md#roadmap--今後の予定). A page that needs it today can call `take(a, b)` and `hint()` from its own controls, as the demo's buttons do. Touch targets inside a layout are the tiles' own size, which depends on the board's box.
  **未対応：キーボードで配置を遊ぶこと。** 配置の牌はポインターで操作します。取れる牌の間を移動して選ぶ機能は[今後の予定](https://github.com/johnmorrisdotca/jarajara/blob/main/docs/guides/api-theming-and-limits.md#roadmap--今後の予定)にあります。今必要なページは、デモのボタンと同じように、独自の操作部品から `take(a, b)` と `hint()` を呼び出せます。配置のタッチ範囲は牌そのものの大きさで、盤の枠の大きさによって変わります。
- **Not yet: Japanese read by a native reader** (see [Languages](../../README.md#languages--対応言語)).
  **未対応：日本語の母語話者による確認**（[対応言語](../../README.md#languages--対応言語)を参照）。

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
