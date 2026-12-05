# `metric.intake_spend.percent`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.intake_spend.percent` |
| Name | What adds to you and what spends you: two percents of the chart |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 2 |
| Alternates | 1 |
| Units | 2 |
| Written | computed |
| Status | live |
| Outcomes | two whole percents that sum to 100 |
| Lives today | code: `src/components/journey/RunSequence.jsx`, RunSequence · takes, spends |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | A measure family the inventory missed. Worked from the five element shares and the function of each element. Two marks, takes in and spends. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.run`: Gauge: takes in and spends, two brush marks - metric.intake_spend.percent - CHART × 1 (metric, from free, singleton)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
