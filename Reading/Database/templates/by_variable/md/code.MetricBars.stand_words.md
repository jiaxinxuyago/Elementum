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
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/journey/MetricBars.jsx`, the stand line. Also in: components/dashboard/almanac/AlmanacDayB1.jsx:194 (stand). components/dashboard/tabs/CompatB1.jsx:72 (stand, with WHERE for a thread) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: LEVEL: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: LEVEL: A computed outcome: the level a measure takes for this chart, this day or this pair.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | A sentence built from the level or the end a thread leans to. The same sentence pattern is typed in three files. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy.fn.measures`: Measure: where you stand, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.day.cond.measures`: Measure: where it stands, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `compat.meas.measure`: Measure: where the two stand, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION). When: a level: "{level} of 5"

## Members of LEVEL × 5

One row a member.

| Member | State |
|---|---|
| `1` | written |
| `2` | written |
| `3` | written |
| `4` | written |
| `5` | written |
