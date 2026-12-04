# `tpl_now_line · volume_clause`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_now_line · volume_clause` |
| Name | Now line clause (the amount) |
| Type | text.reading |
| Axis and count | VOLUME × 5 |
| Axis | `VOLUME`: How much of an energy (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_now_line.json`, key `volume_clause` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: VOLUME: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.energies`: Energy row: why line - tpl_now_line · volume_clause - VOLUME × 5 (text.reading, from free, NEW_AXIS). When: joined with ", and": by amount

## Members of VOLUME × 5

One row a member. The text is read from the station file `TEMPLATED/tpl_now_line.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `absent` | written |   | `volume_clause.absent` | you have none of it |
| `thin` | written |   | `volume_clause.thin` | you have very little of it |
| `present` | written |   | `volume_clause.present` | you have a fair share of it |
| `abundant` | written |   | `volume_clause.abundant` | you have plenty of it |
| `dominant` | written |   | `volume_clause.dominant` | you have more of it than of any other energy |
