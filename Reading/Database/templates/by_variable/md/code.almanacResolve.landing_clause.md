# `code.almanacResolve.landing_clause`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.almanacResolve.landing_clause` |
| Name | Landing clause of a period (the sentence frame) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | 1 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `landing_clause`. Also in: components/dashboard/almanac/almanacResolve.js:88 clause (landing: the one frame. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | One sentence frame: {The day's} {ground element} {verb} the {seat element} in your {gate name}, which stands for {gate life}. Slots: the period, two element names (code.archetypeSchema.ELEMENTS), the verb (code.chaptersResolve.LAND_VERB), the gate name and the life of the gate (code.positions.GATES). Drawn by Workings for Advisor only (AlmanacViews.jsx:384). B26 S4 (8 December 2026): the words moved into the station, read from the code: 1 unit, in TEMPLATED/tpl_almanac.json candidates.landing_clause, a key of its own beside units. Every code place that still holds them: source.also. The app still reads the code there until the B26 batch of its screen switches it to the content file, so the words are locked in the station (read-only in the md twin, lock_base). The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/almanac/almanacResolve.js (landing · clause (line 86)). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.work.land`: Landing clause - code.almanacResolve.landing_clause - TEMPLATED × 1 (text.template, from advisor, NOT_IN_STATION)
- `almanac.month.sits.work.land`: Landing clause - code.almanacResolve.landing_clause - TEMPLATED × 1 (text.template, from advisor, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_almanac.md`](../../by_axis/md/TEMPLATED/tpl_almanac.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
