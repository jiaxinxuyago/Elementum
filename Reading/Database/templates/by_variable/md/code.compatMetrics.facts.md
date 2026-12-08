# `code.compatMetrics.facts`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.compatMetrics.facts` |
| Name | The facts behind a pair measure |
| Type | text.template |
| Axis and count | PAIR_MEASURE × 7 |
| Axis | `PAIR_MEASURE`: The seven pair measures (pair) |
| Forms | 8 (`PART`) |
| Alternates | 1 |
| Units | 35. 35 frames of 56 cells: the station holds the sentence frames with their fill-ins, not the 53 sentences the audit of 2026-12-03 counted over 1,797 pairs. Chemistry 5, Comfort 5, Trust 4, Growth 5, Lasting 8, Who gives 3, Who leads 5. |
| Written | 35 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, key `facts`. Also in: engine/compatMetrics.js:65 SEAT (Year, Month and Day in tie_year, tie_month and tie_day. The app reads this code copy until its B26 batch switches the screen.). engine/compatMetrics.js:80 tieFact (tie_year, tie_month, tie_day). engine/compatMetrics.js:112 easeFacts (comfort). engine/compatMetrics.js:117 teamFacts (growth). engine/compatMetrics.js:123 sparkFacts (chemistry). engine/compatMetrics.js:127 closeFacts (trust). engine/compatMetrics.js:136 stayFacts (lasting). engine/compatMetrics.js:162 facts (gives). engine/compatMetrics.js:152 leadFacts (leads) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PAIR_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: PAIR_MEASURE: Its home is two charts at once. |
| Notes | Units 53: the audit of 2026-12-03 counted 53 distinct sentences over 1,797 pairs. Not recounted here. B26 S6 (8 December 2026): the words moved into the station file beside the card of PAIR_MEASURE (owner Q34), read from the code by script, never retyped. Forms 8 (PART), units 35, see units_reason. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/compatMetrics.js, compatMetrics · bars[].facts. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `compat.meas.behind`: Facts each measure was read from - code.compatMetrics.facts - PAIR_MEASURE × 7 (text.template, from advisor, NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN, NOT_IN_STATION)
- `compat.meas.measure`: Measure: its line - code.compatMetrics.facts - PAIR_MEASURE × 7 (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN, NOT_IN_STATION). When: today: the first fact of the measure that speaks of the two lives and not of the system (plainFact, CompatB1.jsx:90). A level only

## Members of PAIR_MEASURE × 7

One row a member.

| Member | Name | State |
|---|---|---|
| `chemistry` | Chemistry | written |
| `comfort` | Comfort | written |
| `trust` | Trust | written |
| `growth` | Growth | written |
| `lasting` | Lasting | written |
| `gives` | Who gives | written |
| `leads` | Who leads | written |
