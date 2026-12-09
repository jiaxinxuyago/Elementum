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
| Lives today | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, key `labels` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DAY_MEASURE: A measure of a day against the chart, not a standing class of the chart. |
| Notes | Units as counted: 5 names and the 2 ends of the one thread. Owner ruling AD4 named the five. B26 S6 (8 December 2026): the words moved into the station file beside the card of DAY_MEASURE (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: engine: engine/dayMetrics.js, dayMetrics · bars[].label and ends. B26 G4 (9 December 2026): engine/dayMetrics.js reads it from the content file through the door of the dev only part (readingContentDev.js), inside dayMetrics() only: its one reader in the app is the day page of the design pass (AlmanacDayB1.jsx), which the live build drops, so the live build holds neither the call nor the part. The keys of the five measures stay in the engine. No code copy is left, so the lock is off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "Your condition": headline - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY). When: slots: the measure that runs highest and the one that runs lowest
- `almanac.day.cond.measures`: Measure: name - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day.cond.measures`: Measure: where it stands, in words - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY). When: slot: the end the thread leans to
- `almanac.day.cond.open`: Headline of the condition - code.dayMetrics.labels - DAY_MEASURE × 5 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY). When: slots: the measure that runs highest and the one that runs lowest

## Members of DAY_MEASURE × 5

One row a member.

| Member | Name | State |
|---|---|---|
| `drive` | Drive | written |
| `mood` | Mood | written |
| `stamina` | Stamina | written |
| `closeness` | Intimacy | written |
| `mind` | Instinct vs Intellect | written |
