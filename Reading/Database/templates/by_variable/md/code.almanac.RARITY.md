# `code.almanac.RARITY`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.almanac.RARITY` |
| Name | How often a lead comes round (every 12 days, once a year, once in 12 years) |
| Type | text.vocab |
| Axis and count | LEAD_KIND × 12 (11 to write) |
| Axis | `LEAD_KIND`: What leads a period (computed) |
| To write | 11 of 12 members. Left out: quiet. A quiet period has no phrase. |
| Forms | 3 (`PERIOD`) |
| Alternates | 1 |
| Units | 27. Units as counted: 27. RARITY holds 25 phrases (11 for a day, 7 for a month, 7 for a year, 7 of them distinct) and RARITY_EXACT holds 2 more for an exact return of the pillar. A quiet period has none. |
| Written | 27 |
| Missing | 0 |
| Status | live |
| Lives today | engine: `src/engine/almanac/index.js`, `RARITY and RARITY_EXACT` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: LEAD_KIND: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: LEAD_KIND: Computed from a period against the chart.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Units as counted: 27. RARITY holds 25 phrases (11 for a day, 7 for a month, 7 for a year, 7 of them distinct) and RARITY_EXACT holds 2 more for an exact return of the pillar. A quiet period has none. To write: 11 of 12. Left out: quiet. A quiet period has no phrase. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.land`: How often this lead comes round - code.almanac.RARITY - LEAD_KIND × 12 (11 to write) (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month.sits.work.land`: How often this lead comes round - code.almanac.RARITY - LEAD_KIND × 12 (11 to write) (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of LEAD_KIND × 12

Members: `clash`, `punish`, `harm`, `bind`, `frame`, `repeat`, `star`, `void`, `return`, `turned`, `mark`, `quiet`.

Written: 27 of 27 units. The content is not station text, so it is not listed here. See "Lives today" above.
