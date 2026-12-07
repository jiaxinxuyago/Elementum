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
| Flags | none |
| Notes | Three tests (得令 4, 得地 2, 得势 1). Engine, main run: scores 0, 1, 2, 3, 4, 5, 6, 7 met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.story.cond`: Run dial - metric.dm_strength.score - CHART × 1 (metric, from free, singleton)
- `reading.dm.run`: Gauge: run dial - metric.dm_strength.score - CHART × 1 (metric, from free, singleton)
- `reading.dm.run`: Codex: score line - metric.dm_strength.score - CHART × 1 (metric, from free). When: fills {score}

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
<!-- view seal 270a699e9123 9b4fe3b08814e3b05da0e3b02cb2e3b08c834199eb472889633dfbf6fe040ad3574dd91747794c788078fab53c7f62bc4055e3b0ecafe3b007d7e3b02ce7b0363f91e3b04cf2e3b0e3dae3b0479c4199ec73e3b0 -->
