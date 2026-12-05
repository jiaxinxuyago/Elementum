# `metric.role.pole`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.role.pole` |
| Name | Role of an energy (grow, release, keep) |
| Type | metric |
| Axis and count | ELEMENT × 5 |
| Axis | `ELEMENT`: The five elements (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | `POLE` × 3 |
| Lives today | engine: `src/engine/energyRoles.js`, `classifyEnergyRoles` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | The engine gives one of five roles and the page folds them to grow, release or keep. Engine, dense run: 3 of 3 met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.catalogue`: Wheel: release and grow zones - metric.role.pole - ELEMENT × 5 (metric, from free, singleton)
- `reading.catalogue`: Wheel node: role pip - metric.role.pole - ELEMENT × 5 (metric, from free, singleton)
- `reading.sheet`: Raised wheel: release and grow zones - metric.role.pole - ELEMENT × 5 (metric, from free, singleton)
- `reading.sheet`: Raised wheel: role pip of each node - metric.role.pole - ELEMENT × 5 (metric, from free, singleton)
- `guidance.blueprint.season`: Grow and Release: ink dots - metric.role.pole - ELEMENT × 5 (metric, from advisor, singleton)
- `guidance.chapters.board`: Decade grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from free)
- `guidance.chapters.chapter`: Chapter energy: function line - metric.role.pole - ELEMENT × 5 (metric, from free, singleton). When: the word grow or release
- `guidance.chapters.chapter`: Chapter energy: grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from free, singleton)
- `guidance.chapters.chapter`: Decade grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from free)
- `guidance.chapters.decade`: Year card: grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from advisor)
- `guidance.chapters.decade`: Seek: element and function - metric.role.pole - ELEMENT × 5 (metric, from seeker, singleton). When: which energies the chart grows
- `guidance.chapters.decade`: Decade grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from free)
- `guidance.chapters.gap`: Decade grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from free)
- `guidance.chapters.sections`: Seek: element and function - metric.role.pole - ELEMENT × 5 (metric, from seeker, singleton). When: which energies the chart grows
- `guidance.chapters.years`: Year card: grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from advisor)
- `almanac.day`: Header: grow or release arrow on the dot - metric.role.pole - ELEMENT × 5 (metric, from free). When: which arrow: the role of that element in the reader's chart
- `almanac.day.sits.work.energy`: Energy rows: grow or release arrow on each dot - metric.role.pole - ELEMENT × 5 (metric, from advisor). When: which arrow: the role of that element in the reader's chart
- `almanac.day.sits.work.five`: Five energies: grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from advisor, singleton). When: which arrow
- `almanac.month`: Header: grow or release arrow on the dot - metric.role.pole - ELEMENT × 5 (metric, from free). When: which arrow: the role of that element in the reader's chart
- `almanac.month.sits.work.energy`: Energy rows: grow or release arrow on each dot - metric.role.pole - ELEMENT × 5 (metric, from advisor). When: which arrow: the role of that element in the reader's chart
- `almanac.month.sits.work.five`: Five energies: grow or release arrow - metric.role.pole - ELEMENT × 5 (metric, from advisor, singleton). When: which arrow

## Members of ELEMENT × 5

One row a member.

| Member | State |
|---|---|
| `wood` | computed by the engine, never written |
| `fire` | computed by the engine, never written |
| `earth` | computed by the engine, never written |
| `metal` | computed by the engine, never written |
| `water` | computed by the engine, never written |
