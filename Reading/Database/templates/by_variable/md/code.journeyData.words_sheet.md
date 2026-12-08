# `code.journeyData.words_sheet`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.journeyData.words_sheet` |
| Name | The words on this page (the words sheet of the Reading tab) |
| Type | text.reading |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 9 (`PART`) |
| Alternates | 1 |
| Units | 9 |
| Written | 9 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_journey.json`, key `words_sheet`. Also in: components/journey/journeyData.js:260 W_CORE (buildGlossary: core. The app reads this code copy until its B26 batch switches the screen.). components/journey/journeyData.js:263 W_CAT (buildGlossary: cat, the word Grow). components/journey/journeyData.js:264 W_FRIC (buildGlossary: fric, the word Release). components/journey/journeyData.js:270 (condGlossaryBody: cond, the Channel clause). components/journey/journeyData.js:272 (condGlossaryBody: cond, the Refill clause). components/journey/journeyData.js:273 (condGlossaryBody: cond_balanced). components/journey/journeyData.js:274 (condGlossaryBody: cond and cond_balanced, the definition line and the clause joined by a space). components/journey/JourneyStage.jsx:148 DEPTH_WORDS (seat, gate, decade, star, shown with the depth sections) |
| New since the Beta 1 design | no: the old map named it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Eight entries: Core, the condition, Grow, Release, Seat, Gate, Decade, Star. The condition entry prints CONDITION.defline and, for Balanced, CONDITION.fold_verdict. B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/tpl_journey.json, key candidates.words_sheet, read from the code: 9 units (core, cond, cond_balanced, cat, fric, seat, gate, decade, star). The map counted 8: the station holds every form the code types, so 9. The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/journey/journeyData.js (buildGlossary (lines 260 to 283)). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.wordsheet`: Body: the fixed words - code.journeyData.words_sheet - TEMPLATED × 1 (text.reading, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_journey.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_journey.md`](../../by_axis/md/TEMPLATED/tpl_journey.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
