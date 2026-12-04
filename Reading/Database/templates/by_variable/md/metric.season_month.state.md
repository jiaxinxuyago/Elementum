# `metric.season_month.state`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.season_month.state` |
| Name | Whether a month brings what the birth season asks for (met, a trace, none) |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed |
| Status | live |
| Outcomes | met, trace or none for each stem the season asks for first |
| Lives today | code: `src/components/dashboard/almanac/almanacResolve.js`, seasonSlots |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CHART: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | One to a few slots a chart. Advisor only, on the month. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.month.sits.work.five`: Birth season slots: the elements the season asks for - metric.season_month.state - CHART × 1 (metric, from advisor, NEW_AXIS). When: the wash of each slot: full when the month brings it, a quarter for a trace, empty for none

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
