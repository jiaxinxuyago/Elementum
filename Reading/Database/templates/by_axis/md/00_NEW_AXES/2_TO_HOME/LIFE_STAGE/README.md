# NEW AXIS, WRITTEN, NEEDS A HOME · LIFE_STAGE × 12: The twelve life stages

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `LIFE_STAGE`, shown as LIFE_STAGE |
| Name | The twelve life stages |
| Kind | primitive |
| Count | 12 |
| Members | `长生`, `沐浴`, `冠带`, `临官`, `帝旺`, `衰`, `病`, `死`, `墓`, `绝`, `胎`, `养` |
| Basis | 十二长生: the twelve stages a stem passes through across the twelve branches, from 长生 to 养. |
| Proof of the count | src/engine/dayMetrics.js · STAGES:55 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/LIFE_STAGE/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.dayMetrics.STAGE_EN`](../../../../../by_variable/md/code.dayMetrics.STAGE_EN.md) | English word of a life stage, printed in the facts of a day measure | text.vocab | LIFE_STAGE × 12 | 1 | 1 | 12 | 12 | 0 | live | code: `src/engine/dayMetrics.js`, STAGE_EN | almanac.day.cond.why.1, almanac.day.cond.why.2 |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.dayMetrics.STAGE_EN`](../../../../../by_variable/md/code.dayMetrics.STAGE_EN.md) (text.vocab, live): English word of a life stage, printed in the facts of a day measure

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.dayMetrics.STAGE_EN.template.json`](code.dayMetrics.STAGE_EN.template.json) | [`code.dayMetrics.STAGE_EN`](../../../../../by_variable/md/code.dayMetrics.STAGE_EN.md) | `LIFE_STAGE` | 12 | 12 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/LIFE_STAGE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
