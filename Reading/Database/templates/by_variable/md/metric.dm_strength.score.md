# `metric.dm_strength.score`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.dm_strength.score` |
| Name | The Day Master's strength score |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | 0 to 7 |
| Lives today | engine: `src/engine/calculator.js`, `computeDMStrength` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CHART: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | Three tests (得令 4, 得地 2, 得势 1). Engine, main run: scores 0, 1, 2, 3, 4, 5, 6, 7 met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.story.cond`: Run dial - metric.dm_strength.score - CHART × 1 (metric, from free, singleton, NEW_AXIS)
- `reading.dm.run`: Gauge: run dial - metric.dm_strength.score - CHART × 1 (metric, from free, singleton, NEW_AXIS)
- `reading.dm.run`: Codex: score line - metric.dm_strength.score - CHART × 1 (metric, from free, NEW_AXIS). When: fills {score}

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
