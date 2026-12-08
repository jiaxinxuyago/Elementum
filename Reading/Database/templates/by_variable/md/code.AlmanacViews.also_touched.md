# `code.AlmanacViews.also_touched`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacViews.also_touched` |
| Name | The line that names the other parts of life (Also touched, Quiet) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `also_touched`. Also in: components/dashboard/almanac/AlmanacViews.jsx:351 (TopAreas p.al-also: also, then quiet. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacViews.jsx:342 (TopAreas: all_quiet). components/dashboard/almanac/AlmanacMonthB1.jsx:141 (p.amb-rest: also, then quiet). components/dashboard/almanac/AlmanacYearB2.jsx:315 (p.yc-rest: quiet, then also) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Slots: names of parts of life (code.positions.DOMAIN_TAXONOMY). The census matched one row of it to tpl_year · title.domain, which is wrong (QA2 note 1). The frame Also touched and Quiet is typed in three files. B26 S4 (8 December 2026): the words moved into the station, read from the code: 3 units, each a form (all_quiet, also, quiet), in TEMPLATED/tpl_almanac.json candidates.also_touched, a key of its own beside units. Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base). The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/almanac/AlmanacViews.jsx (TopAreas · p.al-also), and components/dashboard/almanac/AlmanacMonthB1.jsx:141, components/dashboard/almanac/AlmanacYearB2.jsx:315. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.lands`: The other parts of life, named in a line - code.AlmanacViews.also_touched - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)
- `almanac.month.lands.domains`: The other parts of life, named in a line - code.AlmanacViews.also_touched - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)
- `almanac.year.measures.open`: Quiet and also touched line - code.AlmanacViews.also_touched - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION). When: the year page holds its own copy of the two frames, Quiet first: AlmanacYearB2.jsx:315

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_almanac.md`](../../by_axis/md/TEMPLATED/tpl_almanac.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
