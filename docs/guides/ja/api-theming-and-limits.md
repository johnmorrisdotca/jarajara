---
title: API・見た目の設定・上限と範囲
section: explanation
order: 13
description: エントリー、見た目の設定、卓布の色、対応する範囲をまとめています。
---

## API リファレンス

| インポート先 | 内容 |
| --- | --- |
| `@johnmorrisdotca/jarajara` | 牌一式（`MAHJONG_FACES`、`faceOf`、`tilesMatch`、`matchClass`、`bonusRuleOf`、`setPairs`、`pairPoints`）、名前と検索（`faceWords`、`tileName`、`findFace`、`findFaces`、`readTiles`、`writeTiles`、`readNotation`、`writeNotation`、`TILE_GROUPS`、`groupFaces`、`setInventory`、`copiesOf`、`countTiles`）、並べ方（`arrangeTiles`、`arrangeIndexes`、`groupTiles`、`mixTiles`、`sortSlots`、`readSlotKeys`、`describeSlot`）、配置（`MAHJONG_LAYOUTS`、`MORE_LAYOUTS`、`ALL_LAYOUTS`、`layoutFor`、`layoutExtent`）、盤（`geometryOf`、`isFree`、`freeSlots`、`freePairs`、`blockedBy`、`canTake`、`takePair`、`tilesLeft`、`isCleared`、`hintFor`、`matchesOf`）、配り（`layPairs`、`pairsLeft`、`shuffleTiles`）、対局の文字列（`encodeMoves`、`decodeMoves`、`playSolve`、`dealFits`）、`seededRandom` と `shuffled` |
| `@johnmorrisdotca/jarajara/awase` | `generateAwase(size, level, seed)`、`checkAwase(size, givens, answer)`、`freshAwaseSeed(rule)`、`bonusRuleOfSeed`、`clearRate`。オプションとチャレンジには `AWASE_CHALLENGES`、`awaseRules`、`startRun`、`runTake`、`runShuffle`、`runUndo`、`runHint(run, chosen?)`、`runStart`、`runTick`、`runRemaining`、`runPairs`、`runMarked`、`readRun`、`dailyAwase` があります。 |
| `@johnmorrisdotca/jarajara/table` | `startTable`, `readTable`, `tablePairs`, `playAtTable`, `takeAtTable`, `undoAtTable`, `computerPair`, `encodeTable`, `decodeTable`, `seatName`, `SEAT_WINDS` |
| `@johnmorrisdotca/jarajara/faces` | `tileSvg`、`tileFaceSvg`、`tileFaceSymbols`、`faceWords`、`layoutSvg`、`layoutBox`、`layoutFrame`、`tileAt`、`TILE_BOX`、牌の形（`blockColours`、`blockSvg`、`shadowSvg`、`faceEdgeSvg`、`TILE_DEPTH`、`TILE_MIRRORS`）、裏（`tileBackSvg`、`tileBackFace`、`backBase`、`TILE_BACKS`）、絵柄（`jarajaraDesign`、`loadTileDesign`、`TILE_DESIGNS`、`redFiveIndexes`）、卓布（`JARAJARA_CLOTHS`、`CLOTHS`、`isCloth`、`clothVars`）、色（`TILE_INK`、`TILE_BODY`、`TILE_MARKS`） |
| `@johnmorrisdotca/jarajara/tile-sounds` | `createTileSounds`, `TILE_SOUND_KINDS`, `MOST_SOUNDS_AT_ONCE`, `soundTimes` |
| `@johnmorrisdotca/jarajara/sounds` | `TILE_SOUND_DATA` は base64 形式の AAC の録音です。 |
| `@johnmorrisdotca/jarajara/designs/riichi` | `RIICHI` は通常版のリーチ麻雀牌の図柄で、100キロバイトを超えます。 |
| `@johnmorrisdotca/jarajara/designs/riichi-black` | `RIICHI_BLACK` は黒のリーチ麻雀牌の図柄で、100キロバイトを超えます。 |
| `@johnmorrisdotca/jarajara/element` | 要素のクラス（`JarajaraTile`、`JarajaraRack`、`JarajaraLayout`、`JarajaraTable`、`JarajaraGroup`、`JarajaraSet`、`JarajaraViewer`）、`hintPair`、`setPageSounds`、`MOST_SOUNDING`、`rackPlaces`、`rackWidth`、`ELEMENT_SIZES`、`STRINGS`、`followLanguage`、`languageOf`、`allowanceOf` |
| `@johnmorrisdotca/jarajara/element/define` | 読み込むとページに7つのタグを定義します。 |

すべての関数は純粋で、渡された値を変えずに新しい値を返します。

## 見た目の設定

ブランド表示はありません。牌は明るい色で、どの卓でも同じ見た目になるよう色は固定しています（`TILE_INK`、`TILE_BODY`、`TILE_MARKS` から読み取れます）。下に敷く卓布はページ側で決めます。タグの見た目は、シャドウルートにも渡るカスタムプロパティーで設定します。変えたい項目だけを、タグかその親側の要素に設定します。

| プロパティー | 設定する箇所 | 既定値 |
| --- | --- | --- |
| `--jarajara-tile-width` | `size` や `width` が指定されていないときの、`<jarajara-tile>` とビューアーの牌の幅 | `48px` |
| `--jarajara-pad` | 卓布の縁から盤までの余白 | `14px` |
| `--jarajara-box` | `box` で指定する盤の枠の縦横比 | `box` の指定値 |
| `--jarajara-felt` | 卓布のフェルト | `cloth` で指定 |
| `--jarajara-felt-deep` | 卓布の濃い縁 | `cloth` で指定 |
| `--jarajara-felt-ink` | 卓布の文字と縁の色 | `#f3efe4` |
| `--jarajara-focus` | キーボードでフォーカスしている牌、牌立ての牌、ビューアーの選択肢を囲む枠 | `#b5452c` |
| `--jarajara-marker` | 印をつけた牌の点 | `#f2b134` |
| `--jarajara-note` | 盤の「その牌は取れません」などの案内を表示する行 | `#b5452c` |
| `--jarajara-flip-ms` | 牌が裏返るまでの時間 | `520ms` |

```css
jarajara-layout { --jarajara-pad: 8px; --jarajara-note: #7a1f12; }
jarajara-tile { --jarajara-tile-width: 64px; --jarajara-flip-ms: 300ms; }
```

`cloth` は、フェルトを設定する3つのプロパティーの組み合わせです。タグを置かずにフェルトの色を使いたいページでは、`clothVars(name)` からオブジェクトとして受け取れます。

| 卓布 | フェルト | 濃い縁 | 文字色 |
| --- | --- | --- | --- |
| `green` | `#2f5d4a` | `#1f4135` | `#f3efe4` |
| `blue` | `#2865a6` | `#1a4677` | `#f3efe4` |
| `red` | `#a3342e` | `#7a231f` | `#f3efe4` |
| `black` | `#2f3236` | `#1b1d20` | `#ece8dc` |
| `wood` | `#e2ba7a` | `#c4954f` | `#2b1d0e` |

ページのテーマにかかわらず、ボタンとビューアーの枠も明るい色に濃い文字で描きます。暗いページでは、`cloth` の上にタグを置くとよく見えます。デモのフェルトと卓布の見本は、シリーズ共通の [Kazoku UI](https://github.com/johnmorrisdotca/kazoku-ui) のスタイルシートです。プロパティーで届かない箇所は、タグの `part` 名（`back`、`board`、`button`、`clock`、`controls`、`face`、`frame`、`marker`、`rack`、`seats`、`status`、`tile`）で設定できます。

## 上限と範囲

すべてテストで確認しており、名前のあるものはエクスポートしています。

| 項目 | 値 | 参照先 |
| --- | --- | --- |
| 牌一式 | 42種類、144枚 | `MAHJONG_FACES`, `setInventory` |
| 配置 | 13種類、8〜576枚。幅は4、8〜17、20、26 | `ALL_LAYOUTS`, `layoutFor` |
| 難しさ | `easy`, `medium`, `hard` | `generateAwase` |
| シード | 1〜2,147,483,647の整数 | `SEED_MOST`, `freshAwaseSeed` |
| 同一ルール用のシード | 1,500,000,000 to 1,599,999,999 | `AWASE_SAME_BLOCK`, `bonusRuleOfSeed` |
| 卓 | 2〜4人、名前は20文字まで | `AWASE_TABLE` |
| チャレンジ | 7つ | `AWASE_CHALLENGES` |
| 解答 | 1組の2つの位置を36進数の4文字で表し、混ぜる操作を `*` で表します。 | `encodeMoves`, `decodeMoves` |
| 確認の動作 | 手を一度再生します。多くても数千ステップで、探索はしません。 | `checkAwase` |
| 同時に鳴るクリック音 | 1つの要素から12音、音を鳴らす関数の1回の呼び出しから8音 | `MOST_SOUNDING`, `MOST_SOUNDS_AT_ONCE` |
| 牌の幅 | `width` で最大600ピクセル | `<jarajara-tile>` とビューアー |
| リーチ麻雀牌の絵柄 | それぞれ100キロバイト超の図柄を、最初に指定されたときに読み込みます。 | `/designs/riichi`, `/designs/riichi-black` |
| 録音 | 文字列で数十キロバイトあり、最初の音を鳴らすときに読み込みます。 | `/sounds` |

配りを作ると5つの配りを最後まで試します（[合わせ](tiles-and-rules.md)を参照）。確認だけを行うサーバーでは、配りを作らないでください。`checkAwase` は渡された手だけを再生します。

## アクセシビリティ

- **牌と盤には英語、日本語、中国語、フランス語の名前があります。** 牌1枚、牌立ての牌、ビューアーの牌にはスクリーンリーダーが読む名前（「east wind」「東」など）があり、配置のラベルには残りの枚数が入ります。盤には進み具合（「残り132枚・取れる組12」）や案内（「その牌は取れません」）を表示する控えめなライブリージョンがあり、フォーカスを動かさずに変更が読み上げられます。
- **牌は図柄だけで見分ける必要はありません。** 筒の数をひと目で数えにくい方や、「東」を east と読めない方のために、数牌と風牌の隅に数字や文字を小さく表示します。`show-free` では取れない牌を暗くし、元の色のまま表示される取れる牌と見分ける手がかりを増やします。
- **キーボード。** 裏返せる牌と牌立ての牌はキーボードで操作できます。Tab で牌を選び、Enter または Space で裏返すか持ち上げ、矢印キーで牌立ての中を移動します。ゲームのボタン（新しく配る、戻す、ヒント、混ぜる、反転）とデモのオプションは、高さ44ピクセル以上の標準のボタンです。
- **動きを減らす設定。** `prefers-reduced-motion: reduce` では、牌を裏返す、牌立てで牌を並べ替える、牌を回す、組が浮き上がるアニメーションを省きます。
- **色とコントラスト。** 牌は明るい固定色で、黒を含むどの絵柄でも並んだ牌を数えられるよう、各牌に継ぎ目と盛り上がった縁を描いています。フェルトの色の組み合わせは、WCAG のコントラスト比に照らして測定していません。
- **音は任意**で、音だけで伝える情報はありません。ページ側で有効にするまでは無音です。どの操作でも表示と読み上げ用の行が変わります。
- **未対応：キーボードで配置を遊ぶこと。** 配置の牌はポインターで操作します。取れる牌の間を移動して選ぶ機能は[今後の予定](https://github.com/johnmorrisdotca/jarajara/blob/main/docs/guides/ja/api-theming-and-limits.md#今後の予定)にあります。今必要なページは、デモのボタンと同じように、独自の操作部品から `take(a, b)` と `hint()` を呼び出せます。配置のタッチ範囲は牌そのものの大きさで、盤の枠の大きさによって変わります。
- **未対応：日本語の母語話者による確認**（[対応言語](../../../README.md#languages--対応言語)を参照）。

## 今後の予定

次の機能はまだありません。[イシュー](https://github.com/johnmorrisdotca/jarajara/issues)を歓迎します。

- キーボードで配置を遊ぶ機能です。取れる牌の間を移動して選べるようにします。
- 盤を90度回したり、自由に回転させたりする機能です。必要な作業は `docs/LOOK.md` に書いてあります。
- 配置の追加です。[新しい配置を提案できます](https://github.com/johnmorrisdotca/jarajara/issues/new?template=suggest-a-layout.md)。

アカウント、ランキング、保存機能は意図して入れていません。対局はページ側で保存します。`jarajara-take` と `jarajara-deal` が必要な情報を渡し、`moves` が対局を文字列で表し、`restore(moves)` で再生できます。最初の5つの配置と、それらで作る配りは変わりません。
