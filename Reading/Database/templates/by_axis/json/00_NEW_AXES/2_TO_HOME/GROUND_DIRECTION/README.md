# NEW AXIS, WRITTEN, NEEDS A HOME · GROUND·DIRECTION × 10: Ground by grow or release

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `GROUND_DIRECTION`, shown as GROUND·DIRECTION |
| Name | Ground by grow or release |
| Kind | computed |
| Count | 10 |
| Made of | `GROUND` × 5, `DIRECTION` × 2 |
| Members | `feeds_grow`, `feeds_release`, `drains_grow`, `drains_release`, `presses_grow`, `presses_release`, `resists_grow`, `resists_release`, `matches_grow`, `matches_release` |
| Basis | The ground under a chapter's or a decade's energy, read for an energy the chart grows or one it releases. |
| Proof of the count | src/components/reading/chaptersResolve.js · groundKeys:46 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/GROUND_DIRECTION/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: One of its parts is computed (GROUND). |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_chapters · TEMPLATED · ground`](../../../../../by_variable/md/tpl_chapters.TEMPLATED.ground.md) | Ground line of a chapter or a decade | text.reading | GROUND·DIRECTION × 10 | 2 | 3 | 43 | 43 | 0 | live | station: `TEMPLATED/tpl_chapters.json`, key `units["TEMPLATED tpl_chapters · ground.drains.grow"] and its family` | guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade, guidance.chapters.sections |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_chapters · TEMPLATED · ground`](../../../../../by_variable/md/tpl_chapters.TEMPLATED.ground.md) (text.reading, live): Ground line of a chapter or a decade

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_chapters.TEMPLATED.ground.template.json`](tpl_chapters.TEMPLATED.ground.template.json) | [`tpl_chapters · TEMPLATED · ground`](../../../../../by_variable/md/tpl_chapters.TEMPLATED.ground.md) | `GROUND_DIRECTION` | 60 | 44 | 0 | 0 | 16 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/GROUND_DIRECTION/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
