# `metric.domain_measure.level`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.domain_measure.level` |
| Name | Domain measure: weight, this year, how it comes |
| Type | metric |
| Axis and count | DOMAIN_MEASURE × 3 |
| Axis | `DOMAIN_MEASURE`: The three measures of a part of life (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | `LEVEL` × 5 (Weight), `LEVEL` × 4 (This year: level 0 to 3, with a direction (open, tested, mixed, quiet)), `THREAD_STAND` × 5 (How it comes, or not shown) |
| Lives today | code: `src/components/journey/JourneyStage.jsx`, domMeasure |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DOMAIN_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 2 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DOMAIN_MEASURE: Read from a function body, and one member is a reading of the year in progress. |
| Notes | Read inside the component, from numbers the engine holds. Engine, main run: weight met at 1, 2, 3, 4, 5. How it comes met at 1 to 5 and not shown. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.open`: Measures: Weight and This year level marks - metric.domain_measure.level - DOMAIN_MEASURE × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `guidance.domain.open`: Measures: Weight cue - metric.domain_measure.level - DOMAIN_MEASURE × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)
- `guidance.domain.open`: Measures: How it comes thread - metric.domain_measure.level - DOMAIN_MEASURE × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY)

## Members of DOMAIN_MEASURE × 3

One row a member.

| Member | Name | State |
|---|---|---|
| `weight` | Weight | computed by the engine, never written |
| `year` | This year | computed by the engine, never written |
| `effort` | How it comes | computed by the engine, never written |
