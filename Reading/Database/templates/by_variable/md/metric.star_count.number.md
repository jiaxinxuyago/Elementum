# `metric.star_count.number`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.star_count.number` |
| Name | The count of stars in the chart |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | 0 to 14 of 19 |
| Lives today | engine: `src/engine/depth/stars.js`, `starsOf` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CHART: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | Engine, main run: 0 to 14 met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.hub`: Stars scene: first guests and how many more - metric.star_count.number - CHART × 1 (metric, from free, singleton, NEW_AXIS). When: "and {n} more"
- `guidance.stars.open`: Claim headline - metric.star_count.number - CHART × 1 (metric, from free, singleton, NEW_AXIS). When: the count in words

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
