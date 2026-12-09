# NEW AXIS, CONTENT TO WRITE · DOMAIN_MEASURE × 3: The three measures of a part of life

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `DOMAIN_MEASURE`, shown as DOMAIN_MEASURE |
| Name | The three measures of a part of life |
| Kind | primitive |
| Count | 3 |
| Made of | `DOMAIN` × 8 |
| Members | `weight` Weight, `year` This year, `effort` How it comes |
| Basis | Three measures of one part of life: its weight (how many seats rule it), this year, and how it comes (the share of its seats held by energies to grow). |
| Proof of the count | src/components/journey/JourneyStage.jsx · domMeasure:605. read from the function body, not a constant |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 1 of its 2 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: Read from a function body, and one member is a reading of the year in progress. |
| Part of | `DOMAIN_MEASURE_BAND` |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`MEASURES.domain_ask`](../../../../../by_variable/md/MEASURES.domain_ask.md) | planned | 3 | 0 | 3 | CBR-1 A | Domain measure ask line (what the measure measures) |

## Variables homed here (2)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`MEASURES.domain_ask`](../../../../../by_variable/md/MEASURES.domain_ask.md) | Domain measure ask line (what the measure measures) | text.reading | DOMAIN_MEASURE × 3 | 1 | 1 | 3 | 0 | 3 | planned | station: `00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE/domain_measures.json`, key `ask` | guidance.domain.open |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.domain_measure.level`](../../../../../by_variable/md/metric.domain_measure.level.md) | Domain measure: weight, this year, how it comes | metric | DOMAIN_MEASURE × 3 | 1 | 1 | 3 | computed |   | live | code: `src/components/journey/JourneyStage.jsx`, domMeasure | guidance.domain.open |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.domain_measure.level`](../../../../../by_variable/md/metric.domain_measure.level.md) (metric, live): Domain measure: weight, this year, how it comes
- [`MEASURES.domain_ask`](../../../../../by_variable/md/MEASURES.domain_ask.md) (text.reading, planned): Domain measure ask line (what the measure measures)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.domain_measure.level.template.json`](metric.domain_measure.level.template.json) | [`metric.domain_measure.level`](../../../../../by_variable/md/metric.domain_measure.level.md) | `DOMAIN_MEASURE` | 3 | 0 | 3 | 0 | 0 |
| [`MEASURES.domain_ask.template.json`](MEASURES.domain_ask.template.json) | [`MEASURES.domain_ask`](../../../../../by_variable/md/MEASURES.domain_ask.md) | `DOMAIN_MEASURE` | 3 | 0 | 0 | 3 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DOMAIN_MEASURE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
