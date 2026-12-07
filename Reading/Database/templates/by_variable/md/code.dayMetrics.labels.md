# `code.dayMetrics.labels`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.dayMetrics.labels` |
| Name | Name of a day measure (Drive, Mood, Stamina, Intimacy, Instinct vs Intellect) and the two ends of the thread |
| Type | text.vocab |
| Axis and count | DAY_MEASURE × 5 |
| Axis | `DAY_MEASURE`: The five day measures (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 7. 7 of 10: five names and the two ends of the one thread. |
| Written | 7 |
| Missing | 0 |
| Status | live |
| Lives today | engine: `src/engine/dayMetrics.js`, `dayMetrics · bars[].label and ends` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DAY_MEASURE: A measure of a day against the chart, not a standing class of the chart.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Units as counted: 5 names and the 2 ends of the one thread. Owner ruling AD4 named the five. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "Your condition": headline - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slots: the measure that runs highest and the one that runs lowest
- `almanac.day.cond.measures`: Measure: name - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.day.cond.measures`: Measure: where it stands, in words - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slot: the end the thread leans to
- `almanac.day.cond.open`: Headline of the condition - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slots: the measure that runs highest and the one that runs lowest

## Members of DAY_MEASURE × 5

One row a member.

| Member | Name | State |
|---|---|---|
| `drive` | Drive | written |
| `mood` | Mood | written |
| `stamina` | Stamina | written |
| `closeness` | Intimacy | written |
| `mind` | Instinct vs Intellect | written |
<!-- view seal 3f10a22d2857 3ae0e3b08814e3b05da0e3b02cb2e3b08c8341999afb91a4e2305175195421a3574d2d0feeb48d4d4c7830a33c7f18b4ce5ae3b0ecafe3b007d7e3b03ca3a452bf5eed6fe3b0e26fe3b0e3dae3b0c62c23cc91905f07ae73a4048467e3b0 -->
