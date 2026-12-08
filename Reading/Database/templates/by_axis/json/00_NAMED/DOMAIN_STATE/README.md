# AXIS NAMED IN REA_01 · DOMAIN_STATE × 4: How a period touches a part of life

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `DOMAIN_STATE`, shown as DOMAIN_STATE |
| Name | How a period touches a part of life |
| Kind | computed |
| Count | 4 |
| Members | `quiet`, `open`, `tested`, `mixed` |
| Basis | What a day, a month or a year does to one of the eight parts of life: nothing (quiet), a helping touch (open), a hard touch (tested), or both at once (mixed). The engine sums the period's energy, its landings and its star days on each part and reads the sign of the sum. |
| Proof of the count | src/engine/almanac/index.js · readPeriod:230 (r.dir). The words are CUE in components/dashboard/almanac/AlmanacViews.jsx:171 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/DOMAIN_STATE/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed from a period against the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.AlmanacViews.CUE`](../../../../by_variable/md/code.AlmanacViews.CUE.md) | Word of a part of life in a period (Quiet, Open, Tested, Mixed) | text.vocab | DOMAIN_STATE × 4 | 1 | 1 | 4 | 4 | 0 | live | station: `00_NAMED/DOMAIN_STATE/domain_states.json`, key `cue`. Also in: components/dashboard/almanac/AlmanacViews.jsx:174 CUE (the four words. The app reads this code copy until its B26 batch switches the screen.). components/journey/DepthViews.jsx:218 YEAR_CUE (its own copy of the four words, read by a domain page). components/dashboard/almanac/AlmanacYearB2.jsx:53 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacYearB2.jsx:54 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacYearB2.jsx:67 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacYearB2.jsx:70 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacMonthB1.jsx:51 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacMonthB1.jsx:54 (the word of quiet, typed for a part that is not lit) | guidance.domain.open, almanac.day.sits.lands, almanac.month, almanac.month.lands.domains, almanac.month.lands.open, almanac.year and 2 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.AlmanacViews.CUE`](../../../../by_variable/md/code.AlmanacViews.CUE.md) (text.vocab, live): Word of a part of life in a period (Quiet, Open, Tested, Mixed)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.AlmanacViews.CUE.template.json`](code.AlmanacViews.CUE.template.json) | [`code.AlmanacViews.CUE`](../../../../by_variable/md/code.AlmanacViews.CUE.md) | `DOMAIN_STATE` | 4 | 4 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/DOMAIN_STATE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
