# `run_line`  ·  by-variable comparison

> **A read-only view.** This page shows one variable across its archetypes. Each word is edited in the md twin of its archetype (the column "Edit in", or the line under each archetype), then synced with `node tools/sync-md-to-station.mjs` in `Elementum_App`. An edit made on this page is not synced, and the next run writes over it. How to: [templates/README.md](../../README.md).
>
> GENERATED comparative pivot of the by_axis station: registry fields only, with __ore and TEMPLATED left out. The words live in by_axis/json and are edited in the md twins of by_axis/md, then synced with node tools/sync-md-to-station.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | Variable | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| `CONDITION.run_line` | `CONDITION.run_line` | text.template | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | dormant | AXIS_CHANGED |

Fields that draw `CONDITION.run_line`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- none today: dormant, it waits behind the ladder reading: its only reader is FirstReading (components/journey/MergedViews.jsx:510), which JourneyStage.jsx:778 to 790 draws only when the type is not built, and journeyData.js:1030 builds the type for every chart

Note: Dormant: it cannot show today and nobody needs to write for it. It waits behind the ladder reading: its only reader is FirstReading (components/journey/MergedViews.jsx:510), which JourneyStage.jsx:778 to 790 draws only when the type is not built, and journeyData.js:1030 builds the type for every chart.

<!-- GENERATED:datamap:variable END -->

## CONDITION (×3)

| Archetype | Key | Value | Edit in |
|---|---|---|---|
| **Overfueled** | 身强 | Your {Core} takes in more than it spends. | [`CONDITION/overfueled.md`](../../by_axis/md/CONDITION/overfueled.md) |
| **Balanced** | 中和 | Your {Core} takes in about what it spends. | [`CONDITION/balanced.md`](../../by_axis/md/CONDITION/balanced.md) |
| **Underfueled** | 身弱 | Your {Core} spends more than it takes in. | [`CONDITION/underfueled.md`](../../by_axis/md/CONDITION/underfueled.md) |
<!-- view seal cfbf0038b764 035ce3b0221f62b61c0ae3b0d05d2cb2e3b0bb75e3b05da0e3b050fc18240161e3b0d373e3b0af37e3b04d58e3b0c2e5e3b06eace3b0dada4da152ca7593aa91e3b0 -->
