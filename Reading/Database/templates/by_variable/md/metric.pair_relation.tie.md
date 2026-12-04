# `metric.pair_relation.tie`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.pair_relation.tie` |
| Name | The tie between two Day Masters, drawn as a mark (one sign bleeds into the other, cuts a crescent from it, or the two stand side by side) |
| Type | metric |
| Axis and count | PAIR × 1 |
| Axis | `PAIR`: The pair of charts (pair) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed |
| Status | live |
| Outcomes | `PAIR_RELATION` × 5 |
| Lives today | engine: `src/engine/compatibility.js`, `computeCompatibility · relation` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PAIR: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: PAIR: Its home is two charts at once (rulings 8 and 46). |
| Notes | One mark a pair. Its caption is code.CompatB1.TIE. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `compat.fit.open`: Tie mark: how the two Day Masters stand - metric.pair_relation.tie - PAIR × 1 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `compat.reveal`: Tile "How you two fit": tie mark: how the two Day Masters stand - metric.pair_relation.tie - PAIR × 1 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)

## Members of PAIR × 1

One row a member.

| Member | State |
|---|---|
| `pair` | computed by the engine, never written |
