# AXIS NAMED IN REA_01 · PERIOD_LEAD × 37: The lead of a period, in full

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `PERIOD_LEAD`, shown as PERIOD_LEAD |
| Name | The lead of a period, in full |
| Kind | computed |
| Count | 37 |
| Made of | `LEAD_KIND` × 12, `GATE` × 4, `MARK` × 5, `STAR_DAY` × 8 |
| Cells cut | a new decade never leads (the birthday mark of the same day comes first), and 文昌, 红鸾 score under the lead line |
| Members | `clash.year`, `clash.month`, `clash.day`, `clash.hour`, `punish.year`, `punish.month`, `punish.day`, `punish.hour`, `harm.year`, `harm.month`, `harm.day`, `harm.hour`, `bind.year`, `bind.month`, `bind.day`, `bind.hour`, `frame.year`, `frame.month`, `frame.day`, `frame.hour`, `repeat.year`, `repeat.month`, `repeat.day`, `repeat.hour`, `star.tianyi`, `star.taohua`, `star.yima`, `star.tiande`, `star.yuede`, `void`, `return`, `turned`, `mark.year`, `mark.month`, `mark.birthday`, `mark.gate`, `quiet` |
| Basis | Every lead a day can take: 24 landings by gate, four marks, five star days, return, turned, Void, and a quiet day. |
| Proof of the count | src/engine/almanac/index.js · readPeriod:178. Engine: main and calendar runs: 37 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/PERIOD_LEAD/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed from a day against the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · TEMPLATED · head.lead`](../../../by_variable/md/tpl_almanac.TEMPLATED.head.lead.md) | Period headline, second half: what leads | text.reading | PERIOD_LEAD × 37 (36 to write) | 1 | 1 | 36 | 36 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · head.land.{kind}.{gate}"], head.mark.{mark}, head.star.{star}, head.return, head.turned, head.void` | almanac.day, almanac.day.sits.week, almanac.hub, almanac.month, almanac.month.sits.behind |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · TEMPLATED · head.lead`](../../../by_variable/md/tpl_almanac.TEMPLATED.head.lead.md) (text.reading, live): Period headline, second half: what leads

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.TEMPLATED.head.lead.template.json`](tpl_almanac.TEMPLATED.head.lead.template.json) | [`tpl_almanac · TEMPLATED · head.lead`](../../../by_variable/md/tpl_almanac.TEMPLATED.head.lead.md) | `PERIOD_LEAD` | 38 | 37 | 0 | 0 | 1 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
