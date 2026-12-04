# `code.AlmanacViews.energy_row`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacViews.energy_row` |
| Name | Energy row of a period (the element, the element under it, the function, and what the reader does with it) |
| Type | text.template |
| Axis and count | POLE × 3 |
| Axis | `POLE`: Grow, release, keep (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/dashboard/almanac/AlmanacViews.jsx`, Workings · the two rows |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: POLE: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Slots: element names and function names. Three phrases, one a pole: grow, release, keep. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.energy`: Energy rows: element names - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NEW_AXIS, NOT_IN_STATION)
- `almanac.day.sits.work.energy`: Energy rows: function and what the reader does with it - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NEW_AXIS, NOT_IN_STATION)
- `almanac.month.sits.work.energy`: Energy rows: element names - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NEW_AXIS, NOT_IN_STATION)
- `almanac.month.sits.work.energy`: Energy rows: function and what the reader does with it - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NEW_AXIS, NOT_IN_STATION)

## Members of POLE × 3

One row a member.

| Member | State |
|---|---|
| `grow` | written |
| `release` | written |
| `keep` | written |
