# AXIS NAMED IN REA_01 · COMPAT_ART × 11: The picture class of a pair

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `COMPAT_ART`, shown as COMPAT_ART |
| Name | The picture class of a pair |
| Kind | pair |
| Count | 11 |
| Made of | `ELEMENT` × 5, `ELEMENT` × 5 |
| Cells cut | 14 cut of 25: the five same pairs share one painting, and a feeding or checking pair shares one in either order |
| Members | `same`, `water_wood`, `wood_fire`, `fire_earth`, `earth_metal`, `metal_water`, `fire_metal`, `metal_wood`, `wood_earth`, `earth_water`, `water_fire` |
| Basis | The painting of a pair: the two Day Master elements are the same (1), one feeds the other (相生, 5), or one checks the other (相克, 5). |
| Proof of the count | src/components/journey/inkArt.jsx · compatArt:80. 1 + 5 + 5. 11 files on disk. Engine: compatArt run over all 25 ordered pairs: 11 pictures, 11 on disk. main run: 11 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/COMPAT_ART/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Its home is two charts at once (ruling 8). |

## Variables homed here (1)

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.compat`](../../../by_variable/md/image.compat.md) | Pair painting of the compatibility reading | image | COMPAT_ART × 11 | 1 | 1 | 11 | 11 | 0 | live | picture files: `public/concept-arts/sections/compat_{a}_{b}.png` | compat.fit.open, compat.fit.reading, compat.meas.behind, compat.reveal |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`image.compat`](../../../by_variable/md/image.compat.md) (image, live): Pair painting of the compatibility reading

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`image.compat.template.json`](image.compat.template.json) | [`image.compat`](../../../by_variable/md/image.compat.md) | `COMPAT_ART` | 11 | 11 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
