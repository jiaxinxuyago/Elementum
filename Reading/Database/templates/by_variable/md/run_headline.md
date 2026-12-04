# `run_headline`  ·  by-variable comparison

> **GENERATED from the by_axis JSON — do not hand-edit.** Edit the JSON (or request the change), then re-run `node tools/build-template-twins.mjs`.
>
> GENERATED comparative pivot of the by_axis station (registry fields only; __ore and TEMPLATED excluded). Truth = by_axis/json — edit there, then re-run node tools/build-template-twins.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | Variable | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| `CONDITION.run_headline` | `CONDITION.run_headline` | text.template | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | AXIS_CHANGED |

Fields that draw `CONDITION.run_headline`, each as `[UI Field] - [Var] - [AXIS] × [Count]`:

- `reading.dm.run`: Run headline - CONDITION.run_headline - CONDITION × 3 (text.template, from free)

<!-- GENERATED:datamap:variable END -->

## CONDITION (×3)

| Archetype | Key | Value |
|---|---|---|
| **Overfueled** | 身强 | You run Overfueled: your {Core} takes in more than it spends. |
| **Balanced** | 中和 | You run Balanced: your {Core} takes in about what it spends. |
| **Underfueled** | 身弱 | You run Underfueled: your {Core} spends more than it takes in. |
