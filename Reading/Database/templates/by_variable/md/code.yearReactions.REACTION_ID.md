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
| Lives today | code: `src/engine/almanac/yearReactions.js`, REACTION_ID keys, TABLE names |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: YEAR_REACTION: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: YEAR_REACTION: Computed from the year's stem against the chart.<br>`NOT_IN_STATION`: The words live in code and have no station file (ruling 12). |
| Notes | Units 13, not 14: the year that feeds an energy already too strong (feeds_heavy) has no classical name and prints no mark. Seven of the names are also names of the nine pairings (TG_PATTERN.name_zh), which is why the census matched that key. The code reads the engine table, not the station. To write: 13 of 14. Left out: feeds_heavy, the year that feeds an energy already too strong. It has no classical name. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.energy.reactions`: Reaction heading: classical name - code.yearReactions.REACTION_ID - YEAR_REACTION × 14 (13 to write) (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of YEAR_REACTION × 14

Members: `yangren_qisha`, `shishen_qisha`, `sha_yin`, `guansha`, `cai_guansha`, `shangguan_guan`, `guan_yin`, `xiao_shi`, `shishang_cai`, `shangguan_yin`, `bijie_cai`, `cai_yin`, `bijie_bang`, `feeds_heavy`.

Written: 13 of 13 units. The content is not station text, so it is not listed here. See "Lives today" above.
