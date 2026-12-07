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
| Lives today | not in the station yet (to be written) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_MEASURE_BAND: No folder in the station and no name in REA_01. To write: 1 of its 1 variable wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DAY_MEASURE_BAND: Keyed by a computed outcome of a day (ruling 9). |
| Notes | CBR-1 A: 30 new lines. They wait for the methods tests and the BaZi reader's check of the day rules (MMR-2 A). |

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
<!-- view seal fb9cbcb4db13 af88e3b08814e3b05da0e3b02cb2e3b08c834199b568244c5934e5dca86e0ad39a99e8aa3b1241c7f0a6142494053c7f550b57afe3b0ecafe3b007d7e3b085ba52bee3b0ba01e3b0e3dae3b0479c419901a738309d8a593473aba331b51d07f5d5b3bbb7eee7c847ade9f3074f07e3b0 -->
