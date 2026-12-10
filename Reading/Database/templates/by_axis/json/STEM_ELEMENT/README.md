# AXIS NAMED IN REA_01 · STEM·ELEMENT × 50: Day Master by energy element

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STEM_ELEMENT`, shown as STEM·ELEMENT |
| Name | Day Master by energy element |
| Kind | compound |
| Count | 50 |
| Made of | `STEM` × 10, `ELEMENT` × 5 |
| Members | `jia_wood`, `jia_fire`, `jia_earth`, `jia_metal`, `jia_water`, `yi_wood`, `yi_fire`, `yi_earth`, `yi_metal`, `yi_water`, `bing_wood`, `bing_fire`, `bing_earth`, `bing_metal`, `bing_water`, `ding_wood`, `ding_fire`, `ding_earth`, `ding_metal`, `ding_water`, `wu_wood`, `wu_fire`, `wu_earth`, `wu_metal`, `wu_water`, `ji_wood`, `ji_fire`, `ji_earth`, `ji_metal`, `ji_water`, `geng_wood`, `geng_fire`, `geng_earth`, `geng_metal`, `geng_water`, `xin_wood`, `xin_fire`, `xin_earth`, `xin_metal`, `xin_water`, `ren_wood`, `ren_fire`, `ren_earth`, `ren_metal`, `ren_water`, `gui_wood`, `gui_fire`, `gui_earth`, `gui_metal`, `gui_water` |
| Basis | 日主 by 五行: each Day Master with each of the five elements as an energy of its chart. One scroll painting each. |
| Proof of the count | src/components/journey/inkArt.jsx · stripArt:31. 10 stems x 5 elements. 50 files on disk. Engine: dense run: 50 of 50 cells met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/STEM_ELEMENT/` |
| Status | live |
| Flags | none |

## Variables homed here (1)

### Pictures (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.scroll_strip`](../../../by_variable/md/image.scroll_strip.md) | Scroll strip (a Day Master with an energy) | image | STEM·ELEMENT × 50 | 1 | 1 | 50 | 50 | 0 | live | picture files: `public/concept-arts/pairs/strip_{py}_{el}.png` | revelation.story.energy, reading.daymaster.five, reading.dm.core, reading.energy, reading.energy.fn.keywords, reading.energy.fn.open and 5 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`image.scroll_strip`](../../../by_variable/md/image.scroll_strip.md) (image, live): Scroll strip (a Day Master with an energy)

## Obsolete here (2)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `image.pair_painting_3_2` | image | image_unused | 5 | Elementum_App/public/concept-arts/pairs/pair_{py}_{el}.png | static: PAIR_ART is read at EnergyJourney.jsx:354 inside EnergyLadder, the older energy page, which has no door with the switch on. The 5 庚 files were not drawn on the 庚 chart. ASR-1 A: the scroll strip stands for it. | image.scroll_strip |
| `image.fan_painting` | image | image_unused | 5 | Elementum_App/public/concept-arts/pairs/fan_{py}_{el}.png | no file in src names fan_ |   |

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`image.scroll_strip.template.json`](image.scroll_strip.template.json) | [`image.scroll_strip`](../../../by_variable/md/image.scroll_strip.md) | `STEM_ELEMENT` | 50 | 50 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
