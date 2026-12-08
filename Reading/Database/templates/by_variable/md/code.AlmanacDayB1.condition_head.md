# `code.AlmanacDayB1.condition_head`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacDayB1.condition_head` |
| Name | Headline of the day condition (which measure runs highest and which lowest) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `condition_head`. Also in: components/dashboard/almanac/AlmanacDayB1.jsx:311 (the lead of the condition page: top_low, even. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacDayB1.jsx:371 (the head of the condition tile: top_low, even) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Slots: two day measure names (code.dayMetrics.labels). Two frames. B26 S4 (8 December 2026): the words moved into the station, read from the code: 2 units, each a form (even, top_low), in TEMPLATED/tpl_almanac.json candidates.condition_head, a key of its own beside units. Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base). The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/almanac/AlmanacDayB1.jsx (the headline of the condition tile and page). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "Your condition": headline - code.AlmanacDayB1.condition_head - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `almanac.day.cond.open`: Headline of the condition - code.AlmanacDayB1.condition_head - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_almanac.md`](../../by_axis/md/TEMPLATED/tpl_almanac.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
