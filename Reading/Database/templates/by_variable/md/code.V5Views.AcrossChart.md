# `code.V5Views.AcrossChart`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.V5Views.AcrossChart` |
| Name | When an energy comes and returns: the note lines of the across-your-chart box |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 13 (`PART`) |
| Alternates | 1 |
| Units | 13 |
| Written | 13 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_journey.json`, key `across_chart` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Three forms: one decade, several decades, the periods of today. Slots: start ages, an element name, the names of the periods (Today, This month, This year). B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/tpl_journey.json, key candidates.across_chart, read from the code: 9 units (decade_one, decade_many, decade_one_aged, decade_many_aged, returns_one, returns_many, period_day, period_month, period_year). The map counted 3: the station holds every form the code types, so 9. The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/journey/V5Views.jsx (AcrossChart (lines 251 to 278)). B26 G5 (9 December 2026), the J list: the four labels around the lines (head "{NAME} ACROSS YOUR CHART", comes, age, returns), read from V5Views.jsx:259, 262, 265 and 273 by script, are in the station under candidates.across_chart. V5Views.jsx reads them from the content file. "Age" is drawn only where the design pass is on, and main's live build holds it (the same chunk draws both designs), so it stays in the live part. B26 G5 (9 December 2026): the screens of J1 and J2 read these words from the content file (the last code places left source.also), so the lock came off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy.own.why`: When it comes and when it returns: note line - code.V5Views.AcrossChart - TEMPLATED × 1 (text.template, from free)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_journey.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_journey.md`](../../by_axis/md/TEMPLATED/tpl_journey.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
