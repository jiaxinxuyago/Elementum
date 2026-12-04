# `cond_tail`  ·  by-variable comparison

> **GENERATED from the by_axis JSON — do not hand-edit.** Edit the JSON (or request the change), then re-run `node tools/build-template-twins.mjs`.
>
> GENERATED comparative pivot of the by_axis station (registry fields only; __ore and TEMPLATED excluded). Truth = by_axis/json — edit there, then re-run node tools/build-template-twins.mjs.

<!-- GENERATED:datamap:variable START -->
## In the data variable map

Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool's and are not changed.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

| Station key | In the map as | Why |
|---|---|---|
| `CONDITION.cond_tail` | obsolete: written_no_page (NO_DOOR). Row `CONDITION.cond_tail` of `datamap/obsolete.json` | Written, and no page of the new design draws it (ruling 11). settled from the code: journeyData.js:546 puts condTail on the model and no component reads it (condTail is named in no other file). The text a walk matched is shared word for word with another variable |

<!-- GENERATED:datamap:variable END -->

## CONDITION (×3)

| Archetype | Key | Value |
|---|---|---|
| **Overfueled** | 身强 | more comes in than it burns. |
| **Balanced** | 中和 | intake and burn hold each other. |
| **Underfueled** | 身弱 | it burns more than it takes in. |
