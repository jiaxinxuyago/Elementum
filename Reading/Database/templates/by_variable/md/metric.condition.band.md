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
| Flags | none |
| Notes | One outcome a chart. Engine, dense run: all 30 Day Master by condition cells met, the rarest 797 charts. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.story.cond`: Run dial - metric.condition.band - CHART × 1 (metric, from free, singleton)
- `reading.dm.run`: Gauge: run dial - metric.condition.band - CHART × 1 (metric, from free, singleton)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
<!-- view seal 8304fe72b318 4856e3b08814e3b05da0e3b02cb2e3b08c83419961e9ebec633dfbf6fe040ad3574dd91747794c78353068843c7f62bc7f46e3b0ecafe3b007d7e3b05bcf7b9ae3b04cf2e3b0e3dae3b0479c4199ec73e3b0 -->
