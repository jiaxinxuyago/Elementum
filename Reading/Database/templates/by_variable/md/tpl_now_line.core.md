# `tpl_now_line · core`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_now_line · core` |
| Name | Now line of the core |
| Type | text.reading |
| Axis and count | CONDITION × 3 |
| Axis | `CONDITION`: The condition of the Day Master (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_now_line.json`, key `core` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: CONDITION: REA_01 and REA_03 give CONDITION ×3 (+2). The code has two classes, CONDITION 3 and REMEDY 2, and the folder CONDITION holds both (ruling 2). |
| Notes | Reader: RunSequence.jsx:102 (N5). The line MergedViews.jsx:409 named before sits in a branch the sheet switches off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.energies`: Energy row: why line - tpl_now_line · core - CONDITION × 3 (text.reading, from free). When: the core's row, by condition

## Members of CONDITION × 3

One row a member. The text is read from the station file `TEMPLATED/tpl_now_line.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `Overfueled` | written |   | `core.Overfueled` | A full core needs outlets, and this only adds more of the same weight. |
| `Balanced` | written |   | `core.Balanced` | Your core holds steady, and this keeps it that way. |
| `Underfueled` | written |   | `core.Underfueled` | A core that runs low needs backing, and this is more of your own strength. |
<!-- view seal 809b98b8d843 cd85e3b08814e3b05da0e3b02cb2e3b08c834199961e04895934fdebd58e0ad3574d08525d0f8d4d4c7852103c7fccbd47f3e3b0ecafe3b007d7e3b0abc0e3b09013e3b08b2ce3b0735c12af7bac23832b78e3b0 -->
