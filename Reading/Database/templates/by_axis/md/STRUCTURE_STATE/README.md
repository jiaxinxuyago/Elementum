# AXIS NAMED IN REA_01 · STRUCTURE_STATE × 87: The state of a structure

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `STRUCTURE_STATE`, shown as STRUCTURE_STATE |
| Name | The state of a structure |
| Kind | computed |
| Count | 87 |
| Made of | `STRUCTURE` × 11, `STRUCTURE_STATUS` × 3, `BREAKER` × 16, `BREAKER_DETAIL` × 12 |
| Cells cut | the full product is 11 × 3 × 16 × 13. The code allows 88 states and the run met 87 |
| Members | `正官|formed|cured|output`, `正官|formed|cured|seal`, `正官|formed|none|-`, `正官|strained|heavy|-`, `正官|strained|mixed|-`, `正官|strained|virtuoso|-`, `正官|broken|virtuoso|-`, `七杀|formed|cured|output`, `七杀|formed|cured|seal`, `七杀|formed|none|output`, `七杀|formed|none|seal`, `七杀|strained|alchemist|-`, `七杀|strained|heavy|-`, `七杀|strained|mixed|-`, `七杀|strained|money|-`, `七杀|strained|unchecked|-`, `七杀|broken|money|-`, `七杀|broken|unchecked|-`, `正财|formed|cured|guarded`, `正财|formed|cured|output`, `正财|formed|cured|peers`, `正财|formed|cured|seal`, `正财|formed|none|-`, `正财|formed|none|officer`, `正财|formed|none|output`, `正财|strained|general|-`, `正财|strained|heavywealth|-`, `正财|strained|peers|-`, `正财|broken|peers|-`, `偏财|formed|cured|guarded`, `偏财|formed|cured|output`, `偏财|formed|cured|peers`, `偏财|formed|cured|seal`, `偏财|formed|none|officer`, `偏财|formed|none|output`, `偏财|strained|general|-`, `偏财|strained|heavywealth|-`, `偏财|strained|peers|-`, `偏财|broken|peers|-`, `正印|formed|cured|officer`, `正印|formed|cured|peers`, `正印|formed|none|-`, `正印|formed|none|drained`, `正印|formed|none|officer`, `正印|strained|excess|-`, `正印|strained|money|-`, `偏印|formed|cured|officer`, `偏印|formed|cured|peers`, `偏印|formed|none|-`, `偏印|formed|none|drained`, `偏印|formed|none|officer`, `偏印|strained|excess|-`, `偏印|strained|money|-`, `偏印|strained|starved|-`, `食神|formed|cured|-`, `食神|formed|none|-`, `食神|formed|none|general`, `食神|formed|none|shielded`, `食神|formed|none|wealth`, `食神|strained|alchemist|-`, `食神|strained|drained|-`, `食神|broken|alchemist|-`, `伤官|formed|cured|jinshui`, `伤官|formed|cured|seal`, `伤官|formed|cured|shuimu`, `伤官|formed|none|-`, `伤官|formed|none|seal`, `伤官|formed|none|wealth`, `伤官|strained|drained|-`, `伤官|strained|excess|-`, `伤官|strained|magistrate|-`, `伤官|broken|magistrate|-`, `建禄|formed|none|branch`, `建禄|formed|none|general`, `建禄|formed|none|officer`, `建禄|formed|none|wealth`, `建禄|strained|idle|-`, `建禄|strained|unchecked|-`, `月刃|formed|none|officer`, `月刃|formed|none|wealth`, `月刃|strained|idle|-`, `月劫|formed|none|branch`, `月劫|formed|none|general`, `月劫|formed|none|officer`, `月劫|formed|none|wealth`, `月劫|strained|idle|-`, `月劫|strained|unchecked|-` |
| Basis | 格局成败: each structure with its status, what breaks it, and the path that formed it. The status rides inside the cell, because a breaker fixes whether the structure is strained or broken. |
| Proof of the count | src/engine/depth/chartDepth.js · stateV2:122. Engine: dense run, 337,129 charts: 87 states met (55 by structure, status and breaker). The code allows one more, a Horizon structure formed with nothing against it and no helper, which was not met. Main run, 42,600 charts: 85 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/STRUCTURE_STATE/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Keyed by a computed outcome of the structure rules. |
| Note | Ruling 27: the count stands at 87 and replaces the reading of ruling 10 that made the status a form. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_depth · STRUCTURE · status`](../../../by_variable/md/tpl_depth.STRUCTURE.status.md) | Structure state note (formed, strained, broken, and why) | text.reading | STRUCTURE_STATE × 87 | 1 | 1 | 86 | 86 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["STRUCTURE jianlu_ge · status.formed.none"] and its family` | guidance.blueprint.structure |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_depth · STRUCTURE · status`](../../../by_variable/md/tpl_depth.STRUCTURE.status.md) (text.reading, live): Structure state note (formed, strained, broken, and why)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_depth.STRUCTURE.status.template.json`](tpl_depth.STRUCTURE.status.template.json) | [`tpl_depth · STRUCTURE · status`](../../../by_variable/md/tpl_depth.STRUCTURE.status.md) | `STRUCTURE_STATE` | 117 | 116 | 0 | 0 | 1 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
