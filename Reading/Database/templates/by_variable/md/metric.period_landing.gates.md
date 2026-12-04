# `metric.period_landing.gates`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.period_landing.gates` |
| Name | Where a period lands on the four gates (a line and a sign to each gate it touches) |
| Type | metric |
| Axis and count | GATE × 4 |
| Axis | `GATE`: The four gates (life chapters) (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | computed |
| Status | live |
| Outcomes | `EVENT_KIND` × 6 (for each gate: not touched, or one of the six landing kinds) |
| Lives today | engine: `src/engine/almanac/index.js`, `readPeriod · bonds` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: GATE: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | One mark a gate. A chart with no hour has three gates. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.land`: Landing map: the lines to the gates the day touches - metric.period_landing.gates - GATE × 4 (metric, from advisor, NEW_AXIS)
- `almanac.month.sits.work.land`: Landing map: the lines to the gates the month touches - metric.period_landing.gates - GATE × 4 (metric, from advisor, NEW_AXIS)

## Members of GATE × 4

One row a member.

| Member | Name | State |
|---|---|---|
| `year` | Year Gate · The Early Chapter | computed by the engine, never written |
| `month` | Month Gate · The Rising Chapter | computed by the engine, never written |
| `day` | Day Gate · The Home Chapter | computed by the engine, never written |
| `hour` | Hour Gate · The Late Chapter | computed by the engine, never written |
