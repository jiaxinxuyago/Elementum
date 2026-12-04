# `code.AlmanacViews.CODEX_NOTE`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacViews.CODEX_NOTE` |
| Name | Topic line of the Codex door behind a reading |
| Type | text.vocab |
| Axis and count | CODEX_ENTRY × 8 (4 to write) |
| Axis | `CODEX_ENTRY`: The entries of the Codex (primitive) |
| To write | 4 of 8 members. Left out: four entries no Almanac page names. Four are named here. |
| Forms | 1 |
| Alternates | 1 |
| Units | 4. Units 4, not 8: four of the eight Codex entries are named here. Three can show on a day, two on a month. |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/dashboard/almanac/AlmanacViews.jsx`, CODEX_NOTE |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CODEX_ENTRY: No folder in the station and no name in REA_01. To home: 3 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: CODEX_ENTRY: A fixed list of entries that can grow, not a class of archetypes.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Units 4, not 8: four of the eight Codex entries are named here. Three can show on a day, two on a month. The condition page and the pair page print a fixed topic in a literal. To write: 4 of 8. Left out: four entries no Almanac page names. Four are named here. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.behind`: Codex door: the topic it names - code.AlmanacViews.CODEX_NOTE - CODEX_ENTRY × 8 (4 to write) (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month.sits.behind`: Codex door: the topic it names - code.AlmanacViews.CODEX_NOTE - CODEX_ENTRY × 8 (4 to write) (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of CODEX_ENTRY × 8

Members: `What is BaZi?`, `Day Master`, `The Five Elements`, `The Council`, `Life Chapters`, `Clashes & Combinations`, `Void & Empty Branch`, `Yin / Yang Polarity`.

Written: 4 of 4 units. The content is not station text, so it is not listed here. See "Lives today" above.
