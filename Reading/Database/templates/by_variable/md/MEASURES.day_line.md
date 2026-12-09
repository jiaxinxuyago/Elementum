# `MEASURES.day_line`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `MEASURES.day_line` |
| Name | Day measure line (a line for each band, in two alternates) |
| Type | text.reading |
| Axis and count | DAY_MEASURE·BAND × 15 |
| Axis | `DAY_MEASURE_BAND`: Day measure by band (computed) |
| Forms | 1 |
| Alternates | 2 |
| Units | 30 |
| Written | 0 |
| Missing | 30 |
| Status | planned |
| Ruling | CBR-1 A |
| Lives today | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE_BAND/day_measure_bands.json`, key `line` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_MEASURE_BAND: No folder in the station and no name in REA_01. To write: 1 of its 1 variable wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DAY_MEASURE_BAND: Keyed by a computed outcome of a day (ruling 9). |
| Notes | CBR-1 A: 30 new lines. They wait for the methods tests and the BaZi reader's check of the day rules (MMR-2 A). B32: its place in the station is candidates.line (one key a member, then the alternate a or b). Every key is there and holds null, an empty place marked to write (owner Q32), and a line is written in the md twin (owner Q37). Nothing is written yet. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.cond.measures`: Measure: its line (Drive) - MEASURES.day_line - DAY_MEASURE·BAND × 15 (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: planned (CBR-1 A): a line of its own for each band of each measure. Not written
- `almanac.day.cond.measures`: Measure: its line (Stamina, Intimacy, Instinct vs Intellect) - MEASURES.day_line - DAY_MEASURE·BAND × 15 (text.reading, from seeker, NEW_AXIS, SPECIAL_FAMILY). When: planned (CBR-1 A): a line of its own for each band of each measure. Not written

## Members of DAY_MEASURE·BAND × 15

One row a member.

| Member | State |
|---|---|
| `drive=Drive_low` | missing: to be written |
| `drive=Drive_mid` | missing: to be written |
| `drive=Drive_high` | missing: to be written |
| `mood=Mood_low` | missing: to be written |
| `mood=Mood_mid` | missing: to be written |
| `mood=Mood_high` | missing: to be written |
| `stamina=Stamina_low` | missing: to be written |
| `stamina=Stamina_mid` | missing: to be written |
| `stamina=Stamina_high` | missing: to be written |
| `closeness=Intimacy_low` | missing: to be written |
| `closeness=Intimacy_mid` | missing: to be written |
| `closeness=Intimacy_high` | missing: to be written |
| `mind=Instinct vs Intellect_low` | missing: to be written |
| `mind=Instinct vs Intellect_mid` | missing: to be written |
| `mind=Instinct vs Intellect_high` | missing: to be written |
