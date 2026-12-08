# `code.CompatB1.measuresHead`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.CompatB1.measuresHead` |
| Name | Headline of the pair measures (who gives, who leads, which measure runs highest) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 8 (`PART`) |
| Alternates | 1 |
| Units | 8 |
| Written | 8 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_compat.json`, key `measures_head`. Also in: components/dashboard/tabs/CompatB1.jsx:78 measuresHead (highest, top_low, even, even_between. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/tabs/CompatB1.jsx:74 FORM (the give more and lead words of you_give, they_give, you_lead, they_lead). components/dashboard/tabs/CompatB1.jsx:75 say (the You and They words of you_give, they_give, you_lead, they_lead) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Slots: pair measure names (code.compatMetrics.labels). Six frames, picked by how the two threads lean. B26 S4 (8 December 2026): the words moved into the station, read from the code: 8 units, each a form (even, even_between, highest, they_give, they_lead, top_low, you_give, you_lead), in TEMPLATED/tpl_compat.json candidates.measures_head, a key of its own beside units. Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base). The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/tabs/CompatB1.jsx (measuresHead, say, FORM). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `compat.meas.open`: Headline of the measures - code.CompatB1.measuresHead - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `compat.reveal`: Tile "How you two measure": headline - code.CompatB1.measuresHead - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_compat.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_compat.md`](../../by_axis/md/TEMPLATED/tpl_compat.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
