# AXIS NAMED IN REA_01 · ELEMENT·POLARITY × 10: Element by polarity

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `ELEMENT_POLARITY`, shown as ELEMENT·POLARITY |
| Name | Element by polarity |
| Kind | compound |
| Count | 10 |
| Made of | `ELEMENT` × 5, `POLARITY` × 2 |
| Members | `wood_yang`, `wood_yin`, `fire_yang`, `fire_yin`, `earth_yang`, `earth_yin`, `metal_yang`, `metal_yin`, `water_yang`, `water_yin` |
| Basis | An element in its yang or yin form: the ten stems seen as energies. One hero painting each. |
| Proof of the count | src/components/journey/inkArt.jsx · energyHero:32. 10 files on disk |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/ELEMENT_POLARITY/` |
| Status | live |
| Flags | none |

## Variables homed here (1)

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.energy_hero`](../../../by_variable/md/image.energy_hero.md) | Energy hero painting | image | ELEMENT·POLARITY × 10 | 1 | 1 | 10 | 10 | 0 | live | picture files: `public/concept-arts/energy/hero_{el}_{yang\|yin}.png` | almanac.hub, almanac.month.sits.open, compat.add.current, compat.add.gender, compat.add.hour, compat.add.hourwindow |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`image.energy_hero`](../../../by_variable/md/image.energy_hero.md) (image, live): Energy hero painting

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`image.energy_hero.template.json`](image.energy_hero.template.json) | [`image.energy_hero`](../../../by_variable/md/image.energy_hero.md) | `ELEMENT_POLARITY` | 10 | 10 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
