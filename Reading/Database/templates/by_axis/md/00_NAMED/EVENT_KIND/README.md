# AXIS NAMED IN REA_01 · EVENT_KIND × 6: The six landings

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `EVENT_KIND`, shown as EVENT_KIND |
| Name | The six landings |
| Kind | computed |
| Count | 6 |
| Members | `clash`, `punish`, `harm`, `bind`, `frame`, `repeat` |
| Basis | The ways a passing branch meets a branch of the chart: 六冲 clash, 刑 punish, 六害 harm, 六合 bind, 三合 and 半合 frame, 自刑 repeat. |
| Proof of the count | src/engine/almanac/index.js · KIND:43. BOND_KIND maps 7 classical bonds onto the 6: {"六合":"bind","六冲":"clash","刑":"punish","六害":"harm","半合":"frame","三合":"frame","自刑":"repeat"} |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/EVENT_KIND/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed from a period's branch against the chart. |
| Part of | `EVENT_KIND_GATE` |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.chaptersResolve.LAND_VERB`](../../../../by_variable/md/code.chaptersResolve.LAND_VERB.md) | Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats) | text.vocab | EVENT_KIND × 6 | 1 | 1 | 6 | 6 | 0 | live | station: `00_NAMED/EVENT_KIND/event_kinds.json`, key `land_verb`. Also in: components/reading/chaptersResolve.js:34 LAND_VERB (the six verbs with a capital, set before "your {gate name}". The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/almanacResolve.js:32 VERB (the same six verbs with a small first letter, set into the landing clause) | guidance.chapters.decade, guidance.chapters.years, almanac.day.sits.work.land, almanac.month.sits.work.land |
| [`code.almanac.BOND_KIND`](../../../../by_variable/md/code.almanac.BOND_KIND.md) | Classical name of a landing, printed small beside its heading (六冲, 半合) | text.vocab | EVENT_KIND × 6 | 2 | 1 | 8 | 8 | 0 | live | station: `00_NAMED/EVENT_KIND/event_kinds.json`, key `sign_zh`. Also in: engine/almanac/index.js:41 BOND_KIND (its keys are the seven names, each with its kind. The app reads this code copy until its B26 batch switches the screen.). engine/almanac/index.js:196 (伏吟, the type of the bond the Almanac engine writes for the exact return of a pillar. The year page prints the type of a landing). engine/depth/chartDepth.js:205 (六合, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:206 (六冲, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:207 (六害, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:208 (刑, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:209 (自刑, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:215 (三合, the type branchBonds gives a bond: the string the year page prints). engine/depth/chartDepth.js:216 (半合, the type branchBonds gives a bond: the string the year page prints). engine/almanac/index.js:188 (六合 in a test of the type of a bond. A key of the engine, not printed from here. By owner Q35 it stays.). engine/almanac/index.js:223 (伏吟 in a test of the type of a bond. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/chaptersResolve.js:31 BOND_KIND (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/chaptersResolve.js:32 BOND_PRI (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:55 BOND_KEY (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:188 BOND_RANK (a table keyed by the names. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:193 (刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:197 (刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:330 (自刑, 六合, 六冲, 六害, 刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). components/reading/depthResolve.js:335 (六冲, 刑, 六害, 自刑 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.). engine/depth/season.js:41 (三合, 半合 in a test or a bond made by the code. A key of the engine, not printed from here. By owner Q35 it stays.) | almanac.year.measures.domain |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.chaptersResolve.LAND_VERB`](../../../../by_variable/md/code.chaptersResolve.LAND_VERB.md) (text.vocab, live): Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats)
- [`code.almanac.BOND_KIND`](../../../../by_variable/md/code.almanac.BOND_KIND.md) (text.vocab, live): Classical name of a landing, printed small beside its heading (六冲, 半合)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.chaptersResolve.LAND_VERB.template.json`](code.chaptersResolve.LAND_VERB.template.json) | [`code.chaptersResolve.LAND_VERB`](../../../../by_variable/md/code.chaptersResolve.LAND_VERB.md) | `EVENT_KIND` | 6 | 6 | 0 | 0 | 0 |
| [`code.almanac.BOND_KIND.template.json`](code.almanac.BOND_KIND.template.json) | [`code.almanac.BOND_KIND`](../../../../by_variable/md/code.almanac.BOND_KIND.md) | `EVENT_KIND` | 12 | 8 | 0 | 0 | 4 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/EVENT_KIND/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
