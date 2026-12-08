# AXIS NAMED IN REA_01 · POLARITY × 2: Yang and yin

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `POLARITY`, shown as POLARITY |
| Name | Yang and yin |
| Kind | primitive |
| Count | 2 |
| Members | `yang`, `yin` |
| Basis | 陰陽: each element comes as yang or yin. This splits the five elements into the ten stems and each function into its two gods. |
| Proof of the count | src/engine/calculator.js · STEM_YIN:32. two values, 0 yang and 1 yin. VARY_CARDINALITY.polarity = 2 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/POLARITY/` |
| Status | live |
| Flags | none |
| Part of | `ELEMENT_POLARITY` |

## Variables homed here (2)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.ProfileScreen.energy_current`](../../../../by_variable/md/code.ProfileScreen.energy_current.md) | Energy current of the Day Master (Inward / Yin, Forward / Yang) | text.vocab | POLARITY × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `00_NAMED/POLARITY/polarities.json`, key `energy_current`. Also in: components/dashboard/tabs/ProfileScreen.jsx:64 energyCurrent (the two values, chosen by the polarity of the Day Master. The app reads this code copy until its B26 batch switches the screen.). components/onboarding/OnboardingSteps.jsx:923 (Forward / Yang, the same word typed as the label of a choice of the current. A fixed label of its page in the map). components/onboarding/OnboardingSteps.jsx:924 (Inward / Yin, the same word typed as the label of a choice of the current. A fixed label of its page in the map). components/dashboard/CompatFriendSteps.jsx:260 (Forward / Yang, the same word typed as the label of a choice of the current. A fixed label of its page in the map). components/dashboard/CompatFriendSteps.jsx:261 (Inward / Yin, the same word typed as the label of a choice of the current. A fixed label of its page in the map). components/dashboard/CompatFriendB1.jsx:267 (Forward / Yang, the same word typed as the label of a choice of the current. A fixed label of its page in the map). components/dashboard/CompatFriendB1.jsx:268 (Inward / Yin, the same word typed as the label of a choice of the current. A fixed label of its page in the map) | profile |

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.inline-yy`](../../../../by_variable/md/icon.inline-yy.md) | Taichi mark (drawn inline) | icon | POLARITY × 2 | 1 | 1 | 2 | 2 | 0 | live | icons: drawn inside a component, inline:86dd09, inline:cb04f9 | revelation.naming, reading.daymaster.edge, reading.daymaster.head, reading.daymaster.sign, reading.dm.line, reading.dm.who and 1 more |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`icon.inline-yy`](../../../../by_variable/md/icon.inline-yy.md) (icon, live): Taichi mark (drawn inline)
- [`code.ProfileScreen.energy_current`](../../../../by_variable/md/code.ProfileScreen.energy_current.md) (text.vocab, live): Energy current of the Day Master (Inward / Yin, Forward / Yang)

## Obsolete here (2)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `icon.yy-yang` | icon | icon_unused | 1 | src/components/reading/ReadingSprite.jsx | Yin and yang marks (older): no page of the new design draws it. |   |
| `icon.yy-yin` | icon | icon_unused | 1 | src/components/reading/ReadingSprite.jsx | Yin and yang marks (older): no page of the new design draws it. |   |

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`icon.inline-yy.template.json`](icon.inline-yy.template.json) | [`icon.inline-yy`](../../../../by_variable/md/icon.inline-yy.md) | `POLARITY` | 2 | 2 | 0 | 0 | 0 |
| [`code.ProfileScreen.energy_current.template.json`](code.ProfileScreen.energy_current.template.json) | [`code.ProfileScreen.energy_current`](../../../../by_variable/md/code.ProfileScreen.energy_current.md) | `POLARITY` | 2 | 2 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/POLARITY/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
