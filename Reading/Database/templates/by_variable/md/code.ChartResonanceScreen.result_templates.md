# `code.ChartResonanceScreen.result_templates`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.ChartResonanceScreen.result_templates` |
| Name | Result page patterns of the hour finder (the eyebrow, the title of the found hour, the runner chip, the add button) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 4 (`PART`) |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_hour_finder.json`, key `result` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Slots: the branch character and clock window of a runner hour. The mark (~) by the outcome. B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/tpl_hour_finder.json, key candidates.result, read from the code: 2 units (runner, add). The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/dashboard/ChartResonanceScreen.jsx (line 161 and 165). B26 G4 (9 December 2026): ChartResonanceScreen.jsx reads the runner chip and the add button from the content file and fills them, printed as the same pieces as before (fillParts). The mark (~) stays in code. The J list: the eyebrow of the result page (eyebrow) and the title of the found hour that elementum.life prints (hour_title: The {animal} Hour), read from the code by script, are in the station under candidates.result. No code copy is left, so the lock is off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile.hour.result`: Found hour: clock window - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 (text.template, from free)
- `profile.hour.result`: Runner chips - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 (text.template, from free)
- `profile.hour.result`: Add this hour button - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 (text.template, from free)
- `profile.hour.result`: Eyebrow - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 (text.template, from free)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_hour_finder.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_hour_finder.md`](../../by_axis/md/TEMPLATED/tpl_hour_finder.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
