# `code.journeyData.mechTitle`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.journeyData.mechTitle` |
| Name | Heading of the mechanism (Why Wood is your Mind, or The energy that is you) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_journey.json`, key `mech_title` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Two forms: the core, and any other energy. Slots: an element name and a function name. B26 S5 (8 December 2026): the words moved into the new station file TEMPLATED/tpl_journey.json, key candidates.mech_title, read from the code: 2 units (core, other). The app still reads its code copy until the B26 batch of its file switches the screen: every code place that still holds the words is under source.also, and the words are locked in the md until then. The fill-ins: the $provenance row of the key in the station file. The code before the switch: components/journey/journeyData.js (buildElementScreen · mechTitle (line 657)). B26 G2 (9 December 2026): journeyData.js reads the content file through the loader, so its place has left source.also. No code place is left, so the lock is off and the words can be edited in the md twin. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy.own.why`: Mechanism: heading - code.journeyData.mechTitle - TEMPLATED × 1 (text.template, from free)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_journey.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_journey.md`](../../by_axis/md/TEMPLATED/tpl_journey.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
