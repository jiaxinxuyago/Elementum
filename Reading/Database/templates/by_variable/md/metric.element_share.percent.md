# `metric.element_share.percent`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.element_share.percent` |
| Name | Element shares (the five percents of the wheel) |
| Type | metric |
| Axis and count | ELEMENT × 5 |
| Axis | `ELEMENT`: The five elements (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | five whole percents that sum to 100 |
| Lives today | engine: `src/engine/buildEnergyChart.js`, `buildEnergyChart` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | One percent an element. The wheel's disc size and seat are drawn from it. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.story.energy`: In you: dominance bar, this energy lit - metric.element_share.percent - ELEMENT × 5 (metric, from free, singleton)
- `revelation.story.model`: Dominance bar - metric.element_share.percent - ELEMENT × 5 (metric, from free, singleton)
- `reading.catalogue`: Dominance wheel - metric.element_share.percent - ELEMENT × 5 (metric, from free, singleton)
- `reading.dm.core`: Core energy: share brush mark - metric.element_share.percent - ELEMENT × 5 (metric, from free, singleton)
- `reading.sheet`: Raised wheel: dominance wheel - metric.element_share.percent - ELEMENT × 5 (metric, from free, singleton)
- `guidance.blueprint.runs`: Share figure: five ink dots sized by share - metric.element_share.percent - ELEMENT × 5 (metric, from advisor, singleton)
- `guidance.blueprint.runs`: Share figure: percent of each element - metric.element_share.percent - ELEMENT × 5 (metric, from advisor, singleton)
- `guidance.mentor`: Mentor context (sent to the model, never drawn) - metric.element_share.percent - ELEMENT × 5 (metric, from advisor). When: the composition of the chart
- `almanac.day.sits.work.five`: Five energies: share of each element (dot size and percent) - metric.element_share.percent - ELEMENT × 5 (metric, from advisor, singleton)
- `almanac.month.sits.work.five`: Five energies: share of each element (dot size and percent) - metric.element_share.percent - ELEMENT × 5 (metric, from advisor, singleton)
- `profile.chart`: Energy map: five shares - metric.element_share.percent - ELEMENT × 5 (metric, from free, singleton)

## Members of ELEMENT × 5

One row a member.

| Member | State |
|---|---|
| `wood` | computed by the engine, never written |
| `fire` | computed by the engine, never written |
| `earth` | computed by the engine, never written |
| `metal` | computed by the engine, never written |
| `water` | computed by the engine, never written |
<!-- view seal cf8547310ab3 773de3b08814e3b05da0e3b02cb2e3b08c834199b929ad28633d1b5316f50ad3574d500f47794c78d86153273c7f62bca816e3b0ecafe3b007d7e3b001f94d9206caa8c07ac48ded5b4d2e15e16ea57de543e3b04320e3b0e3dae3b0479c41999941e901d3c84a256981e3b0 -->
