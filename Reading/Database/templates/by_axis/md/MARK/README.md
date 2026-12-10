# AXIS NAMED IN REA_01 · MARK × 5: The marks of a reader's calendar

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `MARK`, shown as MARK |
| Name | The marks of a reader's calendar |
| Kind | computed |
| Count | 5 |
| Members | `year`, `month`, `birthday`, `gate`, `decade` |
| Basis | The dated turns of a reader's calendar: a new 立春 year, a new solar month, the birthday, a new gate, a new decade (大运). |
| Proof of the count | src/engine/almanac/index.js · MARK_SCORE:46. Engine: main and calendar runs: 4 of 5 lead a day. A new decade falls on the birthday and the birthday mark leads |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/MARK/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A calendar event of one reader. |
| Part of | `PERIOD_LEAD` |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · PUSH · mark`](../../../by_variable/md/tpl_almanac.PUSH.mark.md) | Push line, a mark day | text.template | MARK × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · mark.birthday"] and its family` | no page (surface: push) |
| [`tpl_almanac · TEMPLATED · mark`](../../../by_variable/md/tpl_almanac.TEMPLATED.mark.md) | Mark line (a new month, year, birthday, gate) | text.reading | MARK × 5 (4 to write) | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · mark.birthday"] and its family` | almanac.day, almanac.day.sits.open |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · PUSH · mark`](../../../by_variable/md/tpl_almanac.PUSH.mark.md) (text.template, live): Push line, a mark day
- [`tpl_almanac · TEMPLATED · mark`](../../../by_variable/md/tpl_almanac.TEMPLATED.mark.md) (text.reading, live): Mark line (a new month, year, birthday, gate)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.PUSH.mark.template.json`](tpl_almanac.PUSH.mark.template.json) | [`tpl_almanac · PUSH · mark`](../../../by_variable/md/tpl_almanac.PUSH.mark.md) | `MARK` | 5 | 5 | 0 | 0 | 0 |
| [`tpl_almanac.TEMPLATED.mark.template.json`](tpl_almanac.TEMPLATED.mark.template.json) | [`tpl_almanac · TEMPLATED · mark`](../../../by_variable/md/tpl_almanac.TEMPLATED.mark.md) | `MARK` | 5 | 5 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
