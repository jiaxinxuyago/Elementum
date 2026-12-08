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
| Units | 5. 5: one phrase a pole (3), and the two heads of the row, which no pole keys (row.over when the ground matches, row.under for the ground row). |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/POLE/poles.json`, key `energy_row`. Also in: components/dashboard/almanac/AlmanacViews.jsx:279 (grow, release and keep, in the energy card. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacViews.jsx:382 (grow, release and keep, in the Workings). components/dashboard/almanac/AlmanacViews.jsx:279 (row.over, in the energy card). components/dashboard/almanac/AlmanacViews.jsx:382 (row.over, in the Workings). components/dashboard/almanac/AlmanacViews.jsx:280 (row.under, in the energy card). components/dashboard/almanac/AlmanacViews.jsx:383 (row.under, in the Workings) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Slots: element names and function names. Three phrases, one a pole: grow, release, keep. B26 S7 (8 December 2026): the words moved into the station file beside the card of POLE (owner Q34), read from the code by script, never retyped. Forms 1, units 5 (the map counted forms 1, units 3): each spelling the code types is a unit of its own, see units_reason. Members beside the axis: row (members_beside_axis). Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/almanac/AlmanacViews.jsx, Workings · the two rows. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.energy`: Energy rows: element names - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NOT_IN_STATION)
- `almanac.day.sits.work.energy`: Energy rows: function and what the reader does with it - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NOT_IN_STATION)
- `almanac.month.sits.work.energy`: Energy rows: element names - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NOT_IN_STATION)
- `almanac.month.sits.work.energy`: Energy rows: function and what the reader does with it - code.AlmanacViews.energy_row - POLE × 3 (text.template, from advisor, NOT_IN_STATION)

## Members of POLE × 3

One row a member.

| Member | State |
|---|---|
| `grow` | written |
| `release` | written |
| `keep` | written |
