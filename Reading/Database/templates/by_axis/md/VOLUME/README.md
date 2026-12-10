# AXIS NAMED IN REA_01 · VOLUME × 5: How much of an energy

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `VOLUME`, shown as VOLUME |
| Name | How much of an energy |
| Kind | primitive |
| Count | 5 |
| Members | `absent`, `thin`, `present`, `abundant`, `dominant` |
| Basis | How much of an element the chart holds, in five bands cut at fixed shares: absent, thin, present, abundant, dominant. |
| Proof of the count | src/engine/energyRoles.js · volumeOf:23. 4 thresholds in VOLUME ({"absent":0.5,"thin":10,"abundant":20,"dominant":40}) make 5 bands. content/ladder.js LADDER_NOTICE_BAND has the same 5 keys: absent, thin, present, abundant, dominant |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/VOLUME/` |
| Status | live |
| Flags | none |
| Part of | `FAMILY_VOLUME` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_now_line · volume_clause`](../../../by_variable/md/tpl_now_line.volume_clause.md) | Now line clause (the amount) | text.reading | VOLUME × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_now_line.json`, key `volume_clause` | reading.dm.energies |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_now_line · volume_clause`](../../../by_variable/md/tpl_now_line.volume_clause.md) (text.reading, live): Now line clause (the amount)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_now_line.volume_clause.template.json`](tpl_now_line.volume_clause.template.json) | [`tpl_now_line · volume_clause`](../../../by_variable/md/tpl_now_line.volume_clause.md) | `VOLUME` | 5 | 5 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
