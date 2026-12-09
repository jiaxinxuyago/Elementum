# `MEASURES.domain_line`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `MEASURES.domain_line` |
| Name | Domain measure line (a line for each band) |
| Type | text.reading |
| Axis and count | DOMAIN_MEASURE·BAND × 9 |
| Axis | `DOMAIN_MEASURE_BAND`: Domain measure by band (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 9 |
| Written | 0 |
| Missing | 9 |
| Status | planned |
| Ruling | CBR-1 A |
| Lives today | station: `00_NEW_AXES/1_TO_WRITE/DOMAIN_MEASURE_BAND/domain_measure_bands.json`, key `line` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DOMAIN_MEASURE_BAND: No folder in the station and no name in REA_01. To write: 1 of its 1 variable wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DOMAIN_MEASURE_BAND: Keyed by a computed outcome (ruling 9). |
| Notes | CBR-1 A: 9 new lines. Today the page shows a cue word built in code. B32: its place in the station is candidates.line (one key a member). Every key is there and holds null, an empty place marked to write (owner Q32), and a line is written in the md twin (owner Q37). Nothing is written yet. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.open`: Measure line (planned) - MEASURES.domain_line - DOMAIN_MEASURE·BAND × 9 (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY)

## Members of DOMAIN_MEASURE·BAND × 9

One row a member.

| Member | State |
|---|---|
| `weight=Weight_low` | missing: to be written |
| `weight=Weight_mid` | missing: to be written |
| `weight=Weight_high` | missing: to be written |
| `year=This year_low` | missing: to be written |
| `year=This year_mid` | missing: to be written |
| `year=This year_high` | missing: to be written |
| `effort=How it comes_low` | missing: to be written |
| `effort=How it comes_mid` | missing: to be written |
| `effort=How it comes_high` | missing: to be written |
