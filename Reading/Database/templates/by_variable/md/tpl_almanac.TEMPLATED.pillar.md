# `tpl_almanac · TEMPLATED · pillar`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · TEMPLATED · pillar` |
| Name | Pillar day line (your day returns, your day turns over) |
| Type | text.reading |
| Axis and count | PILLAR_ECHO × 2 |
| Axis | `PILLAR_ECHO`: The reader's own day comes back (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · pillar.return"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PILLAR_ECHO: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: PILLAR_ECHO: Computed from a day against the chart. |
| Notes | The two pillar days: return (伏吟) and turned (反吟). The other ten leads of a day read other variables (land, mark, STAR · day). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · pillar - PILLAR_ECHO × 2 (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: the reader's own day returns or turns over
- `almanac.day.sits.open`: Day reading: what leads the day - tpl_almanac · TEMPLATED · pillar - PILLAR_ECHO × 2 (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: the reader's own day returns or turns over

## Members of PILLAR_ECHO × 2

One row a member. The text is read from the station file `TEMPLATED/tpl_almanac.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `return` 伏吟, the day pillar returns | written |   | `TEMPLATED tpl_almanac · pillar.return` | Today repeats the day you were born on in a sixty-day cycle, which happens six times a year. You take a second look at what you began two months back. |
| `turned` 反吟, the day pillar turned over | written |   | `TEMPLATED tpl_almanac · pillar.turned` | Today mirrors the day you were born on, turned against it. Something settled at home gets questioned, while you are the one who answers for it. |
