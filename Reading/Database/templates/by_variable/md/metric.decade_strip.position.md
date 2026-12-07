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
| Flags | none |
| Notes | Drawn as beads (k of 10). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.open`: Age line: lift arrows of each decade - metric.decade_strip.position - CHART × 1 (metric, from free, singleton)
- `almanac.hub`: Decade tile: year of the decade, in words and as beads - metric.decade_strip.position - CHART × 1 (metric, from free)
- `almanac.year.zodiac.months`: Decade heading: year of the decade - metric.decade_strip.position - CHART × 1 (metric, from advisor)
- `almanac.year.zodiac.months`: Decade beads - metric.decade_strip.position - CHART × 1 (metric, from advisor)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
<!-- view seal ce9f322e7f6f 9a0ce3b08814e3b05da0e3b02cb2e3b08c834199d181c98a633dfbf6fe040ad3574dd91747794c78ce07a9493c7f62bc50e4e3b0ecafe3b007d7e3b0b313b5fcd8b47a48e3b04cf2e3b0e3dae3b0479c4199ec73e3b0 -->
