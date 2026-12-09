# NEW AXIS, CONTENT TO WRITE · DAY_MEASURE·BAND × 15: Day measure by band

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `DAY_MEASURE_BAND`, shown as DAY_MEASURE·BAND |
| Name | Day measure by band |
| Kind | computed |
| Count | 15 |
| Made of | `DAY_MEASURE` × 5, `LEVEL_BAND` × 3 |
| Members | `drive=Drive_low`, `drive=Drive_mid`, `drive=Drive_high`, `mood=Mood_low`, `mood=Mood_mid`, `mood=Mood_high`, `stamina=Stamina_low`, `stamina=Stamina_mid`, `stamina=Stamina_high`, `closeness=Intimacy_low`, `closeness=Intimacy_mid`, `closeness=Intimacy_high`, `mind=Instinct vs Intellect_low`, `mind=Instinct vs Intellect_mid`, `mind=Instinct vs Intellect_high` |
| Basis | The grain of a written line for a day measure: four level measures by low, middle, high, and the thread by its three stands. |
| Proof of the count | src/engine/dayMetrics.js · dayMetrics:95. Engine: main run: 25 of 25 measure by level cells met, so all 15 bands |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 1 of its 1 variable wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: Keyed by a computed outcome of a day (ruling 9). |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`MEASURES.day_line`](../../../../../by_variable/md/MEASURES.day_line.md) | planned | 30 | 0 | 30 | CBR-1 A | Day measure line (a line for each band, in two alternates) |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`MEASURES.day_line`](../../../../../by_variable/md/MEASURES.day_line.md) | Day measure line (a line for each band, in two alternates) | text.reading | DAY_MEASURE·BAND × 15 | 1 | 2 | 30 | 0 | 30 | planned | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/day_measure_bands.json`, key `line` | almanac.day.cond.measures |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`MEASURES.day_line`](../../../../../by_variable/md/MEASURES.day_line.md) (text.reading, planned): Day measure line (a line for each band, in two alternates)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`MEASURES.day_line.template.json`](MEASURES.day_line.template.json) | [`MEASURES.day_line`](../../../../../by_variable/md/MEASURES.day_line.md) | `DAY_MEASURE_BAND` | 30 | 0 | 0 | 30 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DAY_MEASURE_BAND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
