# `tpl_year · lived.lunar`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_year · lived.lunar` |
| Name | Lunar year line, lived form |
| Type | text.template |
| Axis and count | LUNAR_SIDE × 2 |
| Axis | `LUNAR_SIDE`: Lunar New Year before or after 立春 (calendar) |
| Forms | 1 |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_year.json`, key `units["lived.lunar.after"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: LUNAR_SIDE: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: LUNAR_SIDE: A calendar fact of the year. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.zodiac.open`: Lunar year line - tpl_year · lived.lunar - LUNAR_SIDE × 2 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY). When: for the year before, read in the past tense (Seeker and Advisor)

## Members of LUNAR_SIDE × 2

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `after` | written |   | `lived.lunar.after` | {name} began at the start of spring, {start}. Lunar New Year followed on {lny}. |
| `before` | written |   | `lived.lunar.before` | {name} began at the start of spring, {start}. Lunar New Year came first, on {lny}. |
