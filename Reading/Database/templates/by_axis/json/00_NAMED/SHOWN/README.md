# AXIS NAMED IN REA_01 · SHOWN × 3: Shown, rooted, hidden

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `SHOWN`, shown as SHOWN |
| Name | Shown, rooted, hidden |
| Kind | computed |
| Count | 3 |
| Members | `hidden`, `rooted`, `shown` |
| Basis | 透 and 藏: a stem the season asks for shows on a stem, is the main stem of a branch, or hides as a lesser stem. |
| Proof of the count | src/content/depth.js · DEPTH_UNITS:3. read from the keys GOD <id> · season_need.<shown>. No constant |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/SHOWN/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A computed state. |
| Part of | `GOD_SHOWN` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.depthResolve.need_label`](../../../../by_variable/md/code.depthResolve.need_label.md) | Label of a season need: the state word in the label and under the stem seal, the rank words, the lines of a stem the chart does not hold, and the frame of the label | text.template | SHOWN × 3 | 2 | 1 | 13 | 13 | 0 | live | station: `00_NAMED/SHOWN/shown.json`, key `need_label`. Also in: components/reading/depthResolve.js:298 STATE_WORD (word. The app reads this code copy until its B26 batch switches the screen.). components/reading/depthResolve.js:301 (frame, and the five rank words). components/journey/BlueprintFigures.jsx:136 STATE_WORD (figure). components/journey/BlueprintFigures.jsx:140 rank (the five rank words, the same). components/journey/BlueprintFigures.jsx:149 (absent: known_gates and chart) | guidance.blueprint.season |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.depthResolve.need_label`](../../../../by_variable/md/code.depthResolve.need_label.md) (text.template, live): Label of a season need: the state word in the label and under the stem seal, the rank words, the lines of a stem the chart does not hold, and the frame of the label

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.depthResolve.need_label.template.json`](code.depthResolve.need_label.template.json) | [`code.depthResolve.need_label`](../../../../by_variable/md/code.depthResolve.need_label.md) | `SHOWN` | 14 | 14 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/SHOWN/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
