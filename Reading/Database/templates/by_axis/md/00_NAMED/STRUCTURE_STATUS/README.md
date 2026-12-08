# AXIS NAMED IN REA_01 · STRUCTURE_STATUS × 3: Formed, strained, broken

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STRUCTURE_STATUS`, shown as STRUCTURE_STATUS |
| Name | Formed, strained, broken |
| Kind | primitive |
| Count | 3 |
| Members | `formed`, `strained`, `broken` |
| Basis | 成格 and 破格: a structure stands formed, stands under strain, or is broken. |
| Proof of the count | src/engine/depth/chartDepth.js · structureOf:54 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/STRUCTURE_STATUS/` |
| Status | live |
| Flags | none |
| Part of | `STRUCTURE_STATE` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.depthResolve.statusLabel`](../../../../by_variable/md/code.depthResolve.statusLabel.md) | Status word of a structure (Formed. Formed, under strain. Broken.) | text.vocab | STRUCTURE_STATUS × 3 | 1 | 1 | 3 | 3 | 0 | live | station: `00_NAMED/STRUCTURE_STATUS/structure_status.json`, key `label`. Also in: components/reading/depthResolve.js:240 statusLabel (the three words. The app reads this code copy until its B26 batch switches the screen.) | guidance.blueprint.structure |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.depthResolve.statusLabel`](../../../../by_variable/md/code.depthResolve.statusLabel.md) (text.vocab, live): Status word of a structure (Formed. Formed, under strain. Broken.)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.depthResolve.statusLabel.template.json`](code.depthResolve.statusLabel.template.json) | [`code.depthResolve.statusLabel`](../../../../by_variable/md/code.depthResolve.statusLabel.md) | `STRUCTURE_STATUS` | 3 | 3 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STRUCTURE_STATUS/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
