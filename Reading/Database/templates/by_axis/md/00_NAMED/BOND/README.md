# AXIS NAMED IN REA_01 · BOND × 6: The bonds between branches

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `BOND`, shown as BOND |
| Name | The bonds between branches |
| Kind | primitive |
| Count | 6 |
| Members | `bind`, `clash`, `punish`, `harm`, `frame`, `selfpunish` |
| Basis | The bonds two or three branches of one chart can hold: 六合 bind, 六冲 clash, 刑 punish, 六害 harm, 三合 and 半合 frame, 自刑 self-punish. |
| Proof of the count | src/components/reading/depthResolve.js · BOND_KEY:55. 7 classical bonds map onto 6 keys |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/BOND/` |
| Status | live |
| Flags | none |
| Part of | `BOND_GATE_SET` |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.depthResolve.bond_label`](../../../../by_variable/md/code.depthResolve.bond_label.md) | Label of a bond between gates | text.template | BOND × 6 | 3 | 1 | 13 | 13 | 0 | live | station: `00_NAMED/BOND/bonds.json`, key `label` | guidance.blueprint.pairings |
| [`code.BlueprintFigures.TIE_ZH`](../../../../by_variable/md/code.BlueprintFigures.TIE_ZH.md) | Sign of a tie on the gates figure (合, 冲, 刑, 害) | text.vocab | BOND × 6 | 1 | 1 | 6 | 6 | 0 | live | station: `00_NAMED/BOND/bonds.json`, key `sign_zh` | guidance.blueprint.pairings |
| [`code.BlueprintFigures.TIE_WORD`](../../../../by_variable/md/code.BlueprintFigures.TIE_WORD.md) | Verb of a tie on the ties figure (binds, joins, clashes, punishes, harms, repeats) | text.vocab | BOND × 6 | 1 | 1 | 6 | 6 | 0 | live | station: `00_NAMED/BOND/bonds.json`, key `tie_word` | guidance.blueprint.pairings |

## New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.depthResolve.bond_label`](../../../../by_variable/md/code.depthResolve.bond_label.md) (text.template, live): Label of a bond between gates
- [`code.BlueprintFigures.TIE_ZH`](../../../../by_variable/md/code.BlueprintFigures.TIE_ZH.md) (text.vocab, live): Sign of a tie on the gates figure (合, 冲, 刑, 害)
- [`code.BlueprintFigures.TIE_WORD`](../../../../by_variable/md/code.BlueprintFigures.TIE_WORD.md) (text.vocab, live): Verb of a tie on the ties figure (binds, joins, clashes, punishes, harms, repeats)

## Obsolete here (0)

None.

## Placeholder templates in this folder (3)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.depthResolve.bond_label.template.json`](code.depthResolve.bond_label.template.json) | [`code.depthResolve.bond_label`](../../../../by_variable/md/code.depthResolve.bond_label.md) | `BOND` | 18 | 13 | 0 | 0 | 5 |
| [`code.BlueprintFigures.TIE_ZH.template.json`](code.BlueprintFigures.TIE_ZH.template.json) | [`code.BlueprintFigures.TIE_ZH`](../../../../by_variable/md/code.BlueprintFigures.TIE_ZH.md) | `BOND` | 6 | 6 | 0 | 0 | 0 |
| [`code.BlueprintFigures.TIE_WORD.template.json`](code.BlueprintFigures.TIE_WORD.template.json) | [`code.BlueprintFigures.TIE_WORD`](../../../../by_variable/md/code.BlueprintFigures.TIE_WORD.md) | `BOND` | 6 | 6 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/BOND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
