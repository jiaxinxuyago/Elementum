# `code.ChartResonanceScreen.intro`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.ChartResonanceScreen.intro` |
| Name | The hour finder's own words (its opening page, and the count over each question) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 5 (`PART`) |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_hour_finder.json`, key `intro` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Five forms: the eyebrow, the title, the paragraph and the button of the opening page (eyebrow, title, body, begin), and the line over each question (count: {n} of {N}). B26 G4 (9 December 2026), the J list (work/25/S5/SUMMARY.md): words the map had held as fixed labels of the two pages. Read from ChartResonanceScreen.jsx by script (work/29/G4/scripts/g4words.mjs), never retyped: 5 units in TEMPLATED/tpl_hour_finder.json candidates.intro. The page reads them from the content file, so no code copy is left and the words are not locked. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile.hour.intro`: Eyebrow - code.ChartResonanceScreen.intro - TEMPLATED × 1 (text.template, from free)
- `profile.hour.intro`: Title - code.ChartResonanceScreen.intro - TEMPLATED × 1 (text.template, from free)
- `profile.hour.intro`: Opening paragraph - code.ChartResonanceScreen.intro - TEMPLATED × 1 (text.template, from free)
- `profile.hour.intro`: Begin button - code.ChartResonanceScreen.intro - TEMPLATED × 1 (text.template, from free)
- `profile.hour.question`: Round count - code.ChartResonanceScreen.intro - TEMPLATED × 1 (text.template, from free)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_hour_finder.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_hour_finder.md`](../../by_axis/md/TEMPLATED/tpl_hour_finder.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
