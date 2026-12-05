# `tpl_year · closing`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_year · closing` |
| Name | Year closing line |
| Type | text.reading |
| Axis and count | POLE × 3, each year sign |
| Axis | `POLE`: Grow, release, keep (primitive) |
| Each year sign | Written again for each sign of `JIAZI` × 60. Signs written: 丙午, 丁未 (2). By 4 February 2027 the lived form of 丙午 and the Fire Goat painting. By 1 July 2027 the year after, 戊申 (rulings 24 and 37). The next sign due is 戊申: 3 to write, each with an empty slot in the placeholder template. |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 for one year sign |
| Written | 6 over 2 year signs |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_year.json`, key `units["closing.丁未.even"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: POLE: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. Written again for each year sign (JIAZI): No folder in the station and no name in REA_01. To write: 3 of its 17 variables wait for content a ruling asks for (ASR-3 A, ruling 24).<br>`SPECIAL_FAMILY`: JIAZI: A calendar class, not a chart class: one sign is due each year, and three are written (乙巳 lived, 丙午, 丁未). Due next (ruling 37): by 4 February 2027 the Fire Horse year 丙午 in its lived form and the Fire Goat painting. By 1 July 2027 the Earth Monkey year 戊申, which the year switch offers from that day. Until each is written a Seeker or Advisor who picks that year meets the older year layout. |
| Notes | Written for 丙午 and 丁未. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.energy.close`: Closing line - tpl_year · closing - POLE × 3, each year sign (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: for this year and the year after

## Members of POLE × 3

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Year sign | Form | Station key | Text |
|---|---|---|---|---|---|
| `grow` | written | 丁未 |   | `closing.丁未.grow` | I will tend what warms me and let it grow slowly. |
| `grow` | written | 丙午 |   | `closing.丙午.grow` | You are allowed to take all the warmth this year offers you. |
| `release` | written | 丁未 |   | `closing.丁未.release` | You are allowed to bank the embers and go to bed. |
| `release` | written | 丙午 |   | `closing.丙午.release` | I will set down what burns me and keep what warms me. |
| `keep` | written | 丁未 |   | `closing.丁未.even` | You are allowed to keep an ordinary flame and call it enough. |
| `keep` | written | 丙午 |   | `closing.丙午.even` | You are allowed to enjoy a steady year without earning it twice. |
