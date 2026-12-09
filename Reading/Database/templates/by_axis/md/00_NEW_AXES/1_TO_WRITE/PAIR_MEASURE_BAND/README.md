# NEW AXIS, CONTENT TO WRITE · PAIR_MEASURE·BAND × 21: Pair measure by band

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `PAIR_MEASURE_BAND`, shown as PAIR_MEASURE·BAND |
| Name | Pair measure by band |
| Kind | pair |
| Count | 21 |
| Made of | `PAIR_MEASURE` × 7, `LEVEL_BAND` × 3 |
| Members | `chemistry=Chemistry_low`, `chemistry=Chemistry_mid`, `chemistry=Chemistry_high`, `comfort=Comfort_low`, `comfort=Comfort_mid`, `comfort=Comfort_high`, `trust=Trust_low`, `trust=Trust_mid`, `trust=Trust_high`, `growth=Growth_low`, `growth=Growth_mid`, `growth=Growth_high`, `lasting=Lasting_low`, `lasting=Lasting_mid`, `lasting=Lasting_high`, `gives=Who gives_low`, `gives=Who gives_mid`, `gives=Who gives_high`, `leads=Who leads_low`, `leads=Who leads_mid`, `leads=Who leads_high` |
| Basis | The grain of a written line for a pair measure: five level measures by low, middle, high, and two threads by their three stands. |
| Proof of the count | src/engine/compatMetrics.js · compatMetrics:97. Engine: main run: 35 of 35 measure by level cells met, so all 21 bands |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 1 of its 1 variable wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: Keyed by a computed outcome of two charts (rulings 8 and 9). |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`MEASURES.pair_line`](../../../../../by_variable/md/MEASURES.pair_line.md) | planned | 21 | 0 | 21 | CBR-1 A | Pair measure line (a line for each band or stand) |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`MEASURES.pair_line`](../../../../../by_variable/md/MEASURES.pair_line.md) | Pair measure line (a line for each band or stand) | text.reading | PAIR_MEASURE·BAND × 21 | 1 | 1 | 21 | 0 | 21 | planned | station: `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE_BAND/pair_measure_bands.json`, key `line` | compat.meas.measure |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`MEASURES.pair_line`](../../../../../by_variable/md/MEASURES.pair_line.md) (text.reading, planned): Pair measure line (a line for each band or stand)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`MEASURES.pair_line.template.json`](MEASURES.pair_line.template.json) | [`MEASURES.pair_line`](../../../../../by_variable/md/MEASURES.pair_line.md) | `PAIR_MEASURE_BAND` | 21 | 0 | 0 | 21 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/PAIR_MEASURE_BAND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
