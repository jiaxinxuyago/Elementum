# `metric.loudness.level`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.loudness.level` |
| Name | Loudness of a period |
| Type | metric |
| Axis and count | PERIOD × 3 |
| Axis | `PERIOD`: Day, month, year (calendar) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | 1 to 5 for a day, 1 to 4 for a month or a year |
| Lives today | engine: `src/engine/almanac/index.js`, `readPeriod` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: PERIOD: A calendar horizon, not a chart class. Where one archetype is written for a day and for a month, it is a form. |
| Notes | Engine, calendar run: a day met 1, 2, 3, 4, 5. A month met 1, 2, 3, 4. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.energy`: Loudness ripples - metric.loudness.level - PERIOD × 3 (metric, from advisor, SPECIAL_FAMILY)
- `almanac.month.sits.work.energy`: Loudness ripples - metric.loudness.level - PERIOD × 3 (metric, from advisor, SPECIAL_FAMILY)

## Members of PERIOD × 3

One row a member.

| Member | State |
|---|---|
| `day` | computed by the engine, never written |
| `month` | computed by the engine, never written |
| `year` | computed by the engine, never written |
<!-- view seal 644843eb8830 3d8de3b08814e3b05da0e3b02cb2e3b08c834199c0e4d741633dec5704450ad3574d085247794c7855ae47853c7f27f21ebae3b0ecafe3b007d7e3b0709e7bbae3b09fdbe3b0e3dae3b0479c4199ceab3eef0ae5e3b0 -->
