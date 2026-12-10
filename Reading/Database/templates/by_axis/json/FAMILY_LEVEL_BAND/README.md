# AXIS NAMED IN REA_01 · FAMILY·LEVEL_BAND × 15: Function by low, middle, high

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `FAMILY_LEVEL_BAND`, shown as FAMILY·LEVEL_BAND |
| Name | Function by low, middle, high |
| Kind | compound |
| Count | 15 |
| Made of | `FAMILY` × 5, `LEVEL_BAND` × 3 |
| Members | `body_low`, `body_mid`, `body_high`, `mind_low`, `mind_mid`, `mind_high`, `expression_low`, `expression_mid`, `expression_high`, `action_low`, `action_mid`, `action_high`, `order_low`, `order_mid`, `order_high` |
| Basis | Each function at the three bands the amount folds to: low, middle, high. |
| Proof of the count | src/content/ladder.js · LADDER_NOTICE_BAND:317. Engine: dense run: 15 of 15 cells met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/FAMILY_LEVEL_BAND/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: One of its parts is a computed outcome (LEVEL_BAND). |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_ladder · notice`](../../../by_variable/md/tpl_ladder.notice.md) | You might notice | text.reading | FAMILY·LEVEL_BAND × 15 | 1 | 1 | 15 | 15 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `notice` | reading.daymaster.five, reading.energy.own.hold |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_ladder · notice`](../../../by_variable/md/tpl_ladder.notice.md) (text.reading, live): You might notice

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_ladder.notice.template.json`](tpl_ladder.notice.template.json) | [`tpl_ladder · notice`](../../../by_variable/md/tpl_ladder.notice.md) | `FAMILY_LEVEL_BAND` | 15 | 15 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
