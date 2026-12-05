# NEW AXIS, WRITTEN, NEEDS A HOME · LANDING × 25: The lead landing of a period, or none

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `LANDING`, shown as LANDING |
| Name | The lead landing of a period, or none |
| Kind | computed |
| Count | 25 |
| Made of | `EVENT_KIND_GATE` × 24 |
| Members | `clash_year`, `clash_month`, `clash_day`, `clash_hour`, `punish_year`, `punish_month`, `punish_day`, `punish_hour`, `harm_year`, `harm_month`, `harm_day`, `harm_hour`, `bind_year`, `bind_month`, `bind_day`, `bind_hour`, `frame_year`, `frame_month`, `frame_day`, `frame_hour`, `repeat_year`, `repeat_month`, `repeat_day`, `repeat_hour`, `none` |
| Basis | How a period lands on a chart: the landing that leads it and the gate it lands on, or no landing. The year's animal reads by it. |
| Proof of the count | src/engine/almanac/index.js · readPeriod:178. Engine: calendar run, 20,448 charts over the sixty years 2024 to 2083: a year leads with 21 of the 25 at most (a repeat scores under the lead line), and with 13 to 21 by sign, since each branch has landings another outranks (a Snake year leads with 13). 1,180 sign by landing cells met of 1,500 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/LANDING/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Computed from a period against the chart. |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · animal`](../../../../../by_variable/md/tpl_year.animal.md) | Year animal reading | text.reading | LANDING × 25 (21 to write), each year sign | 1 | 1 | 25 | 42 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 25 to write) | live | station: `TEMPLATED/tpl_year.json`, key `units["animal.丁未.bind.day"] and its family` | almanac.year.zodiac.animal |
| [`tpl_year · lived.animal`](../../../../../by_variable/md/tpl_year.lived.animal.md) | Year animal reading, lived form | text.reading | LANDING × 25 (13 to write), each year sign | 1 | 1 | 25 | 13 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 25 to write) | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.animal.乙巳.bind.day"] and its family` | almanac.year.zodiac.animal |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · animal`](../../../../../by_variable/md/tpl_year.animal.md) (text.reading, live): Year animal reading
- [`tpl_year · lived.animal`](../../../../../by_variable/md/tpl_year.lived.animal.md) (text.reading, live): Year animal reading, lived form

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.animal.template.json`](tpl_year.animal.template.json) | [`tpl_year · animal`](../../../../../by_variable/md/tpl_year.animal.md) | `LANDING` | 75 | 50 | 0 | 25 | 0 |
| [`tpl_year.lived.animal.template.json`](tpl_year.lived.animal.template.json) | [`tpl_year · lived.animal`](../../../../../by_variable/md/tpl_year.lived.animal.md) | `LANDING` | 50 | 25 | 0 | 25 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/LANDING/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
