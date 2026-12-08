# `derived.true_solar_time`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `derived.true_solar_time` |
| Name | True solar time of the birth (the clock hour moved by the longitude) |
| Type | derived |
| Axis and count | no axis |
| Forms | 1 |
| Alternates | 1 |
| Units | 0 |
| Written | worked out |
| Status | live |
| Lives today | code: `src/components/dashboard/tabs/ProfileScreen.jsx`, line 67 to 74: tstStr |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | A free clock time. Never written. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile`: Birth data: date, time and true solar time - derived.true_solar_time - no axis (derived, from free, singleton). When: the True solar cell, when the place is known and off the standard meridian

## Members

No axis: a free number, date or fact. Nothing is written for it.
