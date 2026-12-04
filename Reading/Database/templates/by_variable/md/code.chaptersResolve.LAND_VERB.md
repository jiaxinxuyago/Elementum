# `code.chaptersResolve.LAND_VERB`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.chaptersResolve.LAND_VERB` |
| Name | Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats) |
| Type | text.vocab |
| Axis and count | EVENT_KIND × 6 |
| Axis | `EVENT_KIND`: The six landings (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 6 |
| Written | 6 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/reading/chaptersResolve.js`, LAND_VERB. Also in: components/dashboard/almanac/almanacResolve.js:32 VERB (the same six verbs in lower case, set into the landing clause) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: EVENT_KIND: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: EVENT_KIND: Computed from a period's branch against the chart.<br>`NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |
| Notes | Slot: the gate name (code.positions.GATES). The six verbs are typed in two tables, one with a capital and one without. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.decade`: Year card: landing label - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `guidance.chapters.years`: Year card: landing label - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.day.sits.work.land`: Landing clause - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: the verb of the landing kind
- `almanac.month.sits.work.land`: Landing clause - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: the verb of the landing kind

## Members of EVENT_KIND × 6

One row a member.

| Member | State |
|---|---|
| `clash` | written |
| `punish` | written |
| `harm` | written |
| `bind` | written |
| `frame` | written |
| `repeat` | written |
