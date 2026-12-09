# NEW AXIS, CONTENT TO WRITE · DOMAIN_MEASURE·BAND × 9: Domain measure by band

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `DOMAIN_MEASURE_BAND`, shown as DOMAIN_MEASURE·BAND |
| Name | Domain measure by band |
| Kind | computed |
| Count | 9 |
| Made of | `DOMAIN_MEASURE` × 3, `LEVEL_BAND` × 3 |
| Members | `weight=Weight_low`, `weight=Weight_mid`, `weight=Weight_high`, `year=This year_low`, `year=This year_mid`, `year=This year_high`, `effort=How it comes_low`, `effort=How it comes_mid`, `effort=How it comes_high` |
| Basis | The grain of a written line for a measure of a part of life: three measures by three bands. |
| Proof of the count | src/components/journey/JourneyStage.jsx · domMeasure:605. Engine: main run: weight met at 1 to 5, how it comes at 1 to 5 and not shown |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 1 of its 1 variable wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: Keyed by a computed outcome (ruling 9). |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`MEASURES.domain_line`](../../../../../by_variable/md/MEASURES.domain_line.md) | planned | 9 | 0 | 9 | CBR-1 A | Domain measure line (a line for each band) |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`MEASURES.domain_line`](../../../../../by_variable/md/MEASURES.domain_line.md) | Domain measure line (a line for each band) | text.reading | DOMAIN_MEASURE·BAND × 9 | 1 | 1 | 9 | 0 | 9 | planned | station: `00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/domain_measure_bands.json`, key `line` | guidance.domain.open |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`MEASURES.domain_line`](../../../../../by_variable/md/MEASURES.domain_line.md) (text.reading, planned): Domain measure line (a line for each band)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`MEASURES.domain_line.template.json`](MEASURES.domain_line.template.json) | [`MEASURES.domain_line`](../../../../../by_variable/md/MEASURES.domain_line.md) | `DOMAIN_MEASURE_BAND` | 9 | 0 | 0 | 9 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DOMAIN_MEASURE_BAND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
