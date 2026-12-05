# NEW AXIS, A PART OR A SET · LEVEL_BAND × 3: Low, middle, high

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, a part or a set.** No variable is keyed by it alone. It is a part of a compound or a set of outcomes a mark shows. It needs a name in the catalogue and nothing else. This folder holds only this card.

|   |   |
|---|---|
| Axis | `LEVEL_BAND`, shown as LEVEL_BAND |
| Name | Low, middle, high |
| Kind | computed |
| Count | 3 |
| Members | `low`, `mid`, `high` |
| Basis | The five levels folded to the three a line is written for: low (1, 2), middle (3), high (4, 5). |
| Proof of the count | src/content/metrics.js · FUNCTION_METRIC_SCALE:18. the constant has 4 keys. The 3 bands are its key bands. engine/functionMetrics.js bandOf returns one of the 3 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/3_PART_ONLY/LEVEL_BAND/` |
| Status | live |
| New axis tier | part_only: NEW, part or set |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. Part only: no variable is keyed by it alone. It is a part of FAMILY_LEVEL_BAND, FUNCTION_MEASURE_BAND, DAY_MEASURE_BAND, PAIR_MEASURE_BAND, DOMAIN_MEASURE_BAND.<br>`SPECIAL_FAMILY`: A computed outcome: the band a measure's level falls in. |
| Part of | `FAMILY_LEVEL_BAND`, `FUNCTION_MEASURE_BAND`, `DAY_MEASURE_BAND`, `PAIR_MEASURE_BAND`, `DOMAIN_MEASURE_BAND` |

## Variables homed here (0)

No variable is keyed by this class alone. It is a part of `FAMILY_LEVEL_BAND`, `FUNCTION_MEASURE_BAND`, `DAY_MEASURE_BAND`, `PAIR_MEASURE_BAND`, `DOMAIN_MEASURE_BAND`.

## New since the Beta 1 design (0)

None.

## Obsolete here (0)

None.

## Where this card goes next

A part or a set needs no station files. If a variable comes to be keyed by this class alone, its tier changes in `datamap/axes.json` and the next run moves this card.
