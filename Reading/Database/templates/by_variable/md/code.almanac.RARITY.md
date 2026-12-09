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
| Units | 23. Units 23 in reach: 21 phrases of RARITY (11 for a day, 5 for a month, 5 for a year) and the 2 of RARITY_EXACT for an exact return of the pillar. A quiet period has none. Four more phrases are written and out of reach: repeat and void of a month and of a year. A repeat scores 20 (engine/almanac/index.js:43) times at most 1.3 (engine/almanac/index.js:183), under the 30 a lead needs (engine/almanac/index.js:221), and the echo that lifts it on a day is for a day only. Void is a signature of a day only (engine/almanac/index.js:207). So a month or a year never leads with either, and its phrase is never printed. |
| Written | 23 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/LEAD_KIND/lead_kinds.json`, key `rarity`. Also in: engine/almanac/index.js:47 RARITY (a phrase for each lead of a day, a month and a year, lines 48 to 50. The app reads this code copy until its B26 batch switches the screen.). engine/almanac/index.js:54 RARITY_EXACT (the two phrases of the exact return of a pillar, a month and a year) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: LEAD_KIND: Computed from a period against the chart. |
| Notes | Units as counted: 27. RARITY holds 25 phrases (11 for a day, 7 for a month, 7 for a year, 7 of them distinct) and RARITY_EXACT holds 2 more for an exact return of the pillar. A quiet period has none. To write: 11 of 12. Left out: quiet. A quiet period has no phrase. B26 S8 (8 December 2026): the words moved into the station file beside the card of LEAD_KIND (owner Q34), read from the code by script, never retyped. Forms: day, month and year (PERIOD). The two phrases of RARITY_EXACT sit under punish as exact.month and exact.year: the exact return of a pillar is led as a punish, and the engine keeps the choice. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: engine: engine/almanac/index.js, RARITY and RARITY_EXACT. Round 4 check (9 December 2026): one rule for a written word no reader reaches, as for the rank word need of code.depthResolve.need_label. rarity.repeat.month, rarity.repeat.year, rarity.void.month, rarity.void.year are marked out of reach (written_unreachable_cells). The words stay in the station and in the content file, which lists them under out_of_reach. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.land`: How often this lead comes round - code.almanac.RARITY - LEAD_KIND × 12 (11 to write) (text.vocab, from advisor, SPECIAL_FAMILY)
- `almanac.month.sits.work.land`: How often this lead comes round - code.almanac.RARITY - LEAD_KIND × 12 (11 to write) (text.vocab, from advisor, SPECIAL_FAMILY)

## Members of LEAD_KIND × 12

Members: `clash`, `punish`, `harm`, `bind`, `frame`, `repeat`, `star`, `void`, `return`, `turned`, `mark`, `quiet`.

Written: 23 of 23 units. The content is not station text, so it is not listed here. See "Lives today" above.
