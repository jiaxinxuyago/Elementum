# `code.yearReactions.REACTION_ID`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.yearReactions.REACTION_ID` |
| Name | Classical name of a year reaction, printed small beside its heading (食神制杀) |
| Type | text.vocab |
| Axis and count | YEAR_REACTION × 14 (13 to write) |
| Axis | `YEAR_REACTION`: The reactions of a year (computed) |
| To write | 13 of 14 members. Left out: feeds_heavy, the year that feeds an energy already too strong. It has no classical name. |
| Forms | 1 |
| Alternates | 1 |
| Units | 13. Units 13, not 14: the year that feeds an energy already too strong (feeds_heavy) has no classical name and prints no mark. Seven of the names are also names of the nine pairings (TG_PATTERN.name_zh), which is why the census matched that key. |
| Written | 13 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/YEAR_REACTION/year_reactions.json`, key `name_zh`. Also in: engine/almanac/yearReactions.js:37 REACTION_ID (its keys are the thirteen names, each with its id. The app reads this code copy until its B26 batch switches the screen.). engine/almanac/yearReactions.js:39 TABLE (the name of each row, lines 40 to 48: the name the engine gives a reaction, which the year page prints). engine/almanac/yearReactions.js:40 (TABLE: 食神制杀, 杀印相生). engine/almanac/yearReactions.js:41 (TABLE: 官杀混杂). engine/almanac/yearReactions.js:42 (TABLE: 财生官杀). engine/almanac/yearReactions.js:43 (TABLE: 伤官见官, 官印相生). engine/almanac/yearReactions.js:44 (TABLE: 枭神夺食, 食伤生财). engine/almanac/yearReactions.js:45 (TABLE: 食神制杀, 伤官见官, 伤官配印). engine/almanac/yearReactions.js:46 (TABLE: 比劫夺财, 财坏印, 食伤生财). engine/almanac/yearReactions.js:47 (TABLE: 枭神夺食, 官印相生, 杀印相生, 财坏印). engine/almanac/yearReactions.js:48 (TABLE: 比劫夺财). engine/almanac/yearReactions.js:64 (羊刃驾杀, typed in a push). engine/almanac/yearReactions.js:70 (比劫帮身, typed in a push) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: YEAR_REACTION: Computed from the year's stem against the chart. |
| Notes | Units 13, not 14: the year that feeds an energy already too strong (feeds_heavy) has no classical name and prints no mark. Seven of the names are also names of the nine pairings (TG_PATTERN.name_zh), which is why the census matched that key. The code reads the engine table, not the station. To write: 13 of 14. Left out: feeds_heavy, the year that feeds an energy already too strong. It has no classical name. B26 S8 (8 December 2026): the words moved into the station file beside the card of YEAR_REACTION (owner Q34), read from the code by script, never retyped. The member is the id of the reaction, and the names stay keys of the engine (owner Q35). The same characters in content/tgPatterns.js (TG_PATTERN.name_zh) and in the structure rules (chartDepth.js, depthResolve.js BREAKER) are other words. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/almanac/yearReactions.js, REACTION_ID keys, TABLE names. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.energy.reactions`: Reaction heading: classical name - code.yearReactions.REACTION_ID - YEAR_REACTION × 14 (13 to write) (text.vocab, from seeker, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of YEAR_REACTION × 14

Members: `yangren_qisha`, `shishen_qisha`, `sha_yin`, `guansha`, `cai_guansha`, `shangguan_guan`, `guan_yin`, `xiao_shi`, `shishang_cai`, `shangguan_yin`, `bijie_cai`, `cai_yin`, `bijie_bang`, `feeds_heavy`.

Written: 13 of 13 units. The content is not station text, so it is not listed here. See "Lives today" above.
