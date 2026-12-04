# `metric.decade_strip.position`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.decade_strip.position` |
| Name | The decade strip (the decades, and the year of the decade) |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | 7 to 9 decades, year 1 to 10 of the decade |
| Lives today | code: `src/components/reading/chaptersResolve.js`, resolveEnergyChapters |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CHART: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | Drawn as beads (k of 10). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.open`: Age line: lift arrows of each decade - metric.decade_strip.position - CHART × 1 (metric, from free, singleton, NEW_AXIS)
- `almanac.hub`: Decade tile: year of the decade, in words and as beads - metric.decade_strip.position - CHART × 1 (metric, from free, NEW_AXIS)
- `almanac.year.zodiac.months`: Decade heading: year of the decade - metric.decade_strip.position - CHART × 1 (metric, from advisor, NEW_AXIS)
- `almanac.year.zodiac.months`: Decade beads - metric.decade_strip.position - CHART × 1 (metric, from advisor, NEW_AXIS)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
