# `code.MetricBars.stand_words`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.MetricBars.stand_words` |
| Name | The stand of a measure in words (N of 5, Leans X, Between the two) |
| Type | text.template |
| Axis and count | LEVEL × 5 |
| Axis | `LEVEL`: The five levels of a measure (computed) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 10 |
| Written | 10 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/LEVEL/levels.json`, key `stand`. Also in: components/journey/MetricBars.jsx:67 (trait and style. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/tabs/CompatB1.jsx:72 stand (trait. A thread is said with WHERE) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: LEVEL: A computed outcome: the level a measure takes for this chart, this day or this pair. |
| Notes | A sentence built from the level or the end a thread leans to. The same sentence pattern is typed in three files. B26 S6 (8 December 2026): the words moved into the station file beside the card of LEVEL (owner Q34), read from the code by script, never retyped. Forms 2 (PART), units 10. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/journey/MetricBars.jsx, the stand line. B26 G3 (9 December 2026): the day page reads the words from the content file (almanacWords.js standWord). The energy page and the pair page still hold their copies. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy.fn.measures`: Measure: where you stand, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, SPECIAL_FAMILY)
- `almanac.day.cond.measures`: Measure: where it stands, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, SPECIAL_FAMILY)
- `compat.meas.measure`: Measure: where the two stand, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, SPECIAL_FAMILY). When: a level: "{level} of 5"

## Members of LEVEL × 5

One row a member.

| Member | State |
|---|---|
| `1` | written |
| `2` | written |
| `3` | written |
| `4` | written |
| `5` | written |
