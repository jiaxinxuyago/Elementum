# AXIS NAMED IN REA_01 · THREAD_STAND × 5: The five stands on a thread

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `THREAD_STAND`, shown as THREAD_STAND |
| Name | The five stands on a thread |
| Kind | computed |
| Count | 5 |
| Members | `You, clearly`, `You, a little`, `Even`, `Them, a little`, `Them, clearly` |
| Basis | A measure between two ends reads as one of five stands: clearly one end, a little that way, even, a little the other way, clearly the other end. |
| Proof of the count | src/components/dashboard/tabs/CompatB1.jsx · WHERE:71 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/THREAD_STAND/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A computed outcome: where a thread measure stands. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.CompatB1.WHERE`](../../../../by_variable/md/code.CompatB1.WHERE.md) | The word of a thread stand (You, clearly to Them, clearly) | text.vocab | THREAD_STAND × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `00_NAMED/THREAD_STAND/thread_stands.json`, key `where`. Also in: components/dashboard/tabs/CompatB1.jsx:71 WHERE (The app reads this code copy until its B26 batch switches the screen.). components/dashboard/tabs/CompatB1.jsx:72 stand (WHERE[b.level], and Even for a level it does not hold) | compat.meas.measure |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.CompatB1.WHERE`](../../../../by_variable/md/code.CompatB1.WHERE.md) (text.vocab, live): The word of a thread stand (You, clearly to Them, clearly)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.CompatB1.WHERE.template.json`](code.CompatB1.WHERE.template.json) | [`code.CompatB1.WHERE`](../../../../by_variable/md/code.CompatB1.WHERE.md) | `THREAD_STAND` | 5 | 5 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/THREAD_STAND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
