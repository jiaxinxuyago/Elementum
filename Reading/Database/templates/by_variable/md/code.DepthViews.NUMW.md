# `code.DepthViews.NUMW`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.DepthViews.NUMW` |
| Name | The number word of a count of seats (No, One to Ten) |
| Type | text.vocab |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 11 (`PART`) |
| Alternates | 1 |
| Units | 11 |
| Written | 11 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_domains.json`, key `number_words` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | B26 G6 S3 (9 December 2026, the check of G6): the number words were typed in code and counted by no variable (G5, CLEANUP: DepthViews.jsx:31 NUMW, the {number} of code.DepthViews.seatHead, and DomainsViews.jsx:25 NUM, the {number} of code.DomainsViews.claim). Read from the code by script (work/30/G6/scripts/g6words.mjs), never retyped: 11 units, each a form (0 to 10), in TEMPLATED/tpl_domains.json candidates.number_words. DepthViews.jsx reads them and the seat head takes the word in lower case. DomainsViews.jsx (drawn on neither site) reads the same words to 7, with the word for 0 in lower case, as its NUM typed it. No code copy is left. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.how`: Seats heading - code.DepthViews.NUMW - TEMPLATED × 1 (text.vocab, from free). When: fills {number} (the count of seats, in lower case)
- `guidance.domain.locked`: Seats heading - code.DepthViews.NUMW - TEMPLATED × 1 (text.vocab, from free). When: fills {number} (the count of seats, in lower case)
- `guidance.domain.seats`: Seats heading - code.DepthViews.NUMW - TEMPLATED × 1 (text.vocab, from seeker). When: fills {number} (the count of seats, in lower case)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_domains.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_domains.md`](../../by_axis/md/TEMPLATED/tpl_domains.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
