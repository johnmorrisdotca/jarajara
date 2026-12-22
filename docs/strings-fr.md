# Jarajara's words, in English and French

Made from the source by `pnpm docs:make`. A test holds this list to the source.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown. The tiles' own
names are `faceWords` and `faceWordsJa` in `src/names.ts`, and the demo page's words are `WORDS` in `demo/words.js`.

## The tags

| Name | English | French |
| --- | --- | --- |
| `tileFaceDown` | tile, face down | tuile face cachée |
| `tileMarked` | {tile}, marked | Tuile marquée : {tile} |
| `tileLifted` | {tile}, raised | Tuile levée : {tile} |
| `tileBlank` | tile, blank | tuile vierge |
| `rackLabel` | {n} tiles: {tiles} | Tuiles ({n}) : {tiles} |
| `rackEmpty` | no tiles | aucune tuile |
| `rackFaceDown` | {n} tiles, face down | Tuiles face cachée ({n}) |
| `groupLabel` | {group}: {tiles} | {group} : {tiles} |
| `setLabel` | The set: {n} tiles in {faces} faces | Le jeu : {n} tuiles, {faces} faces différentes |
| `setHolds` | {have} of {total} tiles | {have} sur {total} tuiles |
| `copies` | ×{n} | ×{n} |
| `viewerLabel` | Tile viewer | Visionneuse de tuiles |
| `viewerNone` | No tile is called that. | Aucune tuile ne porte ce nom. |
| `viewerType` | Type a code, a name or a hand | Saisissez un code, un nom ou une main |
| `viewerCode` | Code | Code |
| `viewerSuit` | Suit | Famille |
| `viewerRank` | Rank | Rang |
| `viewerCopies` | Copies in the set | Exemplaires dans le jeu |
| `viewerPoints` | Points at the table | Points à la table |
| `viewerNotation` | Hand notation | Notation de la main |
| `viewerJapanese` | In Japanese | En japonais |
| `layoutLabel` | Mahjong layout, {n} tiles left | Disposition de mah-jong, tuiles restantes : {n} |
| `layoutLined` | {n} tiles lined up, sorted by {keys} | Tuiles alignées : {n}. Tri par {keys} |
| `left` | {tiles} tiles left · {pairs} {pairsWord} you can take | Tuiles restantes : {tiles} · {pairs} {pairsWord} à retirer |
| `pair` | pair | paire |
| `pairs` | pairs | paires |
| `stuck` | No pair can be taken. Shuffle the tiles that are left, or undo. | Aucune paire ne peut être retirée. Mélangez les tuiles restantes ou annulez un coup. |
| `lost` | No shuffle can free what is left. | Aucun mélange ne peut libérer les tuiles restantes. |
| `blocked` | That tile is not free: something lies on it, or both its sides are closed. | Cette tuile n'est pas libre : une tuile la recouvre, ou ses deux côtés sont bloqués. |
| `noMatch` | Those two do not match. | Ces deux tuiles ne forment pas une paire. |
| `cleared` | Cleared, in {seconds} seconds. | Plateau vidé en {seconds} s. |
| `timeUp` | Time is up. | Le temps est écoulé. |
| `newDeal` | New deal | Nouvelle donne |
| `undo` | Undo | Annuler |
| `hint` | Hint | Indice |
| `shuffle` | Shuffle | Mélanger |
| `hintsLeft` | {n} hints left | Indices restants : {n} |
| `shufflesLeft` | {n} shuffles left | Mélanges restants : {n} |
| `noHints` | No hints are left. | Il ne reste aucun indice. |
| `noFreeMatch` | No free tile matches that one. Here is another pair. | Aucune tuile libre ne correspond à celle-ci. Voici une autre paire. |
| `flip` | Flip | Retourner |
| `noShuffles` | No shuffles are left. | Il ne reste aucun mélange. |
| `sortedBy` | Sorted by {keys} | Tri par {keys} |
| `won` | Won, with {score} points. | Victoire. Score : {score}. |
| `gold` | Take a pair of the gold tile. | Retirez une paire de tuiles dorées. |
| `spark` | The spark is on {tile}. | L'étincelle est sur la tuile {tile}. |
| `sand` | Every pair adds time. | Chaque paire ajoute du temps. |
| `blackout` | Only free tiles show their faces. | Seules les tuiles libres montrent leur face. |
| `purge` | Take every {suit} tile ({done} of {goal}). | Retirez toutes les tuiles du groupe {suit} : {done} sur {goal}. |
| `tableTurn` | {name}, take a pair. | {name} : retirez une paire. |
| `tableThinking` | {name} is thinking. | {name} réfléchit. |
| `tableOver` | Done. Most points: {names}. | Partie terminée. Meilleur score : {names}. |
| `tableLabel` | Awase at a table of {n} | Awase à {n} joueurs |
| `rush` | {done} of {goal} pairs | Paires : {done} sur {goal} |
| `fortune` | {score} of {goal} points | Points : {score} sur {goal} |

## The command line

The usage text (`--help`) is a block of prose of its own, in `usage`, and is left out here.

| Name | English | French |
| --- | --- | --- |
| `tryHelp` | Try jarajara --help. | Essayez jarajara --help. |
| `unknownOption` | no option called {part}. | aucune option ne s'appelle {part}. |
| `needsValue` | {part} needs a value after it. | {part} doit être suivi d'une valeur. |
| `noCommand` | no command called {part}. | aucune commande ne s'appelle {part}. |
| `langBad` | --lang is en, ja, zh or fr. | --lang doit être en, ja, zh ou fr. |
| `seedBad` | a seed is a whole number from 1 to 2147483647. | la graine doit être un entier de 1 à 2147483647. |
| `seedRuleClash` | seed {seed} is a deal under the {seedRule} rule, not the {rule} rule. | la graine {seed} produit une donne de règle {seedRule}, et non de règle {rule}. |
| `layoutBad` | no layout is called {part}. jarajara layouts lists them. | aucune disposition ne s'appelle {part}. jarajara layouts les affiche. |
| `levelBad` | a level is easy, medium or hard. | la difficulté doit être easy, medium ou hard. |
| `ruleBad` | a rule is group or same. | la règle doit être group ou same. |
| `playersBad` | a table is {least} to {most} players. | une table compte de {least} à {most} joueurs. |
| `dateBad` | a date is written 2026-10-01, and has to be a real day. | la date s'écrit 2026-10-01 et doit être valide. |
| `freshSeed` | no seed given; drew {seed}. | aucune graine indiquée; graine tirée : {seed}. |
| `layoutRow` | {size}  {key}  {tiles} tiles, {layers} layers | {size}  {key}  {name}  {tiles} tuiles, {layers} niveaux |
| `dealHead` | {name}, {tiles} tiles, {level}, seed {seed}, {rule} rule | {name}, {tiles} tuiles, {level}, graine {seed}, règle {rule} |
| `layerHead` | Layer {n} | Niveau {n} |
| `rule_group` | usual | habituelle |
| `rule_same` | identical | identique |
| `dealTiles` | Tiles: {givens} | Tuiles : {givens} |
| `dealAnswer` | One way to clear it: {answer} | Une façon de vider le plateau : {answer} |
| `dailyLine` | {date}: {name}, {level}, seed {seed}, challenge {challenge} | {date} : {name}, {level}, graine {seed}, défi {challenge} |
| `dailyDeal` | jarajara deal --layout {size} --level {level} --seed {seed} | jarajara deal --layout {size} --level {level} --seed {seed} |
| `checkNeeds` | check needs the moves, as a word or from --stdin, and a deal: --seed (with --level) or --givens. | check demande les coups, sous forme de mot ou par --stdin, et une donne : --seed (avec --level) ou --givens. |
| `checkCleared` | Cleared: {pairs} pairs and {shuffles} shuffles take every tile. | Plateau vidé : paires retirées : {pairs}, mélanges : {shuffles}. |
| `checkNot` | Not cleared: {reason}. | Plateau non vidé : {reason}. |
| `checkNotDeal` | the tiles are not a deal of that layout | ces tuiles ne forment pas une donne de cette disposition |
| `checkNotMoves` | the moves are not a list of moves | les coups donnés ne forment pas une liste valide |
| `checkNotAllowed` | a move the rules do not allow | un coup que les règles n'autorisent pas |
| `checkLeft` | tiles are left on the layout | il reste des tuiles sur le plateau |
| `played` | Awase at a table of {n}: {name}, {level}, seed {seed}. {pairs} pairs taken, {shuffles} shuffles. | Awase à {n} joueurs : {name}, {level}, graine {seed}. Paires retirées : {pairs}. Mélanges : {shuffles}. |
| `seatLine` | {name}: {points} points, {pairs} pairs | {name} : points : {points}, paires : {pairs} |
| `seatName` | Computer {n} | Ordinateur {n} |
| `winner` | Winner: {names}. | Victoire : {names}. |
| `winners` | Tied: {names}. | Égalité : {names}. |
| `tileNone` | no tile is called that. | aucune tuile ne porte ce nom. |
| `tileNeeds` | tile needs a name, a code or a hand: jarajara tile east, jarajara tile 3p, jarajara tile 123m456p. | tile demande un nom, un code ou une main : jarajara tile east, jarajara tile 3p, jarajara tile 123m456p. |
| `tileLine` | {code}  {en}  {ja}  {suit} {rank}, {copies} in the set, written {notation} | {code}  {en}  {ja}  {suit} {rank}, {copies} dans le jeu, notation {notation} |
| `and` |  and  |  et  |

## The layouts' names

| Key | English | French |
| --- | --- | --- |
| `tiny` | Tiny | Mini |
| `torii` | Torii | Torii |
| `fuji` | Fuji | Fuji |
| `castle` | Castle | Château |
| `turtle` | Turtle | Tortue |
| `pagoda` | Pagoda | Pagode |
| `fortress` | Fortress | Forteresse |
| `pyramid` | Pyramid | Pyramide |
| `bridge` | Bridge | Pont |
| `butterfly` | Butterfly | Papillon |
| `dragon` | Dragon | Dragon |
| `wall` | Wall | Muraille |
| `palace` | Palace | Palais |

## The tiles' names

| Code | English | French |
| --- | --- | --- |
| `a` | 1 of characters | 1 de caractères |
| `b` | 2 of characters | 2 de caractères |
| `c` | 3 of characters | 3 de caractères |
| `d` | 4 of characters | 4 de caractères |
| `e` | 5 of characters | 5 de caractères |
| `f` | 6 of characters | 6 de caractères |
| `g` | 7 of characters | 7 de caractères |
| `h` | 8 of characters | 8 de caractères |
| `i` | 9 of characters | 9 de caractères |
| `j` | 1 of circles | 1 de cercles |
| `k` | 2 of circles | 2 de cercles |
| `l` | 3 of circles | 3 de cercles |
| `m` | 4 of circles | 4 de cercles |
| `n` | 5 of circles | 5 de cercles |
| `o` | 6 of circles | 6 de cercles |
| `p` | 7 of circles | 7 de cercles |
| `q` | 8 of circles | 8 de cercles |
| `r` | 9 of circles | 9 de cercles |
| `s` | 1 of bamboo | 1 de bambous |
| `t` | 2 of bamboo | 2 de bambous |
| `u` | 3 of bamboo | 3 de bambous |
| `v` | 4 of bamboo | 4 de bambous |
| `w` | 5 of bamboo | 5 de bambous |
| `x` | 6 of bamboo | 6 de bambous |
| `y` | 7 of bamboo | 7 de bambous |
| `z` | 8 of bamboo | 8 de bambous |
| `A` | 9 of bamboo | 9 de bambous |
| `B` | east wind | vent d'Est |
| `C` | south wind | vent du Sud |
| `D` | west wind | vent d'Ouest |
| `E` | north wind | vent du Nord |
| `F` | red dragon | dragon rouge |
| `G` | green dragon | dragon vert |
| `H` | white dragon | dragon blanc |
| `I` | plum (flower) | prunier (fleur) |
| `J` | orchid (flower) | orchidée (fleur) |
| `K` | chrysanthemum (flower) | chrysanthème (fleur) |
| `L` | bamboo (flower) | bambou (fleur) |
| `M` | spring (season) | printemps (saison) |
| `N` | summer (season) | été (saison) |
| `O` | autumn (season) | automne (saison) |
| `P` | winter (season) | hiver (saison) |

## The face catalogue's tags

| Tag | English | French | English search words | French search words |
| --- | --- | --- | --- | --- |
| `suited-tile` | Suited tile | Tuile numérotée | suited tiles / number tiles / numbered tiles / numbers | tuiles numérotées / tuiles de couleur |
| `dots` | Dots | Cercles | dot / circle / circles / coins / pin | cercle / ronds |
| `bamboo` | Bamboo | Bambous | bamboos / sticks / sou | bambou / tiges de bambou |
| `characters` | Characters | Caractères | character / craks / man / wan | caractère / caracteres |
| `honour` | Honour | Honneur | honours / honor / honors | honneurs / tuiles d’honneur |
| `wind` | Wind | Vent | winds / wind honours / wind honors / direction tiles | vents / quatre vents |
| `dragon` | Dragon | Dragon | dragons / dragon honours / dragon honors | dragons / trois dragons |
| `bonus` | Bonus tile | Tuile bonus | bonus tiles / flowers and seasons | tuiles bonus / fleurs et saisons |
| `flower` | Flower | Fleur | flowers / blossoms | fleurs / tuiles fleurs |
| `season` | Season | Saison | seasons / four seasons | saisons / quatre saisons |
| `red-five` | Red five | Cinq rouge | red fives / red 5 / red 5s | cinq rouges / 5 rouge / 5 rouges |
