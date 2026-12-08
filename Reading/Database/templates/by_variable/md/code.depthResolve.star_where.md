# `code.depthResolve.star_where`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.star_where` |
| Name | Where a star sits or when it comes (under its name) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 5 (`PART`) |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_stars.json`, key `star_where`. Also in: components/reading/depthResolve.js:106 gateWhere (gate, gate_now, gate_from. The app reads this code copy until its B26 batch switches the screen.). components/reading/depthResolve.js:125 where (resolveStars, several gates: the gate names joined by " · "). components/reading/depthResolve.js:152 where (resolveStars arriving: decade). components/reading/depthResolve.js:162 where (resolveStars arriving: decades) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: The station holds the words since B26 S3 (8 December 2026), TEMPLATED/tpl_stars.json, candidates.star_where. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file. |
| Notes | Two shapes: a star in the chart, a star on its way. Slots: the gate and chapter names (code.positions.GATES), the persona name of a decade (GOD.persona_name), years. B26 S3 (8 December 2026): the words moved into the station, read from the code: 5 units, each a form (decade, decades, gate, gate_from, gate_now). Every code place that still holds them: source.also. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/reading/depthResolve.js (gateWhere, resolveStars · where). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.stars.guests`: Guest: where it sits or when it comes - code.depthResolve.star_where - TEMPLATED × 1 (text.template, from free, singleton, NOT_IN_STATION)
- `guidance.stars.guests`: Guest reading: gate label - code.depthResolve.star_where - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_stars.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_stars.md`](../../by_axis/md/TEMPLATED/tpl_stars.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
