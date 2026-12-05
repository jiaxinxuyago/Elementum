# NEW AXIS, WRITTEN, NEEDS A HOME · STAR_DAY × 8: The stars of a passing day

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STAR_DAY`, shown as STAR_DAY |
| Name | The stars of a passing day |
| Kind | computed |
| Count | 8 |
| Members | `tianyi`, `kongwang`, `taohua`, `yima`, `tiande`, `yuede`, `wenchang`, `hongluan` |
| Basis | The eight stars the engine reads on a passing day: 天乙, 空亡, 桃花, 驿马, 天德, 月德, 文昌, 红鸾. |
| Proof of the count | src/engine/almanac/index.js · STAR_DAY:45. Engine: calendar run: 5 lead a day (天乙, 桃花, 驿马, 天德, 月德). 空亡 leads as the Void day. 文昌 and 红鸾 never lead |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/STAR_DAY/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Computed from a day against the chart. |
| Part of | `PERIOD_LEAD` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · STAR · day`](../../../../../by_variable/md/tpl_almanac.STAR.day.md) | Star day line | text.reading | STAR_DAY × 8 (5 to write) | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["STAR taohua · day"] and its family` | almanac.day, almanac.day.sits.open |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · STAR · day`](../../../../../by_variable/md/tpl_almanac.STAR.day.md) (text.reading, live): Star day line

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.STAR.day.template.json`](tpl_almanac.STAR.day.template.json) | [`tpl_almanac · STAR · day`](../../../../../by_variable/md/tpl_almanac.STAR.day.md) | `STAR_DAY` | 8 | 5 | 0 | 0 | 3 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STAR_DAY/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
