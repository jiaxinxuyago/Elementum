# `code.ChartResonanceScreen.ROUNDS`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.ChartResonanceScreen.ROUNDS` |
| Name | The three questions of the hour finder and their four answers each |
| Type | text.vocab |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 15 (`PART`) |
| Alternates | 1 |
| Units | 15 |
| Written | 15 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_hour_finder.json`, key `rounds`. Also in: components/dashboard/ChartResonanceScreen.jsx:37 ROUNDS (q and opts[].t: every question and answer. The tags stay in code. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | 15 units: 3 questions and 12 answers. Each answer carries tags that score the twelve hours. The census matched the answer Warmth to a function measure name. It is an answer option (QA2 note 1). B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/tpl_hour_finder.json, key candidates.rounds, read from the code: 15 units (1.question, 1.answers.1, 1.answers.2, 1.answers.3, 1.answers.4, 2.question, 2.answers.1, 2.answers.2, 2.answers.3, 2.answers.4, 3.question, 3.answers.1, 3.answers.2, 3.answers.3, 3.answers.4). The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/ChartResonanceScreen.jsx (ROUNDS). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile.hour.question`: Question - code.ChartResonanceScreen.ROUNDS - TEMPLATED × 1 (text.vocab, from free, NOT_IN_STATION)
- `profile.hour.question`: Answer options - code.ChartResonanceScreen.ROUNDS - TEMPLATED × 1 (text.vocab, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_hour_finder.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_hour_finder.md`](../../by_axis/md/TEMPLATED/tpl_hour_finder.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
