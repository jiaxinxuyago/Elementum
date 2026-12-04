# `metric.condition.band`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.condition.band` |
| Name | The condition of the chart |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | `CONDITION` × 3 |
| Lives today | engine: `src/engine/energyRoles.js`, `resolveBand` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CHART: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | One outcome a chart. Engine, dense run: all 30 Day Master by condition cells met, the rarest 797 charts. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.story.cond`: Run dial - metric.condition.band - CHART × 1 (metric, from free, singleton, NEW_AXIS)
- `reading.dm.run`: Gauge: run dial - metric.condition.band - CHART × 1 (metric, from free, singleton, NEW_AXIS)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
