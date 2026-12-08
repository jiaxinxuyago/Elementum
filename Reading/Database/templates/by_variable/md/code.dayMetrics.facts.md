# `code.dayMetrics.facts`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.dayMetrics.facts` |
| Name | The facts behind a day measure (Advisor) |
| Type | text.template |
| Axis and count | DAY_MEASURE × 5 |
| Axis | `DAY_MEASURE`: The five day measures (primitive) |
| Forms | 8 (`PART`) |
| Alternates | 1 |
| Units | 34. 34 frames of 40 cells: the station holds the sentence frames with their fill-ins, not the 142 sentences the audit of 2026-12-03 counted over 2,000 days. Drive 6, Mood 6, Stamina 8, Intimacy 6, Instinct vs Intellect 8. |
| Written | 34 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, key `facts`. Also in: engine/dayMetrics.js:64 SEAT (Day and Month in tie_day and tie_month. The app reads this code copy until its B26 batch switches the screen.). engine/dayMetrics.js:89 tieFact (tie_day, tie_month). engine/dayMetrics.js:108 liftFact (lift_grows, lift_weighs, lift_even). engine/dayMetrics.js:109 godFact (god, and the head of god_rests, god_draws, god_leaves, god_measured, god_quick). engine/dayMetrics.js:113 driveFacts (drive). engine/dayMetrics.js:118 moodFacts (mood). engine/dayMetrics.js:124 staminaFacts (stamina). engine/dayMetrics.js:131 closeFacts (closeness). engine/dayMetrics.js:146 mindFacts (mind) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: DAY_MEASURE: A measure of a day against the chart, not a standing class of the chart. |
| Notes | Units 142: the audit of 2026-12-03 counted 142 distinct sentences over 2,000 days. Sentence frames filled from the day and the chart. Not recounted here. B26 S6 (8 December 2026): the words moved into the station file beside the card of DAY_MEASURE (owner Q34), read from the code by script, never retyped. Forms 8 (PART), units 34, see units_reason. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/dayMetrics.js, dayMetrics · bars[].facts. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.cond.why.1`: Facts each measure was read from - code.dayMetrics.facts - DAY_MEASURE × 5 (text.template, from advisor, NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN, NOT_IN_STATION)
- `almanac.day.cond.why.2`: Facts each measure was read from - code.dayMetrics.facts - DAY_MEASURE × 5 (text.template, from advisor, NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN, NOT_IN_STATION)

## Members of DAY_MEASURE × 5

One row a member.

| Member | Name | State |
|---|---|---|
| `drive` | Drive | written |
| `mood` | Mood | written |
| `stamina` | Stamina | written |
| `closeness` | Intimacy | written |
| `mind` | Instinct vs Intellect | written |
