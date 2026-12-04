# NEW AXIS, WRITTEN, NEEDS A HOME · STRUCTURE_STATE × 87: The state of a structure

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `STRUCTURE_STATE`, shown as STRUCTURE_STATE |
| Name | The state of a structure |
| Kind | computed |
| Count | 87 |
| Made of | `STRUCTURE` × 11, `STRUCTURE_STATUS` × 3, `BREAKER` × 16, `BREAKER_DETAIL` × 12 |
| Cells cut | the full product is 11 × 3 × 16 × 13. The code allows 88 states and the run met 87 |
| Members | STRUCTURE × STRUCTURE_STATUS × BREAKER × BREAKER_DETAIL, less the cells cut |
| Basis | 格局成败: each structure with its status, what breaks it, and the path that formed it. The status rides inside the cell, because a breaker fixes whether the structure is strained or broken. |
| Proof of the count | src/engine/depth/chartDepth.js · stateV2:122. Engine: dense run, 337,129 charts: 87 states met (55 by structure, status and breaker). The code allows one more, a Horizon structure formed with nothing against it and no helper, which was not met. Main run, 42,600 charts: 85 |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Keyed by a computed outcome of the structure rules. |
| Note | Ruling 27: the count stands at 87 and replaces the reading of ruling 10 that made the status a form. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_depth · STRUCTURE · status`](../../../../../by_variable/md/tpl_depth.STRUCTURE.status.md) | Structure state note (formed, strained, broken, and why) | text.reading | STRUCTURE_STATE × 87 | 1 | 1 | 86 | 86 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["STRUCTURE jianlu_ge · status.formed.none"] and its family` | guidance.blueprint.structure |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_depth · STRUCTURE · status`](../../../../../by_variable/md/tpl_depth.STRUCTURE.status.md) (text.reading, live): Structure state note (formed, strained, broken, and why)

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STRUCTURE_STATE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
