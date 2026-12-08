# `code.domainsResolve.notes`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.domainsResolve.notes` |
| Name | Closing notes of a domain page |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 6 (`PART`) |
| Alternates | 1 |
| Units | 6 |
| Written | 6 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_domains.json`, key `notes`. Also in: components/reading/domainsResolve.js:185 notes (resolveDomains: later_none. The app reads this code copy until its B26 batch switches the screen.). components/reading/domainsResolve.js:186 notes (love_before35, love_from35). components/reading/domainsResolve.js:187 notes (later_none, all_open). components/reading/domainsResolve.js:188 notes (hour_with_seats, hour_no_seat) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: The station holds the words since B26 S3 (8 December 2026), TEMPLATED/tpl_domains.json, candidates.notes. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file. |
| Notes | Slot {own}: the domain in the reader's words (code.domainsResolve.OWN). B26 S3 (8 December 2026): the words moved into the station, read from the code: 6 units, each a form (all_open, hour_no_seat, hour_with_seats, later_none, love_before35, love_from35). Every code place that still holds them: source.also. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/reading/domainsResolve.js (resolveDomains · notes). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.how`: Closing note - code.domainsResolve.notes - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION). When: the notes still built in code (the birth hour not known, and the fallbacks)
- `guidance.domain.locked`: Closing note - code.domainsResolve.notes - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION). When: the notes still built in code (the birth hour not known, and the fallbacks)
- `guidance.domain.seats`: Closing note - code.domainsResolve.notes - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION). When: the notes still built in code (the birth hour not known, and the fallbacks)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_domains.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_domains.md`](../../by_axis/md/TEMPLATED/tpl_domains.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
