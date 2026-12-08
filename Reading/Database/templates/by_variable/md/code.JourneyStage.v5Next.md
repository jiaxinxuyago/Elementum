# `code.JourneyStage.v5Next`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.JourneyStage.v5Next` |
| Name | Next reading line for Life Chapters: You are in your {chapter} |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | 1 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_journey.json`, key `next_chapters`. Also in: components/journey/JourneyStage.jsx:599 chapters (v5Next.chapters. The app reads this code copy until its B26 batch switches the screen.). components/journey/V5Views.jsx:173 (the chapters tile: the same words in JSX, the decade after them). components/journey/DepthViews.jsx:135 (the chapters line: the same words in JSX, the chapter name in bold, the decade after them) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | One sentence: You are in your {chapter}. Slot: the chapter name (code.positions.GATES). The other lines of v5Next are other variables: the domains line is code.DomainsViews.claim, the stars line code.depthResolve.stars_claim, the blueprint line the structure name. B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/tpl_journey.json, key candidates.next_chapters, read from the code: 1 unit. The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/journey/JourneyStage.jsx (v5Next.chapters (line 597)). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domains`: Next card: headline of Your life chapters - code.JourneyStage.v5Next - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `guidance.hub`: Scene headline - code.JourneyStage.v5Next - TEMPLATED × 1 (text.teaser, from free, singleton, NOT_IN_STATION). When: Life Chapters: You are in your {chapter}

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_journey.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_journey.md`](../../by_axis/md/TEMPLATED/tpl_journey.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
