# `code.AlmanacMonthB1.landHead`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacMonthB1.landHead` |
| Name | Headline of where the month lands (the one or two parts of life that carry the most weight) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 4 (`PART`) |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `land_head` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Slots: one or two names of parts of life, out of the six the month measures (SIX, line 39). B26 S4 (8 December 2026): the words moved into the station, read from the code: 3 units, each a form (none, one, pair), in TEMPLATED/tpl_almanac.json candidates.land_head, a key of its own beside units. Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base). The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/almanac/AlmanacMonthB1.jsx (landHead). B26 G3 (9 December 2026): the Almanac pages read the words from the content file (almanacWords.js). No code copy is left, so the lock is off. B26 G3 (9 December 2026), the J list: the tail of the month tile label (aria_tail), read from AlmanacMonthB1.jsx by script, is in the station under candidates.land_head.aria_tail. The page reads it from the content file. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.month`: Tile "Where it lands": headline - code.AlmanacMonthB1.landHead - TEMPLATED × 1 (text.template, from free)
- `almanac.month.lands.open`: Headline of where the month lands - code.AlmanacMonthB1.landHead - TEMPLATED × 1 (text.template, from free)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_almanac.md`](../../by_axis/md/TEMPLATED/tpl_almanac.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
