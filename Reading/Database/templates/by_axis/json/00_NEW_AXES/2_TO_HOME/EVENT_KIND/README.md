# NEW AXIS, WRITTEN, NEEDS A HOME · EVENT_KIND × 6: The six landings

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `EVENT_KIND`, shown as EVENT_KIND |
| Name | The six landings |
| Kind | computed |
| Count | 6 |
| Members | `clash`, `punish`, `harm`, `bind`, `frame`, `repeat` |
| Basis | The ways a passing branch meets a branch of the chart: 六冲 clash, 刑 punish, 六害 harm, 六合 bind, 三合 and 半合 frame, 自刑 repeat. |
| Proof of the count | src/engine/almanac/index.js · KIND:43. BOND_KIND maps 7 classical bonds onto the 6: {"六合":"bind","六冲":"clash","刑":"punish","六害":"harm","半合":"frame","三合":"frame","自刑":"repeat"} |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/EVENT_KIND/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Computed from a period's branch against the chart. |
| Part of | `EVENT_KIND_GATE` |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.chaptersResolve.LAND_VERB`](../../../../../by_variable/md/code.chaptersResolve.LAND_VERB.md) | Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats) | text.vocab | EVENT_KIND × 6 | 1 | 1 | 6 | 6 | 0 | live | code: `src/components/reading/chaptersResolve.js`, LAND_VERB. Also in: components/dashboard/almanac/almanacResolve.js:32 VERB (the same six verbs in lower case, set into the landing clause) | guidance.chapters.decade, guidance.chapters.years, almanac.day.sits.work.land, almanac.month.sits.work.land |
| [`code.almanac.BOND_KIND`](../../../../../by_variable/md/code.almanac.BOND_KIND.md) | Classical name of a landing, printed small beside its heading (六冲, 半合) | text.vocab | EVENT_KIND × 6 | 2 | 1 | 8 | 8 | 0 | live | code: `src/engine/almanac/index.js`, BOND_KIND keys, and 伏吟 at line 196 | almanac.year.measures.domain |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.chaptersResolve.LAND_VERB`](../../../../../by_variable/md/code.chaptersResolve.LAND_VERB.md) (text.vocab, live): Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats)
- [`code.almanac.BOND_KIND`](../../../../../by_variable/md/code.almanac.BOND_KIND.md) (text.vocab, live): Classical name of a landing, printed small beside its heading (六冲, 半合)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.chaptersResolve.LAND_VERB.template.json`](code.chaptersResolve.LAND_VERB.template.json) | [`code.chaptersResolve.LAND_VERB`](../../../../../by_variable/md/code.chaptersResolve.LAND_VERB.md) | `EVENT_KIND` | 6 | 6 | 0 | 0 | 0 |
| [`code.almanac.BOND_KIND.template.json`](code.almanac.BOND_KIND.template.json) | [`code.almanac.BOND_KIND`](../../../../../by_variable/md/code.almanac.BOND_KIND.md) | `EVENT_KIND` | 12 | 8 | 0 | 0 | 4 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/EVENT_KIND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
