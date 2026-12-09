# `code.EnergyJourney.relation_words`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.EnergyJourney.relation_words` |
| Name | The relation mark between two energies that are not the core, and the label of the core mark |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 4 (`PART`) |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_journey.json`, key `relation_words` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | B26 G5 (9 December 2026), the J list: found by the S batches as words the map never counted. Read from the code by script (work/29/G5/scripts/jwords.mjs), never retyped: 4 units, each a form, in TEMPLATED/tpl_journey.json candidates.relation_words. EnergyJourney.jsx RelationMark reads them from the content file. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy`: Energy tile: caption of the mark - code.EnergyJourney.relation_words - TEMPLATED × 1 (text.template, from free). When: the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none)
- `reading.energy.own.nature`: Nature card: caption of the mark - code.EnergyJourney.relation_words - TEMPLATED × 1 (text.template, from free). When: the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none)
- `reading.sheet`: Card: caption of the mark - code.EnergyJourney.relation_words - TEMPLATED × 1 (text.template, from free). When: the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none)

## Members of TEMPLATED × 1

Members: `one`.

### Station rows (0)

The rows of this family in `TEMPLATED/tpl_journey.json`, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [`TEMPLATED/tpl_journey.md`](../../by_axis/md/TEMPLATED/tpl_journey.md), and synced with `node tools/sync-md-to-station.mjs` (owner Q37).
