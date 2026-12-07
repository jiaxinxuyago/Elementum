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
| Flags | none |
| Notes | One to a few slots a chart. Advisor only, on the month. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.month.sits.work.five`: Birth season slots: the elements the season asks for - metric.season_month.state - CHART × 1 (metric, from advisor). When: the wash of each slot: full when the month brings it, a quarter for a trace, empty for none

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
<!-- view seal 6a4b7576ce07 9d88e3b08814e3b05da0e3b02cb2e3b08c834199797ea589633dfbf6fe040ad3574dd9178fe04c781244c7643c7f62bce590e3b0ecafe3b007d7e3b0dce3e3b04cf2e3b0e3dae3b0479c4199ec73e3b0 -->
