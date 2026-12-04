# `code.compatMetrics.TIE_WORD`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.compatMetrics.TIE_WORD` |
| Name | The word of a tie between two branches |
| Type | text.vocab |
| Axis and count | TIE × 7 |
| Axis | `TIE`: How two branches stand (pair) |
| Forms | 1 |
| Alternates | 1 |
| Units | 7 |
| Written | 7 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/engine/compatMetrics.js`, TIE_WORD. Also in: engine/dayMetrics.js:65 (the same seven ties as verbs: binds, joins, clashes, punishes, harms, repeats, matches. The day facts read this one) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: TIE: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: TIE: Its home is two charts at once.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | The seven ties are typed in two tables. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.cond.why.1`: Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slot: the tie between the day's branch and a branch of the chart (dayMetrics.js keeps its own copy of the seven words, line 65)
- `almanac.day.cond.why.2`: Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slot: the tie between the day's branch and a branch of the chart (dayMetrics.js keeps its own copy of the seven words, line 65)
- `compat.meas.behind`: Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 (text.vocab, from advisor, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slot: the tie between two branches

## Members of TIE × 7

One row a member.

| Member | State |
|---|---|
| `bind` | written |
| `join` | written |
| `clash` | written |
| `punish` | written |
| `harm` | written |
| `repeat` | written |
| `same` | written |
