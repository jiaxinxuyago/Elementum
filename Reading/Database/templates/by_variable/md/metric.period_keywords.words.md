# `metric.period_keywords.words`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.period_keywords.words` |
| Name | The keywords of a day, a month, a year |
| Type | metric |
| Axis and count | PERIOD × 3 |
| Axis | `PERIOD`: Day, month, year (calendar) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | two or three words from the ten trait names and five function names |
| Lives today | engine: `src/engine/functionMetrics.js`, `periodKeywords` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PERIOD: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: PERIOD: A calendar horizon, not a chart class. Where one archetype is written for a day and for a month, it is a form. |
| Notes | MET4 A: the reader's own bar names, never written by hand. The words come from FUNCTION_METRICS.bars and the function names. One set of two or three words a period (a day, a month, a year). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Header: three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the two or three words
- `almanac.hub`: Day tile: three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the two or three words
- `almanac.hub`: Month tile: three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the two or three words
- `almanac.hub`: Year tile: three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the two or three words
- `almanac.month`: Header: three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the two or three words
- `almanac.year`: Energy tile: three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the words
- `almanac.year.energy.open`: Three keywords - metric.period_keywords.words - PERIOD × 3 (metric, from free, NEW_AXIS, SPECIAL_FAMILY). When: the rule that picks the words

## Members of PERIOD × 3

One row a member.

| Member | State |
|---|---|
| `day` | computed by the engine, never written |
| `month` | computed by the engine, never written |
| `year` | computed by the engine, never written |
