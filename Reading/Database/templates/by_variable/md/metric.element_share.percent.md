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
