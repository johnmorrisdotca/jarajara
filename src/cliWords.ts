import type { TileLanguage } from "./names.ts";

/**
 * THE WORDS THE COMMAND LINE SAYS, in English, Japanese and Simplified Chinese, and what each layout is called in Japanese and Chinese
 * (the English name is the layout's key, capitalised). `{name}` marks where a value goes (`fillIn` in `ui/strings.ts`).
 * The Japanese has not yet been reviewed by a native reader.
 */
export const LAYOUT_NAMES_JA: Readonly<Record<string, string>> = {
  tiny: "小",
  torii: "鳥居",
  fuji: "富士",
  castle: "城",
  turtle: "亀",
  pagoda: "塔",
  fortress: "砦",
  pyramid: "角錐",
  bridge: "橋",
  butterfly: "蝶",
  dragon: "龍",
  wall: "長城",
  palace: "宮殿",
};

/** What each layout is called in Simplified Chinese. */
export const LAYOUT_NAMES_ZH: Readonly<Record<string, string>> = {
  tiny: "迷你",
  torii: "鸟居",
  fuji: "富士山",
  castle: "城堡",
  turtle: "乌龟",
  pagoda: "宝塔",
  fortress: "要塞",
  pyramid: "金字塔",
  bridge: "桥",
  butterfly: "蝴蝶",
  dragon: "龙",
  wall: "长城",
  palace: "宫殿",
};

/** The command line's words. */
export const CLI_STRINGS: Readonly<Record<TileLanguage, Record<string, string>>> = {
  en: {
    usage: `jarajara: mahjong tiles and Awase, the matching solitaire, on the command line

Usage: jarajara <command> [options]

Commands:
  layouts            the layouts: width, name, tiles and layers
  deal               make a deal of Awase and print it, layer by layer
  daily              the day's game: layout, level, seed and challenge
  check <moves>      play a solve on a deal, and say whether it clears it
  play               computers play Awase at a table to the end
  tile <name>        look a tile up by name, code or hand notation

Options:
  -l, --layout <width|name>   a layout by its width (15) or its name (turtle); the Turtle if left out
      --level <level>         easy, medium or hard; medium if left out
  -s, --seed <number>         a whole number from 1 to 2147483647; drawn, and said, if left out
      --rule <rule>           group or same: how flowers and seasons match, for a seed drawn here
  -p, --players <number>      at the table, 2 to 4; 2 if left out
      --date <date>           the day, as 2026-10-01; today if left out
      --givens <tiles>        check: a deal written as text, instead of a seed
      --stdin                 check: read the moves from standard input
  -j, --json                  print JSON
      --lang <en|ja|zh>       English, Japanese or Chinese; the environment's language if left out
  -h, --help                  this text
  -v, --version               the version
`,
    tryHelp: "Try jarajara --help.",
    unknownOption: "no option called {part}.",
    needsValue: "{part} needs a value after it.",
    noCommand: "no command called {part}.",
    langBad: "--lang is en, ja or zh.",
    seedBad: "a seed is a whole number from 1 to 2147483647.",
    seedRuleClash: "seed {seed} is a deal under the {seedRule} rule, not the {rule} rule.",
    layoutBad: "no layout is called {part}. jarajara layouts lists them.",
    levelBad: "a level is easy, medium or hard.",
    ruleBad: "a rule is group or same.",
    playersBad: "a table is {least} to {most} players.",
    dateBad: "a date is written 2026-10-01, and has to be a real day.",
    freshSeed: "no seed given; drew {seed}.",
    layoutRow: "{size}  {key}  {tiles} tiles, {layers} layers",
    dealHead: "{name}, {tiles} tiles, {level}, seed {seed}, {rule} rule",
    layerHead: "Layer {n}",
    rule_group: "usual",
    rule_same: "identical",
    dealTiles: "Tiles: {givens}",
    dealAnswer: "One way to clear it: {answer}",
    dailyLine: "{date}: {name}, {level}, seed {seed}, challenge {challenge}",
    dailyDeal: "jarajara deal --layout {size} --level {level} --seed {seed}",
    checkNeeds: "check needs the moves, as a word or from --stdin, and a deal: --seed (with --level) or --givens.",
    checkCleared: "Cleared: {pairs} pairs and {shuffles} shuffles take every tile.",
    checkNot: "Not cleared: {reason}.",
    checkNotDeal: "the tiles are not a deal of that layout",
    checkNotMoves: "the moves are not a list of moves",
    checkNotAllowed: "a move the rules do not allow",
    checkLeft: "tiles are left on the layout",
    played: "Awase at a table of {n}: {name}, {level}, seed {seed}. {pairs} pairs taken, {shuffles} shuffles.",
    seatLine: "{name}: {points} points, {pairs} pairs",
    seatName: "Computer {n}",
    winner: "Winner: {names}.",
    winners: "Tied: {names}.",
    tileNone: "no tile is called that.",
    tileNeeds: "tile needs a name, a code or a hand: jarajara tile east, jarajara tile 3p, jarajara tile 123m456p.",
    tileLine: "{code}  {en}  {ja}  {suit} {rank}, {copies} in the set, written {notation}",
    and: " and ",
  },
  ja: {
    usage: `jarajara：麻雀牌と合わせ（マッチングソリティア）のコマンドライン

使い方：jarajara <コマンド> [オプション]

コマンド：
  layouts            配置の一覧：幅、名前、牌の数、段の数
  deal               合わせの配牌を段ごとに表示
  daily              今日のゲーム：配置、難しさ、シード、チャレンジ
  check <手順>       手順を配牌に当てはめ、すべて取れるか確かめる
  play               コンピュータ同士が卓で最後まで合わせる
  tile <名前>        名前、コード、手牌表記で牌を調べる

オプション：
  -l, --layout <幅|名前>      配置を幅（15）か名前（turtle）で指定。省略は亀
      --level <難しさ>        easy、medium、hard。省略はmedium
  -s, --seed <数>             1から2147483647までの整数。省略すると引いて表示
      --rule <規則>           group か same：花牌と季節牌の合い方（ここで引くシード用）
  -p, --players <数>          卓の人数、2〜4。省略は2
      --date <日付>           2026-10-01の形。省略は今日
      --givens <牌>           check：シードの代わりに文字で書いた配牌
      --stdin                 check：手順を標準入力から読む
  -j, --json                  JSONで表示
      --lang <en|ja|zh>       英語、日本語、中国語。省略は環境の言語
  -h, --help                  このテキスト
  -v, --version               バージョン
`,
    tryHelp: "jarajara --help を見てください。",
    unknownOption: "{part}というオプションはありません。",
    needsValue: "{part}の後に値が必要です。",
    noCommand: "{part}というコマンドはありません。",
    langBad: "--lang は en、ja、zh のどれかです。",
    seedBad: "シードは1から2147483647までの整数です。",
    seedRuleClash: "シード{seed}は{seedRule}の規則の配牌で、{rule}の規則ではありません。",
    layoutBad: "{part}という配置はありません。jarajara layouts で一覧が出ます。",
    levelBad: "難しさは easy、medium、hard のどれかです。",
    ruleBad: "規則は group か same です。",
    playersBad: "卓は{least}人から{most}人までです。",
    dateBad: "日付は2026-10-01の形で、実在する日にしてください。",
    freshSeed: "シードの指定がないので{seed}を引きました。",
    layoutRow: "{size}  {key}  {name}  {tiles}枚、{layers}段",
    dealHead: "{name}、{tiles}枚、{level}、シード{seed}、{rule}の規則",
    layerHead: "{n}段目",
    rule_group: "ふつう",
    rule_same: "同じ牌のみ",
    dealTiles: "牌：{givens}",
    dealAnswer: "取り切る一つの方法：{answer}",
    dailyLine: "{date}：{name}、{level}、シード{seed}、チャレンジ{challenge}",
    dailyDeal: "jarajara deal --layout {size} --level {level} --seed {seed}",
    checkNeeds: "check には手順（語として、または --stdin）と配牌（--seed と --level、または --givens）が必要です。",
    checkCleared: "完成：{pairs}組と{shuffles}回の混ぜで全部取れます。",
    checkNot: "取り切れません：{reason}。",
    checkNotDeal: "その牌はこの配置の配牌ではありません",
    checkNotMoves: "手順として読めません",
    checkNotAllowed: "規則で許されない手があります",
    checkLeft: "牌が残っています",
    played: "{n}人の合わせ：{name}、{level}、シード{seed}。{pairs}組を取り、{shuffles}回混ぜました。",
    seatLine: "{name}：{points}点、{pairs}組",
    seatName: "コンピュータ{n}",
    winner: "勝ち：{names}。",
    winners: "同点：{names}。",
    tileNone: "その名前の牌はありません。",
    tileNeeds: "tile には名前、コード、手牌が必要です：jarajara tile east、jarajara tile 3p、jarajara tile 123m456p。",
    tileLine: "{code}  {en}  {ja}  {suit} {rank}、セットに{copies}枚、表記 {notation}",
    and: "と",
  },
  zh: {
    usage: `jarajara：命令行里的麻将牌和 Awase（配对接龙）

用法：jarajara <命令> [选项]

命令：
  layouts            牌阵列表：宽度、名称、牌数和层数
  deal               发一局 Awase 并逐层显示
  daily              今天的一局：牌阵、难度、种子和挑战
  check <moves>      在一局牌上走一遍解法，并说明能否清空
  play               电脑在牌桌上把 Awase 下完
  tile <name>        按名称、代码或手牌记法查找一张牌

选项：
  -l, --layout <width|name>   按宽度（15）或名称（turtle）选牌阵；不写则为 Turtle
      --level <level>         easy、medium 或 hard；不写则为 medium
  -s, --seed <number>         1 到 2147483647 的整数；不写则随机抽取并显示
      --rule <rule>           group 或 same：花牌和季节牌怎么配对（仅限这里抽取的种子）
  -p, --players <number>      牌桌人数，2 到 4；不写则为 2
      --date <date>           日期，如 2026-10-01；不写则为今天
      --givens <tiles>        check：用文字写出的一局牌，代替种子
      --stdin                 check：从标准输入读取走法
  -j, --json                  输出 JSON
      --lang <en|ja|zh>       英语、日语或中文；不写则用环境的语言
  -h, --help                  显示此帮助
  -v, --version               显示版本
`,
    tryHelp: "请试试 jarajara --help。",
    unknownOption: "没有叫 {part} 的选项。",
    needsValue: "{part} 后面需要一个值。",
    noCommand: "没有叫 {part} 的命令。",
    langBad: "--lang 只能是 en、ja 或 zh。",
    seedBad: "种子是 1 到 2147483647 的整数。",
    seedRuleClash: "种子 {seed} 是 {seedRule} 规则下的一局，不是 {rule} 规则。",
    layoutBad: "没有叫 {part} 的牌阵。jarajara layouts 会列出所有牌阵。",
    levelBad: "难度只能是 easy、medium 或 hard。",
    ruleBad: "规则只能是 group 或 same。",
    playersBad: "牌桌人数为 {least} 到 {most} 人。",
    dateBad: "日期写作 2026-10-01，而且必须是真实存在的一天。",
    freshSeed: "未给出种子；抽到了 {seed}。",
    layoutRow: "{size}  {key}  {name}  {tiles} 张牌，{layers} 层",
    dealHead: "{name}，{tiles} 张牌，{level}，种子 {seed}，{rule}规则",
    layerHead: "第 {n} 层",
    rule_group: "标准",
    rule_same: "同牌",
    dealTiles: "牌：{givens}",
    dealAnswer: "一种清空的走法：{answer}",
    dailyLine: "{date}：{name}，{level}，种子 {seed}，挑战 {challenge}",
    dailyDeal: "jarajara deal --layout {size} --level {level} --seed {seed}",
    checkNeeds: "check 需要走法（作为参数或用 --stdin）和一局牌：--seed（加 --level）或 --givens。",
    checkCleared: "已清空：{pairs} 对和 {shuffles} 次洗牌取走了所有的牌。",
    checkNot: "未清空：{reason}。",
    checkNotDeal: "这些牌不是该牌阵的一局",
    checkNotMoves: "走法的格式不对",
    checkNotAllowed: "有一步不符合规则",
    checkLeft: "牌阵上还有剩余的牌",
    played: "{n} 人桌上的 Awase：{name}，{level}，种子 {seed}。取走 {pairs} 对，洗牌 {shuffles} 次。",
    seatLine: "{name}：{points} 分，{pairs} 对",
    seatName: "电脑 {n}",
    winner: "获胜：{names}。",
    winners: "平局：{names}。",
    tileNone: "没有叫这个名字的牌。",
    tileNeeds: "tile 需要名称、代码或一手牌：jarajara tile east、jarajara tile 3p、jarajara tile 123m456p。",
    tileLine: "{code}  {en}  {ja}  {suit} {rank}，整副牌中 {copies} 张，记作 {notation}",
    and: "和",
  },
};
