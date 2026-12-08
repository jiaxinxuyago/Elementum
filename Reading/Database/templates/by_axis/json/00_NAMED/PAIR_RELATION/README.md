# AXIS NAMED IN REA_01 · PAIR_RELATION × 5: How one element stands to the other

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `PAIR_RELATION`, shown as PAIR_RELATION |
| Name | How one element stands to the other |
| Kind | pair |
| Count | 5 |
| Members | `same`, `you-generate`, `they-generate`, `you-control`, `they-control` |
| Basis | 生克 between two Day Masters: the same element, you feed them, they feed you, you check them, they check you. |
| Proof of the count | src/content/compatContent.js · COMPAT_TEASER:81. Engine: main run: 5 of 5 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/PAIR_RELATION/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Its home is two charts at once (ruling 8). |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_compat · teaser`](../../../../by_variable/md/tpl_compat.teaser.md) | Pair teaser | text.teaser | PAIR_RELATION × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_compat.json`, key `teaser` | compat.fit.reading |
| [`code.CompatB1.TIE`](../../../../by_variable/md/code.CompatB1.TIE.md) | The tie between two Day Masters in words and as a sign (You feed them 生, They shape you 克, You match 比) | text.vocab | PAIR_RELATION × 5 | 2 | 1 | 10 | 10 | 0 | live | station: `00_NAMED/PAIR_RELATION/pair_relations.json`, key `tie`. Also in: components/dashboard/tabs/CompatB1.jsx:94 TIE (said and zh of the five relations, lines 95 to 99. The app reads this code copy until its B26 batch switches the screen.) | compat.fit.open, compat.reveal |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_compat · teaser`](../../../../by_variable/md/tpl_compat.teaser.md) (text.teaser, live): Pair teaser
- [`code.CompatB1.TIE`](../../../../by_variable/md/code.CompatB1.TIE.md) (text.vocab, live): The tie between two Day Masters in words and as a sign (You feed them 生, They shape you 克, You match 比)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_compat.teaser.template.json`](tpl_compat.teaser.template.json) | [`tpl_compat · teaser`](../../../../by_variable/md/tpl_compat.teaser.md) | `PAIR_RELATION` | 5 | 5 | 0 | 0 | 0 |
| [`code.CompatB1.TIE.template.json`](code.CompatB1.TIE.template.json) | [`code.CompatB1.TIE`](../../../../by_variable/md/code.CompatB1.TIE.md) | `PAIR_RELATION` | 10 | 10 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/PAIR_RELATION/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
