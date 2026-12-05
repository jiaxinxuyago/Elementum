# NEW AXIS, WRITTEN, NEEDS A HOME · NEED_STATE × 7: What the chart needs

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `NEED_STATE`, shown as NEED_STATE |
| Name | What the chart needs |
| Kind | computed |
| Count | 7 |
| Members | `absent`, `thin`, `present`, `abundant`, `dominant`, `same`, `balanced` |
| Basis | The state of the energy a chart most needs, as the type line names it: the five amounts, the same element as the mode, or a balanced chart that needs none. |
| Proof of the count | src/content/mergedReading.js · TYPE_LINE:189 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/NEED_STATE/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A computed state (ruling 23). |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_type · needs`](../../../../../by_variable/md/tpl_type.needs.md) | Needs clause of the type line | text.template | NEED_STATE × 7 | 1 | 1 | 7 | 7 | 0 | live | station: `TEMPLATED/tpl_type.json`, key `needs` | reading.catalogue, reading.daymaster.type |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_type · needs`](../../../../../by_variable/md/tpl_type.needs.md) (text.template, live): Needs clause of the type line

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_type.needs.template.json`](tpl_type.needs.template.json) | [`tpl_type · needs`](../../../../../by_variable/md/tpl_type.needs.md) | `NEED_STATE` | 7 | 7 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/NEED_STATE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
