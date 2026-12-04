# `metric.blueprint_figures.marks`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.blueprint_figures.marks` |
| Name | The Blueprint's figures (gates and bonds, share, season asks, seek and ease) |
| Type | metric |
| Axis and count | CHART × 1 |
| Axis | `CHART`: The whole chart (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | 1 or 2 top elements, 1 to 5 season asks, the bonds between gates |
| Lives today | code: `src/components/reading/depthResolve.js`, resolveBlueprint |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CHART: No folder in the station and no name in REA_01. To home: 7 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | Engine, main run: a season asks for 1, 2, 3, 4, 5 stems. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Ties figure: a line for each bond between gates - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, NEW_AXIS)
- `guidance.blueprint.runs`: Share figure: five ink dots sized by share - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, singleton, NEW_AXIS)
- `guidance.blueprint.season`: Season figure: what the birth month asks for - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, NEW_AXIS)
- `guidance.blueprint.seen`: Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, NEW_AXIS)
- `guidance.blueprint.structure`: Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, NEW_AXIS)
- `guidance.blueprint.unseen`: Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, NEW_AXIS)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
