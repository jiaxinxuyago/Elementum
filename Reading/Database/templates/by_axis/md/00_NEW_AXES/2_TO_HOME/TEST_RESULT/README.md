# NEW AXIS, WRITTEN, NEEDS A HOME · TEST_RESULT × 3: The result of one strength test

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `TEST_RESULT`, shown as TEST_RESULT |
| Name | The result of one strength test |
| Kind | computed |
| Count | 3 |
| Members | `pass`, `pass_same`, `fail` |
| Basis | How one of the three strength tests (得令 season, 得地 root, 得势 allies) comes out: passed, passed because the season is the Day Master's own element, or failed. |
| Proof of the count | src/content/mergedReading.js · CODEX_TESTS:209. Engine: main run: each of the three tests met passed and failed |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/TEST_RESULT/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 3 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A computed outcome (ruling 23). |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_codex_tests · season`](../../../../../by_variable/md/tpl_codex_tests.season.md) | Season test line (得令) | text.template | TEST_RESULT × 3 | 1 | 1 | 3 | 3 | 0 | live | station: `TEMPLATED/tpl_codex_tests.json`, key `season` | reading.dm.run |
| [`tpl_codex_tests · root`](../../../../../by_variable/md/tpl_codex_tests.root.md) | Root test line (得地) | text.template | TEST_RESULT × 3 (2 to write) | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_codex_tests.json`, key `root` | reading.dm.run |
| [`tpl_codex_tests · allies`](../../../../../by_variable/md/tpl_codex_tests.allies.md) | Allies test line (得势) | text.template | TEST_RESULT × 3 (2 to write) | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_codex_tests.json`, key `allies` | reading.dm.run |

## New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_codex_tests · season`](../../../../../by_variable/md/tpl_codex_tests.season.md) (text.template, live): Season test line (得令)
- [`tpl_codex_tests · root`](../../../../../by_variable/md/tpl_codex_tests.root.md) (text.template, live): Root test line (得地)
- [`tpl_codex_tests · allies`](../../../../../by_variable/md/tpl_codex_tests.allies.md) (text.template, live): Allies test line (得势)

## Obsolete here (0)

None.

## Placeholder templates in this folder (3)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_codex_tests.season.template.json`](tpl_codex_tests.season.template.json) | [`tpl_codex_tests · season`](../../../../../by_variable/md/tpl_codex_tests.season.md) | `TEST_RESULT` | 3 | 3 | 0 | 0 | 0 |
| [`tpl_codex_tests.root.template.json`](tpl_codex_tests.root.template.json) | [`tpl_codex_tests · root`](../../../../../by_variable/md/tpl_codex_tests.root.md) | `TEST_RESULT` | 3 | 2 | 0 | 0 | 1 |
| [`tpl_codex_tests.allies.template.json`](tpl_codex_tests.allies.template.json) | [`tpl_codex_tests · allies`](../../../../../by_variable/md/tpl_codex_tests.allies.md) | `TEST_RESULT` | 3 | 2 | 0 | 0 | 1 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/TEST_RESULT/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
