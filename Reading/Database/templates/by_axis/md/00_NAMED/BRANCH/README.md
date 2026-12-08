# AXIS NAMED IN REA_01 · BRANCH × 12: The twelve branches

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `BRANCH`, shown as BRANCH |
| Name | The twelve branches |
| Kind | primitive |
| Count | 12 |
| Members | `子`, `丑`, `寅`, `卯`, `辰`, `巳`, `午`, `未`, `申`, `酉`, `戌`, `亥` |
| Basis | 地支: the twelve earthly branches. Every pillar stands on one, and the month branch sets the season of birth. |
| Proof of the count | src/engine/calculator.js · EB:29. YEAR_ANIMAL (engine/almanac/yearSign.js) names the 12 animals |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/BRANCH/` |
| Status | live |
| Flags | none |
| Part of | `STEM_MONTH`, `JIAZI` |
| Note | Keyed alone by the hour finder's twelve hours (code.ChartResonanceScreen.HOURS). |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.ChartResonanceScreen.HOURS`](../../../../by_variable/md/code.ChartResonanceScreen.HOURS.md) | The twelve branch hours of the hour finder (sign, animal, clock window) | text.vocab | BRANCH × 12 | 3 | 1 | 36 | 36 | 0 | live | station: `00_NAMED/BRANCH/branches.json`, key `hour`. Also in: components/dashboard/ChartResonanceScreen.jsx:21 HOURS (br, animal and win of the twelve rows, lines 22 to 33. The app reads this code copy until its B26 batch switches the screen.) | profile.hour.result |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.ChartResonanceScreen.HOURS`](../../../../by_variable/md/code.ChartResonanceScreen.HOURS.md) (text.vocab, live): The twelve branch hours of the hour finder (sign, animal, clock window)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.ChartResonanceScreen.HOURS.template.json`](code.ChartResonanceScreen.HOURS.template.json) | [`code.ChartResonanceScreen.HOURS`](../../../../by_variable/md/code.ChartResonanceScreen.HOURS.md) | `BRANCH` | 36 | 36 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/BRANCH/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
