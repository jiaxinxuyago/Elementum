# `code.depthResolve.domain_intro`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.domain_intro` |
| Name | Intro of a domain page: how many seats rule it and where they sit |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 9 (`PART`) |
| Alternates | 1 |
| Units | 9 |
| Written | 9 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_domains.json`, key `domain_intro`. Also in: components/reading/depthResolve.js:395 intro (resolveDomainView: rules_one, rules_many, rules_none. The app reads this code copy until its B26 batch switches the screen.). components/reading/depthResolve.js:393 where (resolveDomainView: sits_one, sits_both, sits_all, split_first_one, split_first_many, split_next) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: The station holds the words since B26 S3 (8 December 2026), TEMPLATED/tpl_domains.json, candidates.domain_intro. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file. |
| Notes | Three sentence shapes. Slots: a number word, the domain name and the chapter names (code.positions.GATES). B26 S3 (8 December 2026): the words moved into the station, read from the code: 9 units, each a form (rules_many, rules_none, rules_one, sits_all, sits_both, sits_one, split_first_many, split_first_one, split_next). Every code place that still holds them: source.also. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/reading/depthResolve.js (resolveDomainView · intro). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.open`: Intro: how many seats rule it and where - code.depthResolve.domain_intro - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_domains.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_domains.md`](../../by_axis/md/TEMPLATED/tpl_domains.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
