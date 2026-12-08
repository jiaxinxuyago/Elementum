# `code.compatMetrics.labels`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.compatMetrics.labels` |
| Name | Name of a pair measure (Chemistry, Comfort, Trust, Growth, Lasting, Who gives, Who leads) and the two ends of a thread |
| Type | text.vocab |
| Axis and count | PAIR_MEASURE × 7 |
| Axis | `PAIR_MEASURE`: The seven pair measures (pair) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 11. 11 of 14: seven names, and the two ends of each of the two threads (Who gives and Who leads each hold You and Them, as the engine gives each bar its own ends). |
| Written | 11 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, key `labels`. Also in: engine/compatMetrics.js:156 bars (the label of each measure, and the ends of gives and leads at lines 162 and 163. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PAIR_MEASURE: No folder in the station and no name in REA_01. To write: 1 of its 5 variables wait for content a ruling asks for (CBR-1 A).<br>`SPECIAL_FAMILY`: PAIR_MEASURE: Its home is two charts at once. |
| Notes | Units as counted: 7 names and the 2 ends of a thread. Owner ruling CM3 named the seven. B26 S6 (8 December 2026): the words moved into the station file beside the card of PAIR_MEASURE (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: engine: engine/compatMetrics.js, compatMetrics · bars[].label and ends. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `compat.meas.measure`: Measure: name - code.compatMetrics.labels - PAIR_MEASURE × 7 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `compat.meas.open`: Headline of the measures - code.compatMetrics.labels - PAIR_MEASURE × 7 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slots: the measure that runs highest and the one that runs lowest
- `compat.reveal`: Tile "How you two measure": headline - code.compatMetrics.labels - PAIR_MEASURE × 7 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: slots: the measure that runs highest and the one that runs lowest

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
