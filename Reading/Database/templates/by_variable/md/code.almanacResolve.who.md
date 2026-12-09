# `code.almanacResolve.who`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.almanacResolve.who` |
| Name | Whose energy lands (The day's, The month's, The year's) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `landing_period` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Three words, one a period: the {Period} of the landing clause (code.almanacResolve.landing_clause). B26 G3 (9 December 2026), the J list: found by the S4 check as words the map never counted. Read from almanacResolve.js (landing, who) by script, never retyped: 3 units, each a form (day, month, year), in TEMPLATED/tpl_almanac.json candidates.landing_period, a key of its own beside units. The resolver reads them from the content file, so no code copy is left and the words are not locked. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.land`: Landing clause - code.almanacResolve.who - TEMPLATED × 1 (text.template, from advisor). When: slot: whose energy lands, by the period of the page
- `almanac.month.sits.work.land`: Landing clause - code.almanacResolve.who - TEMPLATED × 1 (text.template, from advisor). When: slot: whose energy lands, by the period of the page

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_almanac.md`](../../by_axis/md/TEMPLATED/tpl_almanac.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
