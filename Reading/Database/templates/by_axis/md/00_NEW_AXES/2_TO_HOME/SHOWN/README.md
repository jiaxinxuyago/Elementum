# NEW AXIS, WRITTEN, NEEDS A HOME · SHOWN × 3: Shown, rooted, hidden

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `SHOWN`, shown as SHOWN |
| Name | Shown, rooted, hidden |
| Kind | computed |
| Count | 3 |
| Members | `hidden`, `rooted`, `shown` |
| Basis | 透 and 藏: a stem the season asks for shows on a stem, is the main stem of a branch, or hides as a lesser stem. |
| Proof of the count | src/content/depth.js · DEPTH_UNITS:3. read from the keys GOD <id> · season_need.<shown>. No constant |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/SHOWN/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A computed state. |
| Part of | `GOD_SHOWN` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.depthResolve.need_label`](../../../../../by_variable/md/code.depthResolve.need_label.md) | Label of a season need (rank, stem, persona, where it shows) | text.template | SHOWN × 3 | 4 | 1 | 10 | 10 | 0 | live | code: `src/components/reading/depthResolve.js`, resolveBlueprint · needs[].label, STATE_WORD | guidance.blueprint.season |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.depthResolve.need_label`](../../../../../by_variable/md/code.depthResolve.need_label.md) (text.template, live): Label of a season need (rank, stem, persona, where it shows)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.depthResolve.need_label.template.json`](code.depthResolve.need_label.template.json) | [`code.depthResolve.need_label`](../../../../../by_variable/md/code.depthResolve.need_label.md) | `SHOWN` | 12 | 12 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/SHOWN/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
