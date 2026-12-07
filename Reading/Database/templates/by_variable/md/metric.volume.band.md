# `metric.volume.band`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.volume.band` |
| Name | Amount band of an energy |
| Type | metric |
| Axis and count | ELEMENT × 5 |
| Axis | `ELEMENT`: The five elements (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | `VOLUME` × 5 |
| Lives today | engine: `src/engine/energyRoles.js`, `volumeOf` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | One band an energy. Engine, dense run: 5 of 5 bands met, and the core met at all five. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy.own.hold`: Share box: amount mark - metric.volume.band - ELEMENT × 5 (metric, from free, singleton)

## Members of ELEMENT × 5

One row a member.

| Member | State |
|---|---|
| `wood` | computed by the engine, never written |
| `fire` | computed by the engine, never written |
| `earth` | computed by the engine, never written |
| `metal` | computed by the engine, never written |
| `water` | computed by the engine, never written |
<!-- view seal d01722072857 a322e3b08814e3b05da0e3b02cb2e3b08c8341992dbcddd9633d1b5316f50ad3574d500f47794c786c4fb0e73c7f62bc24e9e3b0ecafe3b007d7e3b06e18e3b04320e3b0e3dae3b0479c41999941e901d3c84a256981e3b0 -->
