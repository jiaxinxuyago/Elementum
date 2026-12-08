# `code.depthResolve.gap_label`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.gap_label` |
| Name | Label of a gap row: the reader's chapter holds no seat for this domain |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | 1 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_domains.json`, key `gap_label`. Also in: components/reading/depthResolve.js:387 label (resolveDomainView, the gap block. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: The station holds the words since B26 S3 (8 December 2026), TEMPLATED/tpl_domains.json, candidates.gap_label. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file. |
| Notes | Slots: the chapter name, its start age, the domain name. B26 S3 (8 December 2026): the words moved into the station, read from the code: 1 unit. Every code place that still holds them: source.also. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/reading/depthResolve.js (resolveDomainView · gap label). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.locked`: Seat list: name - code.depthResolve.gap_label - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION). When: a gap row: its label only
- `guidance.domain.seats`: Gap row - code.depthResolve.gap_label - TEMPLATED × 1 (text.reading, from seeker, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_domains.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_domains.md`](../../by_axis/md/TEMPLATED/tpl_domains.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
