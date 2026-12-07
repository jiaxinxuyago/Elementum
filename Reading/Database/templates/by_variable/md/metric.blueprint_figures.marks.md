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
| Flags | none |
| Notes | Engine, main run: a season asks for 1, 2, 3, 4, 5 stems. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Ties figure: a line for each bond between gates - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor)
- `guidance.blueprint.runs`: Share figure: five ink dots sized by share - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor, singleton)
- `guidance.blueprint.season`: Season figure: what the birth month asks for - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor)
- `guidance.blueprint.seen`: Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor)
- `guidance.blueprint.structure`: Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor)
- `guidance.blueprint.unseen`: Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 (metric, from advisor)

## Members of CHART × 1

One row a member.

| Member | State |
|---|---|
| `chart` | computed by the engine, never written |
<!-- view seal dede8551def2 ebdfe3b08814e3b05da0e3b02cb2e3b08c8341998f0c8a35633dfbf6fe040ad3574dd91747794c78a47bca193c7f62bc965fe3b0ecafe3b007d7e3b0fb84fc659501c31413b6f539e3b04cf2e3b0e3dae3b0479c4199ec73e3b0 -->
