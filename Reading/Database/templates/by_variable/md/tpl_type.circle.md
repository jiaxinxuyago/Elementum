# `tpl_type · circle`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_type · circle` |
| Name | type: circle |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_type.json`, key `circle` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. |
| Notes | Slots: Bond, El, Fuel. The cta form is also typed as a literal on the compatibility door, which does not read the station. B26 G4 (9 December 2026): CompatB1.jsx reads the headline of the door (the cta form) from the content file through the dev door, and breaks it after its second word as before (cta). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `revelation.story.rx`: Circle line - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `reading.catalogue`: Circle tile: headline - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `reading.catalogue`: Circle tile: foot question - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `reading.daymaster.type`: Circle line - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `reading.daymaster.type`: Door: who completes your chart - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `reading.dm.type`: Circle line - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `reading.dm.type`: Door: who completes your chart - tpl_type · circle - TEMPLATED × 1 (text.template, from free)
- `compat.door`: Door headline - tpl_type · circle - TEMPLATED × 1 (text.teaser, from free). When: the cta form: "Who completes your chart?"
- `compat.door`: Add tile: who the reader's chart looks for - tpl_type · circle - TEMPLATED × 1 (text.template, from free, singleton). When: the head form, or the balanced form for a chart that needs no element

## Members of TEMPLATED × 1

One row a member. The text is read from the station file `TEMPLATED/tpl_type.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `one` | written | `head` | `circle.head` | {Fuel} carry the {El} you need |
| `one` | written | `balanced` | `circle.balanced` | Your chart is even. {Bond} is your closest match |
| `one` | written | `cta` | `circle.cta` | Who completes your chart? |
