# `tpl_relation_row · aria_tail`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_relation_row · aria_tail` |
| Name | What the label of a relation row adds after the sentence (. Open its page, . Read what it means in you) |
| Type | text.vocab |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_relation_row.json`, key `aria_tail` |
| New since the Beta 1 design | no: the old map named it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | B26 G5 (9 December 2026), the J list: found by the S batches as words the map never counted. Read from the code by script (work/29/G5/scripts/jwords.mjs), never retyped: 2 units, each a form, in TEMPLATED/tpl_relation_row.json candidates.aria_tail. RunSequence.jsx and EnergyJourney.jsx read them from the content file. ReadingDayMasterCard.jsx:35 types a third tail (", open its reading"), in a file no batch owns. B26 G6 S3 (9 December 2026, the check of G6): the tail ", open its reading" of an energy row on the Day Master page (ReadingDayMasterCard.jsx:35) was typed there and counted by no variable: read from the code by script (work/30/G6/scripts/g6words2.mjs), never retyped, into candidates.aria_tail.open_reading. The card reads it. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.energies`: Energy row: headline - tpl_relation_row · aria_tail - TEMPLATED × 1 (text.vocab, from free). When: the tail of the label a screen reader reads on the row (read only by a screen reader)
- `reading.energy`: Function tile: function line - tpl_relation_row · aria_tail - TEMPLATED × 1 (text.vocab, from free, singleton). When: the tail of the label a screen reader reads on the row (read only by a screen reader)

## Members of TEMPLATED × 1

One row a member. The text is read from the station file `TEMPLATED/tpl_relation_row.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `one` | written | `open_page` | `aria_tail.open_page` | . Open its page |
| `one` | written | `read_meaning` | `aria_tail.read_meaning` | . Read what it means in you |
| `one` | written | `open_reading` | `aria_tail.open_reading` | , open its reading |
