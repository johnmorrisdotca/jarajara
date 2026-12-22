# Jarajara's words, in English and Simplified Chinese

Made from the source by `pnpm docs:make`. A test holds this list to the source.

**The Simplified Chinese has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown. The tiles' own
names are `faceWords` and `faceWordsJa` in `src/names.ts`, and the demo page's words are `WORDS` in `demo/words.js`.

## The tags

| Name | English | Simplified Chinese |
| --- | --- | --- |
| `tileFaceDown` | tile, face down | 牌，背面朝上 |
| `tileMarked` | {tile}, marked | {tile}，已标记 |
| `tileLifted` | {tile}, raised | {tile}，已抬起 |
| `tileBlank` | tile, blank | 空白牌 |
| `rackLabel` | {n} tiles: {tiles} | {n} 张牌：{tiles} |
| `rackEmpty` | no tiles | 没有牌 |
| `rackFaceDown` | {n} tiles, face down | {n} 张牌，背面朝上 |
| `groupLabel` | {group}: {tiles} | {group}：{tiles} |
| `setLabel` | The set: {n} tiles in {faces} faces | 整副牌：{n} 张，{faces} 种牌面 |
| `setHolds` | {have} of {total} tiles | {total} 张中的 {have} 张 |
| `copies` | ×{n} | ×{n} |
| `viewerLabel` | Tile viewer | 麻将牌查看器 |
| `viewerNone` | No tile is called that. | 没有叫这个名字的牌。 |
| `viewerType` | Type a code, a name or a hand | 输入代码、名称或一手牌 |
| `viewerCode` | Code | 代码 |
| `viewerSuit` | Suit | 花色 |
| `viewerRank` | Rank | 数字 |
| `viewerCopies` | Copies in the set | 整副牌中的张数 |
| `viewerPoints` | Points at the table | 牌桌上的分数 |
| `viewerNotation` | Hand notation | 手牌记法 |
| `viewerJapanese` | In Japanese | 日文 |
| `layoutLabel` | Mahjong layout, {n} tiles left | 麻将牌阵，剩余 {n} 张 |
| `layoutLined` | {n} tiles lined up, sorted by {keys} | {n} 张牌排成一行，按{keys}排序 |
| `left` | {tiles} tiles left · {pairs} {pairsWord} you can take | 剩余 {tiles} 张 · 可取 {pairs} {pairsWord} |
| `pair` | pair | 对 |
| `pairs` | pairs | 对 |
| `stuck` | No pair can be taken. Shuffle the tiles that are left, or undo. | 没有可以取走的对子。请洗乱剩下的牌，或撤销。 |
| `lost` | No shuffle can free what is left. | 无论怎么洗牌，剩下的牌都没有可取的了。 |
| `blocked` | That tile is not free: something lies on it, or both its sides are closed. | 这张牌现在取不了：上面压着牌，或者左右两边都被挡住。 |
| `noMatch` | Those two do not match. | 这两张牌不一样。 |
| `cleared` | Cleared, in {seconds} seconds. | 完成，用时 {seconds} 秒。 |
| `timeUp` | Time is up. | 时间到。 |
| `newDeal` | New deal | 重新发牌 |
| `undo` | Undo | 撤销 |
| `hint` | Hint | 提示 |
| `shuffle` | Shuffle | 洗牌 |
| `hintsLeft` | {n} hints left | 剩余提示 {n} 次 |
| `shufflesLeft` | {n} shuffles left | 剩余洗牌 {n} 次 |
| `noHints` | No hints are left. | 提示已经用完了。 |
| `noFreeMatch` | No free tile matches that one. Here is another pair. | 没有能取的牌可以和这张配对。给你换一对。 |
| `flip` | Flip | 翻面 |
| `noShuffles` | No shuffles are left. | 洗牌次数已经用完了。 |
| `sortedBy` | Sorted by {keys} | 按{keys}排序 |
| `won` | Won, with {score} points. | 获胜，得 {score} 分。 |
| `gold` | Take a pair of the gold tile. | 取走一对金色的牌。 |
| `spark` | The spark is on {tile}. | 火花在{tile}上。 |
| `sand` | Every pair adds time. | 每取一对都会加时。 |
| `blackout` | Only free tiles show their faces. | 只有能取的牌才显示牌面。 |
| `purge` | Take every {suit} tile ({done} of {goal}). | 取走所有{suit}的牌（{goal} 张中的 {done} 张）。 |
| `tableTurn` | {name}, take a pair. | {name}，请取一对。 |
| `tableThinking` | {name} is thinking. | {name}正在思考。 |
| `tableOver` | Done. Most points: {names}. | 结束。得分最高：{names}。 |
| `tableLabel` | Awase at a table of {n} | {n} 人牌桌上的 Awase |
| `rush` | {done} of {goal} pairs | {goal} 对中的 {done} 对 |
| `fortune` | {score} of {goal} points | {goal} 分中的 {score} 分 |

## The command line

The usage text (`--help`) is a block of prose of its own, in `usage`, and is left out here.

| Name | English | Simplified Chinese |
| --- | --- | --- |
| `tryHelp` | Try jarajara --help. | 请试试 jarajara --help。 |
| `unknownOption` | no option called {part}. | 没有叫 {part} 的选项。 |
| `needsValue` | {part} needs a value after it. | {part} 后面需要一个值。 |
| `noCommand` | no command called {part}. | 没有叫 {part} 的命令。 |
| `langBad` | --lang is en, ja, zh or fr. | --lang 只能是 en、ja 或 zh。 |
| `seedBad` | a seed is a whole number from 1 to 2147483647. | 种子是 1 到 2147483647 的整数。 |
| `seedRuleClash` | seed {seed} is a deal under the {seedRule} rule, not the {rule} rule. | 种子 {seed} 是 {seedRule} 规则下的一局，不是 {rule} 规则。 |
| `layoutBad` | no layout is called {part}. jarajara layouts lists them. | 没有叫 {part} 的牌阵。jarajara layouts 会列出所有牌阵。 |
| `levelBad` | a level is easy, medium or hard. | 难度只能是 easy、medium 或 hard。 |
| `ruleBad` | a rule is group or same. | 规则只能是 group 或 same。 |
| `playersBad` | a table is {least} to {most} players. | 牌桌人数为 {least} 到 {most} 人。 |
| `dateBad` | a date is written 2026-10-01, and has to be a real day. | 日期写作 2026-10-01，而且必须是真实存在的一天。 |
| `freshSeed` | no seed given; drew {seed}. | 未给出种子；抽到了 {seed}。 |
| `layoutRow` | {size}  {key}  {tiles} tiles, {layers} layers | {size}  {key}  {name}  {tiles} 张牌，{layers} 层 |
| `dealHead` | {name}, {tiles} tiles, {level}, seed {seed}, {rule} rule | {name}，{tiles} 张牌，{level}，种子 {seed}，{rule}规则 |
| `layerHead` | Layer {n} | 第 {n} 层 |
| `rule_group` | usual | 标准 |
| `rule_same` | identical | 同牌 |
| `dealTiles` | Tiles: {givens} | 牌：{givens} |
| `dealAnswer` | One way to clear it: {answer} | 一种清空的走法：{answer} |
| `dailyLine` | {date}: {name}, {level}, seed {seed}, challenge {challenge} | {date}：{name}，{level}，种子 {seed}，挑战 {challenge} |
| `dailyDeal` | jarajara deal --layout {size} --level {level} --seed {seed} | jarajara deal --layout {size} --level {level} --seed {seed} |
| `checkNeeds` | check needs the moves, as a word or from --stdin, and a deal: --seed (with --level) or --givens. | check 需要走法（作为参数或用 --stdin）和一局牌：--seed（加 --level）或 --givens。 |
| `checkCleared` | Cleared: {pairs} pairs and {shuffles} shuffles take every tile. | 已清空：{pairs} 对和 {shuffles} 次洗牌取走了所有的牌。 |
| `checkNot` | Not cleared: {reason}. | 未清空：{reason}。 |
| `checkNotDeal` | the tiles are not a deal of that layout | 这些牌不是该牌阵的一局 |
| `checkNotMoves` | the moves are not a list of moves | 走法的格式不对 |
| `checkNotAllowed` | a move the rules do not allow | 有一步不符合规则 |
| `checkLeft` | tiles are left on the layout | 牌阵上还有剩余的牌 |
| `played` | Awase at a table of {n}: {name}, {level}, seed {seed}. {pairs} pairs taken, {shuffles} shuffles. | {n} 人桌上的 Awase：{name}，{level}，种子 {seed}。取走 {pairs} 对，洗牌 {shuffles} 次。 |
| `seatLine` | {name}: {points} points, {pairs} pairs | {name}：{points} 分，{pairs} 对 |
| `seatName` | Computer {n} | 电脑 {n} |
| `winner` | Winner: {names}. | 获胜：{names}。 |
| `winners` | Tied: {names}. | 平局：{names}。 |
| `tileNone` | no tile is called that. | 没有叫这个名字的牌。 |
| `tileNeeds` | tile needs a name, a code or a hand: jarajara tile east, jarajara tile 3p, jarajara tile 123m456p. | tile 需要名称、代码或一手牌：jarajara tile east、jarajara tile 3p、jarajara tile 123m456p。 |
| `tileLine` | {code}  {en}  {ja}  {suit} {rank}, {copies} in the set, written {notation} | {code}  {en}  {ja}  {suit} {rank}，整副牌中 {copies} 张，记作 {notation} |
| `and` |  and  | 和 |

## The layouts' names

| Key | English | Simplified Chinese |
| --- | --- | --- |
| `tiny` | Tiny | 迷你 |
| `torii` | Torii | 鸟居 |
| `fuji` | Fuji | 富士山 |
| `castle` | Castle | 城堡 |
| `turtle` | Turtle | 乌龟 |
| `pagoda` | Pagoda | 宝塔 |
| `fortress` | Fortress | 要塞 |
| `pyramid` | Pyramid | 金字塔 |
| `bridge` | Bridge | 桥 |
| `butterfly` | Butterfly | 蝴蝶 |
| `dragon` | Dragon | 龙 |
| `wall` | Wall | 长城 |
| `palace` | Palace | 宫殿 |

## The tiles' names

| Code | English | Simplified Chinese |
| --- | --- | --- |
| `a` | 1 of characters | 一万 |
| `b` | 2 of characters | 二万 |
| `c` | 3 of characters | 三万 |
| `d` | 4 of characters | 四万 |
| `e` | 5 of characters | 五万 |
| `f` | 6 of characters | 六万 |
| `g` | 7 of characters | 七万 |
| `h` | 8 of characters | 八万 |
| `i` | 9 of characters | 九万 |
| `j` | 1 of circles | 一筒 |
| `k` | 2 of circles | 二筒 |
| `l` | 3 of circles | 三筒 |
| `m` | 4 of circles | 四筒 |
| `n` | 5 of circles | 五筒 |
| `o` | 6 of circles | 六筒 |
| `p` | 7 of circles | 七筒 |
| `q` | 8 of circles | 八筒 |
| `r` | 9 of circles | 九筒 |
| `s` | 1 of bamboo | 一条 |
| `t` | 2 of bamboo | 二条 |
| `u` | 3 of bamboo | 三条 |
| `v` | 4 of bamboo | 四条 |
| `w` | 5 of bamboo | 五条 |
| `x` | 6 of bamboo | 六条 |
| `y` | 7 of bamboo | 七条 |
| `z` | 8 of bamboo | 八条 |
| `A` | 9 of bamboo | 九条 |
| `B` | east wind | 东风 |
| `C` | south wind | 南风 |
| `D` | west wind | 西风 |
| `E` | north wind | 北风 |
| `F` | red dragon | 红中 |
| `G` | green dragon | 发财 |
| `H` | white dragon | 白板 |
| `I` | plum (flower) | 梅 |
| `J` | orchid (flower) | 兰 |
| `K` | chrysanthemum (flower) | 菊 |
| `L` | bamboo (flower) | 竹 |
| `M` | spring (season) | 春 |
| `N` | summer (season) | 夏 |
| `O` | autumn (season) | 秋 |
| `P` | winter (season) | 冬 |

## The face catalogue's tags

| Tag | English | Simplified Chinese | English search words | Simplified Chinese search words |
| --- | --- | --- | --- | --- |
| `suited-tile` | Suited tile | 序数牌 | suited tiles / number tiles / numbered tiles / numbers | 数字牌 |
| `dots` | Dots | 筒子 | dot / circle / circles / coins / pin | 饼子 / 筒牌 |
| `bamboo` | Bamboo | 条子 | bamboos / sticks / sou | 索子 / 条牌 |
| `characters` | Characters | 万子 | character / craks / man / wan | 万牌 / 万 |
| `honour` | Honour | 字牌 | honours / honor / honors | 字类牌 |
| `wind` | Wind | 风牌 | winds / wind honours / wind honors / direction tiles | 四风 / 风字牌 |
| `dragon` | Dragon | 箭牌 | dragons / dragon honours / dragon honors | 三元牌 / 三箭 |
| `bonus` | Bonus tile | 花牌和季节牌 | bonus tiles / flowers and seasons | 奖励牌 / 花季牌 |
| `flower` | Flower | 花牌 | flowers / blossoms | 四花 |
| `season` | Season | 季节牌 | seasons / four seasons | 四季 / 季牌 |
| `red-five` | Red five | 红五 | red fives / red 5 / red 5s | 红色五 |
