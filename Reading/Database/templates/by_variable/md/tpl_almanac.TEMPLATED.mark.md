# `tpl_almanac · TEMPLATED · mark`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · TEMPLATED · mark` |
| Name | Mark line (a new month, year, birthday, gate) |
| Type | text.reading |
| Axis and count | MARK × 5 (4 to write) |
| Axis | `MARK`: The marks of a reader's calendar (computed) |
| To write | 4 of 5 members. Left out: decade. A new decade falls on the birthday and the birthday mark leads. |
| Forms | 1 |
| Alternates | 1 |
| Units | 4. Units 4, not 5: a new decade falls on the birthday and the birthday mark leads, so mark.decade is written and never met. |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · mark.birthday"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: MARK: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: MARK: A calendar event of one reader. |
| Notes | Units 4, not 5: a new decade falls on the birthday and the birthday mark leads, so mark.decade is written and never met. To write: 4 of 5. Left out: decade. A new decade falls on the birthday and the birthday mark leads. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · mark - MARK × 5 (4 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: a calendar mark leads: a new month, a new year, the birthday, a new gate
- `almanac.day.sits.open`: Day reading: what leads the day - tpl_almanac · TEMPLATED · mark - MARK × 5 (4 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: a calendar mark leads: a new month, a new year, the birthday, a new gate

## Members of MARK × 5

One row a member. The text is read from the station file `TEMPLATED/tpl_almanac.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `year` | written |   | `TEMPLATED tpl_almanac · mark.year` | A new year in your chart begins today, and its energy runs until next February. You notice the change in pace before you put a name to it. |
| `month` | written |   | `TEMPLATED tpl_almanac · mark.month` | A new month in your chart starts today, under a different energy. In the first days you notice which of your habits still fit. |
| `birthday` | written |   | `TEMPLATED tpl_almanac · mark.birthday` | Today starts your next year of age. You carry the last one into it, what it taught you and what it cost. |
| `gate` | written |   | `TEMPLATED tpl_almanac · mark.gate` | One stretch of your life gives way to the next in this season. You bring the years behind you into it, and a fresh side of yourself comes forward. |
| `decade` | written |   | `TEMPLATED tpl_almanac · mark.decade` | Around this part of the year you enter a new ten-year cycle of your life. You see each year inside it against this new backdrop. |
