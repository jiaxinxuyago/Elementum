# AXIS NAMED IN REA_01 · FAMILY·VOLUME × 25: Function by amount

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `FAMILY_VOLUME`, shown as FAMILY·VOLUME |
| Name | Function by amount |
| Kind | compound |
| Count | 25 |
| Made of | `FAMILY` × 5, `VOLUME` × 5 |
| Members | `body_absent`, `body_thin`, `body_present`, `body_abundant`, `body_dominant`, `mind_absent`, `mind_thin`, `mind_present`, `mind_abundant`, `mind_dominant`, `expression_absent`, `expression_thin`, `expression_present`, `expression_abundant`, `expression_dominant`, `action_absent`, `action_thin`, `action_present`, `action_abundant`, `action_dominant`, `order_absent`, `order_thin`, `order_present`, `order_abundant`, `order_dominant` |
| Basis | Each of the five functions at each of the five amounts the chart can hold of it. |
| Proof of the count | src/content/ladder.js · LADDER:19. Engine: dense run: 25 of 25 cells met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/FAMILY_VOLUME/` |
| Status | live |
| Flags | none |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_ladder · in_you`](../../../by_variable/md/tpl_ladder.in_you.md) | In you (a function at an amount) | text.reading | FAMILY·VOLUME × 25 | 1 | 1 | 25 | 25 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `in_you` | reading.daymaster.five, reading.energy.own.hold |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_ladder · in_you`](../../../by_variable/md/tpl_ladder.in_you.md) (text.reading, live): In you (a function at an amount)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_ladder.in_you.template.json`](tpl_ladder.in_you.template.json) | [`tpl_ladder · in_you`](../../../by_variable/md/tpl_ladder.in_you.md) | `FAMILY_VOLUME` | 25 | 25 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
