# AXIS · ELEMENT·PAIR × 25: Day Master element by energy element

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. Its 8 variables all sit in the files of this folder. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `ELEMENT_PAIR`, shown as ELEMENT·PAIR |
| Name | Day Master element by energy element |
| Kind | compound |
| Count | 25 |
| Made of | `ELEMENT` × 5, `ELEMENT` × 5 |
| Members | `木_木`, `木_火`, `木_土`, `木_金`, `木_水`, `火_木`, `火_火`, `火_土`, `火_金`, `火_水`, `土_木`, `土_火`, `土_土`, `土_金`, `土_水`, `金_木`, `金_火`, `金_土`, `金_金`, `金_水`, `水_木`, `水_火`, `水_土`, `水_金`, `水_水` |
| Basis | 生克 between two of the five elements: the Day Master's element against an energy's element, in order. Twenty relations and the five same pairs. |
| Proof of the count | src/content/pairs.js · PAIR_CELLS:20. mergedReading.js PAIR_HEAD 25, PAIR_HEAD_YIN 25 |
| Station folder | `by_axis/json/ELEMENT_PAIR/` |
| Folder of its templates | `by_axis/json/ELEMENT_PAIR/` |
| Status | live |
| Flags | none |
| Part of | `ELEMENT_PAIR_CARRY_STATE` |
| Note | REA_03 section 1 has no row for ELEMENT·PAIR ×25. REA_01 has it. |

## Variables homed here (8)

### Text (8)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`ELEMENT_PAIR.mechanism`](../../../by_variable/md/mechanism.md) | How the energy acts on the Day Master (mechanism) | text.reading | ELEMENT·PAIR × 25 | 4 | 1 | 100 | 100 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `mechanism` | reading.energy.fn.remedy, reading.energy.own.why |
| [`ELEMENT_PAIR.function`](../../../by_variable/md/function.md) | What the energy is for (function definition and advice) | text.reading | ELEMENT·PAIR × 25 | 7 | 1 | 175 | 175 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `function` | reading.energy, reading.energy.fn.open, reading.energy.fn.remedy |
| [`ELEMENT_PAIR.cta_verdict`](../../../by_variable/md/cta_verdict.md) | Energy tile teaser | text.teaser | ELEMENT·PAIR × 25 | 1 | 1 | 25 | 25 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `cta_verdict` | revelation.story.energy, reading.dm.energies |
| [`ELEMENT_PAIR.mechanism_yin`](../../../by_variable/md/mechanism_yin.md) | Mechanism, the yin Day Master's own wording | text.reading | ELEMENT·PAIR × 25 (19 to write) | 3 | 1 | 46 | 46 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `mechanism_yin` | reading.energy.fn.remedy, reading.energy.own.why |
| [`ELEMENT_PAIR.head`](../../../by_variable/md/head.md) | Energy headline | text.reading | ELEMENT·PAIR × 25 | 1 | 1 | 25 | 25 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `head` | reading.dm.core, reading.energy, reading.energy.own.nature, reading.sheet |
| [`ELEMENT_PAIR.head_yin`](../../../by_variable/md/head_yin.md) | Energy headline, yin Day Master | text.reading | ELEMENT·PAIR × 25 | 1 | 1 | 25 | 25 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `head_yin` | reading.dm.core, reading.energy, reading.energy.own.nature, reading.sheet |
| [`ELEMENT_PAIR.story`](../../../by_variable/md/story.md) | Energy story | text.reading | ELEMENT·PAIR × 25 | 1 | 1 | 25 | 25 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `story` | reading.dm.core |
| [`ELEMENT_PAIR.story_yin`](../../../by_variable/md/story_yin.md) | Energy story, yin Day Master | text.reading | ELEMENT·PAIR × 25 | 1 | 1 | 25 | 25 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `story_yin` | reading.dm.core |

## New since the Beta 1 design (5)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`ELEMENT_PAIR.mechanism_yin`](../../../by_variable/md/mechanism_yin.md) (text.reading, live): Mechanism, the yin Day Master's own wording
- [`ELEMENT_PAIR.head`](../../../by_variable/md/head.md) (text.reading, live): Energy headline
- [`ELEMENT_PAIR.head_yin`](../../../by_variable/md/head_yin.md) (text.reading, live): Energy headline, yin Day Master
- [`ELEMENT_PAIR.story`](../../../by_variable/md/story.md) (text.reading, live): Energy story
- [`ELEMENT_PAIR.story_yin`](../../../by_variable/md/story_yin.md) (text.reading, live): Energy story, yin Day Master

## Obsolete here (11)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `tpl_cycle_line · image_lines` | variable | old_design_only | 10 | TEMPLATED/tpl_cycle_line.json · candidates.image_lines | Drawn only where the design switch is off. To be deleted on release (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `ore.ELEMENT_PAIR.retired_fn_body` | variable | retired_ore | 25 | ELEMENT_PAIR/*.json · __ore.retired_fn_body | Retired content, kept in the station. |   |
| `ore.ELEMENT_PAIR.retired_base_personal` | variable | retired_ore | 25 | ELEMENT_PAIR/*.json · __ore.retired_base_personal | Retired content, kept in the station. |   |
| `ore.ELEMENT_PAIR.backlog_dips_tg_pattern` | variable | retired_ore | 30 | ELEMENT_PAIR/*.json · __ore.backlog_dips_tg_pattern | Retired content, kept in the station. |   |
| `ore.ELEMENT_PAIR.retired_v3_definition_catalyst` | variable | retired_ore | 25 | ELEMENT_PAIR/*.json · __ore.retired_v3_definition_catalyst | Retired content, kept in the station. |   |
| `ore.ELEMENT_PAIR.retired_v3_definition_friction` | variable | retired_ore | 25 | ELEMENT_PAIR/*.json · __ore.retired_v3_definition_friction | Retired content, kept in the station. |   |
| `ore.ELEMENT_PAIR.retired_2026-11-29_humanized` | variable | retired_ore | 252 | ELEMENT_PAIR/*.json · __ore.retired_2026-11-29_humanized | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field ELEMENT_PAIR.carry. the live field ELEMENT_PAIR.mechanism. the live field ELEMENT_PAIR.mechanism_yin. the live field ELEMENT_PAIR.carry_yin. the live field ELEMENT_PAIR.function |
| `ore.ELEMENT_PAIR.retired_2026-12-01_beta1_audit` | variable | retired_ore | 32 | ELEMENT_PAIR/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK DM-T07 | the live field ELEMENT_PAIR.mechanism_yin. the live field ELEMENT_PAIR.mechanism. the live field ELEMENT_PAIR.cta_verdict. the live field ELEMENT_PAIR.story. the live field ELEMENT_PAIR.function. the live field ELEMENT_PAIR.carry |
| `ore.ELEMENT_PAIR.retired_2026-09-21_overlaps.in_candidates` | variable | retired_ore | 5 | ELEMENT_PAIR/*.json · __ore.retired_2026-09-21_overlaps | Retired content, kept in the station. | the live field ELEMENT_PAIR.carry. the live field ELEMENT_PAIR.mechanism |
| `ore.ELEMENT_PAIR.retired_bonds_dip` | variable | retired_ore | 10 | ELEMENT_PAIR/*.json · __ore.retired_bonds_dip | Retired content, kept in the station. |   |
| `ore.ELEMENT_PAIR.retired_2026-09-20_evaluation_rulings.in_candidates` | variable | retired_ore | 12 | ELEMENT_PAIR/*.json · __ore.retired_2026-09-20_evaluation_rulings | Retired content, kept in the station. | the live field ELEMENT_PAIR.carry. the live field ELEMENT_PAIR.mechanism. the live field ELEMENT_PAIR.function |

## Classes held inside this folder (1)

The files of this folder also hold the content of one other class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `ELEMENT_PAIR_CARRY_STATE` | Element pair by carry state | 115 | NEW, to home, held in ELEMENT_PAIR | 2 |

### NEW AXIS, WRITTEN, NEEDS A HOME · ELEMENT·PAIR·CARRY_STATE × 115: Element pair by carry state

**New axis, held inside the folder `ELEMENT_PAIR`.** The class had no name of its own. Its 2 variables all sit in the files of this folder. It gets no second folder: one class keeps one home.

|   |   |
|---|---|
| Axis | `ELEMENT_PAIR_CARRY_STATE`, shown as ELEMENT·PAIR·CARRY_STATE |
| Name | Element pair by carry state |
| Kind | compound |
| Count | 115 |
| Made of | `ELEMENT_PAIR` × 25, `CARRY_STATE` × 8 |
| Cells cut | 85 cut of 200: 35 cells do not exist (unrooted is the core's alone, and wide, missing and spared belong to another element), and the 50 catalyst and friction cells have no reader (journeyData.js stateTurn reads six states) |
| Members | `木_木_thin`, `木_木_excess`, `木_木_unrooted`, `木_火_wide`, `木_火_missing`, `木_火_spared`, `木_火_thin`, `木_火_excess`, `木_土_wide`, `木_土_missing`, `木_土_spared`, `木_土_thin`, `木_土_excess`, `木_金_wide`, `木_金_missing`, `木_金_spared`, `木_金_thin`, `木_金_excess`, `木_水_wide`, `木_水_missing`, `木_水_spared`, `木_水_thin`, `木_水_excess`, `火_木_wide`, `火_木_missing`, `火_木_spared`, `火_木_thin`, `火_木_excess`, `火_火_thin`, `火_火_excess`, `火_火_unrooted`, `火_土_wide`, `火_土_missing`, `火_土_spared`, `火_土_thin`, `火_土_excess`, `火_金_wide`, `火_金_missing`, `火_金_spared`, `火_金_thin`, `火_金_excess`, `火_水_wide`, `火_水_missing`, `火_水_spared`, `火_水_thin`, `火_水_excess`, `土_木_wide`, `土_木_missing`, `土_木_spared`, `土_木_thin`, `土_木_excess`, `土_火_wide`, `土_火_missing`, `土_火_spared`, `土_火_thin`, `土_火_excess`, `土_土_thin`, `土_土_excess`, `土_土_unrooted`, `土_金_wide`, `土_金_missing`, `土_金_spared`, `土_金_thin`, `土_金_excess`, `土_水_wide`, `土_水_missing`, `土_水_spared`, `土_水_thin`, `土_水_excess`, `金_木_wide`, `金_木_missing`, `金_木_spared`, `金_木_thin`, `金_木_excess`, `金_火_wide`, `金_火_missing`, `金_火_spared`, `金_火_thin`, `金_火_excess`, `金_土_wide`, `金_土_missing`, `金_土_spared`, `金_土_thin`, `金_土_excess`, `金_金_thin`, `金_金_excess`, `金_金_unrooted`, `金_水_wide`, `金_水_missing`, `金_水_spared`, `金_水_thin`, `金_水_excess`, `水_木_wide`, `水_木_missing`, `水_木_spared`, `水_木_thin`, `水_木_excess`, `水_火_wide`, `水_火_missing`, `水_火_spared`, `水_火_thin`, `水_火_excess`, `水_土_wide`, `水_土_missing`, `水_土_spared`, `水_土_thin`, `水_土_excess`, `水_金_wide`, `水_金_missing`, `水_金_spared`, `水_金_thin`, `水_金_excess`, `水_水_thin`, `水_水_excess`, `水_水_unrooted` |
| Basis | A pair of elements read by how the chart holds the energy: too little of one it wants, too much of one it does not, or a core with no root. |
| Proof of the count | src/components/journey/journeyData.js · CARRY_POLES:306. Engine: dense run: 115 of 115 cells met |
| Station folder | `by_axis/json/ELEMENT_PAIR/` |
| Folder of its templates | `by_axis/json/ELEMENT_PAIR/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder of its own in the station and no name in REA_01: its content is held today inside the folder ELEMENT_PAIR (ruling 55). To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: One of its parts is a computed state (CARRY_STATE). |

#### Variables homed here (2)

##### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`ELEMENT_PAIR.carry`](../../../by_variable/md/carry.md) | Carry line (the state of an energy and its step) | text.reading | ELEMENT·PAIR·CARRY_STATE × 115 | 2 | 1 | 230 | 230 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `carry` | reading.energy.fn.remedy |
| [`ELEMENT_PAIR.carry_yin`](../../../by_variable/md/carry_yin.md) | Carry line, the yin Day Master's own wording | text.reading | ELEMENT·PAIR·CARRY_STATE × 115 (8 to write) | 2 | 1 | 16 | 16 | 0 | live | this folder: `ELEMENT_PAIR/*.json`, key `carry_yin` | reading.energy.fn.remedy |

#### New since the Beta 1 design (0)

None. The old map named every variable of this class.

#### Obsolete here (0)

None.

## Retired sets (10)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 10 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (10)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`ELEMENT_PAIR.mechanism.template.json`](ELEMENT_PAIR.mechanism.template.json) | [`ELEMENT_PAIR.mechanism`](../../../by_variable/md/mechanism.md) | `ELEMENT_PAIR` | 100 | 100 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.function.template.json`](ELEMENT_PAIR.function.template.json) | [`ELEMENT_PAIR.function`](../../../by_variable/md/function.md) | `ELEMENT_PAIR` | 175 | 175 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.cta_verdict.template.json`](ELEMENT_PAIR.cta_verdict.template.json) | [`ELEMENT_PAIR.cta_verdict`](../../../by_variable/md/cta_verdict.md) | `ELEMENT_PAIR` | 25 | 25 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.carry.template.json`](ELEMENT_PAIR.carry.template.json) | [`ELEMENT_PAIR.carry`](../../../by_variable/md/carry.md) | `ELEMENT_PAIR_CARRY_STATE` | 330 | 330 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.carry_yin.template.json`](ELEMENT_PAIR.carry_yin.template.json) | [`ELEMENT_PAIR.carry_yin`](../../../by_variable/md/carry_yin.md) | `ELEMENT_PAIR_CARRY_STATE` | 267 | 53 | 0 | 0 | 214 |
| [`ELEMENT_PAIR.mechanism_yin.template.json`](ELEMENT_PAIR.mechanism_yin.template.json) | [`ELEMENT_PAIR.mechanism_yin`](../../../by_variable/md/mechanism_yin.md) | `ELEMENT_PAIR` | 75 | 46 | 0 | 0 | 29 |
| [`ELEMENT_PAIR.head.template.json`](ELEMENT_PAIR.head.template.json) | [`ELEMENT_PAIR.head`](../../../by_variable/md/head.md) | `ELEMENT_PAIR` | 25 | 25 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.head_yin.template.json`](ELEMENT_PAIR.head_yin.template.json) | [`ELEMENT_PAIR.head_yin`](../../../by_variable/md/head_yin.md) | `ELEMENT_PAIR` | 25 | 25 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.story.template.json`](ELEMENT_PAIR.story.template.json) | [`ELEMENT_PAIR.story`](../../../by_variable/md/story.md) | `ELEMENT_PAIR` | 25 | 25 | 0 | 0 | 0 |
| [`ELEMENT_PAIR.story_yin.template.json`](ELEMENT_PAIR.story_yin.template.json) | [`ELEMENT_PAIR.story_yin`](../../../by_variable/md/story_yin.md) | `ELEMENT_PAIR` | 25 | 25 | 0 | 0 | 0 |
