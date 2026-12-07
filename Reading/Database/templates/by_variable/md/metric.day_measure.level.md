# `metric.day_measure.level`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.day_measure.level` |
| Name | Day measure: the level mark and the thread mark |
| Type | metric |
| Axis and count | DAY_MEASURE × 5 |
| Axis | `DAY_MEASURE`: The five day measures (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | `LEVEL` × 5 (Drive, Mood, Stamina, Intimacy), `THREAD_STAND` × 5 (Instinct against Intellect) |
| Lives today | engine: `src/engine/dayMetrics.js`, `dayMetrics` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DAY_MEASURE: A measure of a day against the chart, not a standing class of the chart. |
| Notes | The rule is a draft and waits for a BaZi reader's check (MMR-2 A). Engine, main run: 25 of 25 measure by level cells met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "Your condition": level stroke of each measure - metric.day_measure.level - DAY_MEASURE × 5 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day`: Tile "Your condition": bead on the Instinct to Intellect thread - metric.day_measure.level - DAY_MEASURE × 5 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day.cond.measures`: Measure: level stroke - metric.day_measure.level - DAY_MEASURE × 5 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day.cond.measures`: Measure: bead on the Instinct to Intellect thread - metric.day_measure.level - DAY_MEASURE × 5 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day.cond.open`: Panel: level stroke of each measure - metric.day_measure.level - DAY_MEASURE × 5 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day.cond.open`: Panel: bead on the Instinct to Intellect thread - metric.day_measure.level - DAY_MEASURE × 5 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)

## Members of DAY_MEASURE × 5

One row a member.

| Member | Name | State |
|---|---|---|
| `drive` | Drive | computed by the engine, never written |
| `mood` | Mood | computed by the engine, never written |
| `stamina` | Stamina | computed by the engine, never written |
| `closeness` | Intimacy | computed by the engine, never written |
| `mind` | Instinct vs Intellect | computed by the engine, never written |
<!-- view seal 01d9470b60f6 ca07e3b08814e3b05da0e3b02cb2e3b08c8341990df7d9a5633d517519540ad3574d500f47794c78a382d6c43c7fbdca8722e3b0ecafe3b007d7e3b02beb9ffc094b60159dcc8c2be3b0e26fe3b0e3dae3b0c62c23cc167b8da33cbdb7e96ec3e3b0 -->
