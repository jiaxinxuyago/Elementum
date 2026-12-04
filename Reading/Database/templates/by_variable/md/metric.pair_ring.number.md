# `metric.pair_ring.number`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.pair_ring.number` |
| Name | The pair's number in the ring |
| Type | metric |
| Axis and count | PAIR × 1 |
| Axis | `PAIR`: The pair of charts (pair) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | 50 to 90 in steps of 2 |
| Lives today | engine: `src/engine/compatMetrics.js`, `ringNumber` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PAIR: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: PAIR: Its home is two charts at once (rulings 8 and 46). |
| Notes | One number a pair, worked from the five level measures (MMR-3 A, engine/compatMetrics.js ringNumber:172). Engine, main run: 17 of 21 values met, 54 to 86. The older table of 15 pairs stays as the fallback. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `compat.door`: Person tile: the pair's number in the ring - metric.pair_ring.number - PAIR × 1 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `compat.reveal`: The pair's number in the ring - metric.pair_ring.number - PAIR × 1 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)

## Members of PAIR × 1

One row a member.

| Member | State |
|---|---|
| `pair` | computed by the engine, never written |
