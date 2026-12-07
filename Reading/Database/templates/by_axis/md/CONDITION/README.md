# AXIS · CONDITION × 3: The condition of the Day Master

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 7 of its 10 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `CONDITION`, shown as CONDITION |
| Name | The condition of the Day Master |
| Kind | primitive |
| Count | 3 |
| Members | `Overfueled`, `Balanced`, `Underfueled` |
| Other keys for a member | `Overfueled` = concentrated. `Balanced` = balanced. `Underfueled` = open |
| Alias set | `BAND`: The condition under the engine keys (concentrated, balanced, open). An alias set of CONDITION. REA_01 names it as the second part of STEM·BAND. |
| Basis | 身强 身弱: whether the Day Master takes in more than it spends. The strength test gives three readings: Overfueled, Balanced, Underfueled. |
| Proof of the count | src/components/journey/journeyData.js · CONDITION:123. keyed by band: concentrated, balanced, open (contract BANDS). APPROACH adds 2 remedy terms: Channel, Refill. The station folder CONDITION holds 5 files = 3 conditions + 2 remedies |
| Station folder | `by_axis/json/CONDITION/` |
| Folder of its templates | `by_axis/json/CONDITION/` |
| Status | live |
| Flags | `AXIS_CHANGED`: REA_01 and REA_03 give CONDITION ×3 (+2). The code has two classes, CONDITION 3 and REMEDY 2, and the folder CONDITION holds both (ruling 2). |
| Part of | `STEM_BAND`, `CONDITION_FAMILY`, `STEM_BAND_PATTERN` |

## Variables homed here (10)

### Text (9)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`CONDITION.term`](../../../by_variable/md/term.md) | Condition name | text.vocab | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | this folder: `CONDITION/*.json`, key `term` | reading.catalogue, reading.dm.condition, reading.dm.run, reading.share, reading.wordsheet |
| [`CONDITION.defline`](../../../by_variable/md/defline.md) | Condition definition line | text.reading | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | this folder: `CONDITION/*.json`, key `defline` | reading.wordsheet |
| [`CONDITION.fold_verdict`](../../../by_variable/md/fold_verdict.md) | Condition fold label | text.vocab | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | this folder: `CONDITION/*.json`, key `fold_verdict` | reading.wordsheet |
| [`CONDITION.reading`](../../../by_variable/md/reading.md) | Condition reading (how the Day Master runs) | text.reading | CONDITION × 3 | 19 | 1 | 55 | 55 | 0 | live | this folder: `CONDITION/*.json`, key `reading` | reading.dm.condition, reading.dm.energies, reading.dm.run |
| [`CONDITION.run_line`](../../../by_variable/md/run_line.md) | Run line (how you are running) | text.template | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | dormant | this folder: `CONDITION/*.json`, key `run_line` | no page |
| [`CONDITION.run_short`](../../../by_variable/md/run_short.md) | Run line, short | text.reading | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | this folder: `CONDITION/*.json`, key `run_short` | reading.dm.run |
| [`CONDITION.run_headline`](../../../by_variable/md/run_headline.md) | Run headline | text.template | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | this folder: `CONDITION/*.json`, key `run_headline` | reading.dm.run |
| [`tpl_ladder · condition`](../../../by_variable/md/tpl_ladder.condition.md) | Condition block of the ladder (heading, body, step) | text.reading | CONDITION × 3 | 3 | 1 | 9 | 9 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `condition` | revelation.story.cond, reading.daymaster.run |
| [`tpl_now_line · core`](../../../by_variable/md/tpl_now_line.core.md) | Now line of the core | text.reading | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | station: `TEMPLATED/tpl_now_line.json`, key `core` | reading.dm.energies |

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.ic-condition`](../../../by_variable/md/icon.ic-condition.md) | Condition mark | icon | CONDITION × 3 | 1 | 1 | 3 | 3 | 0 | live | icons: `src/icons/readingIcons.js`, ic-balanced, ic-charged, ic-receptive | reading.catalogue, reading.daymaster.five, reading.dm.run, reading.energy, reading.energy.fn.remedy, reading.energy.fn.where and 3 more |

## New since the Beta 1 design (7)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`CONDITION.reading`](../../../by_variable/md/reading.md) (text.reading, live): Condition reading (how the Day Master runs)
- [`CONDITION.run_line`](../../../by_variable/md/run_line.md) (text.template, dormant): Run line (how you are running)
- [`CONDITION.run_short`](../../../by_variable/md/run_short.md) (text.reading, live): Run line, short
- [`CONDITION.run_headline`](../../../by_variable/md/run_headline.md) (text.template, live): Run headline
- [`tpl_ladder · condition`](../../../by_variable/md/tpl_ladder.condition.md) (text.reading, live): Condition block of the ladder (heading, body, step)
- [`tpl_now_line · core`](../../../by_variable/md/tpl_now_line.core.md) (text.reading, live): Now line of the core
- [`icon.ic-condition`](../../../by_variable/md/icon.ic-condition.md) (icon, live): Condition mark

## Obsolete here (4)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `CONDITION.zh` | variable | written_no_page | 5 | CONDITION/*.json · candidates.zh | Written, and no page of the new design draws it (ruling 11). no reader in code: no table in src holds its text |   |
| `CONDITION.cond_tail` | variable | written_no_page | 3 | CONDITION/*.json · candidates.cond_tail | Written, and no page of the new design draws it (ruling 11). settled from the code: journeyData.js:546 puts condTail on the model and no component reads it (condTail is named in no other file). The text a walk matched is shared word for word with another variable |   |
| `ore.CONDITION.retired_2026-11-29_humanized` | variable | retired_ore | 5 | CONDITION/*.json · __ore.retired_2026-11-29_humanized | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field CONDITION.defline |
| `ore.CONDITION.retired_2026-12-01_beta1_audit` | variable | retired_ore | 5 | CONDITION/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK DM-T03 | the live field CONDITION.reading |

## Classes held inside this folder (1)

The files of this folder also hold the content of one other class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `REMEDY` | The remedy | 2 | EXISTS, held in CONDITION | 2 |

### AXIS · REMEDY × 2: The remedy

|   |   |
|---|---|
| Axis | `REMEDY`, shown as REMEDY |
| Name | The remedy |
| Kind | primitive |
| Count | 2 |
| Members | `Channel`, `Refill` |
| Basis | The cure for a Day Master out of balance: a strong one is drained or checked (Channel), a weak one is fed (Refill). A Balanced chart needs neither, so the class has two members. |
| Proof of the count | src/components/journey/journeyData.js · APPROACH:124. APPROACH has 3 keys by band. The balanced one is null, so 2 terms |
| Station folder | `by_axis/json/CONDITION/` |
| Folder of its templates | `by_axis/json/CONDITION/` |
| Status | live |
| Flags | `AXIS_CHANGED`: REA_01 and REA_03 give the two remedies as (+2) under CONDITION. The code has them as a class of their own (journeyData.js APPROACH), and the map records REMEDY as its own axis (ruling 2). |
| Note | Held in the folder CONDITION as channel.json and refill.json (ruling 2). |

#### Variables homed here (2)

##### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`CONDITION.appr_tail`](../../../by_variable/md/appr_tail.md) | Remedy tail line | text.reading | REMEDY × 2 | 1 | 1 | 2 | 2 | 0 | live | this folder: `CONDITION/*.json`, key `appr_tail` | reading.wordsheet |
| [`REMEDY.term`](../../../by_variable/md/term.md) | Remedy name (Channel, Refill) | text.vocab | REMEDY × 2 | 1 | 1 | 2 | 2 | 0 | live | this folder: `CONDITION/{channel,refill}.json`, key `term` | reading.wordsheet |

#### New since the Beta 1 design (0)

None. The old map named every variable of this class.

#### Obsolete here (3)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `icon.ic-channel` | icon | icon_unused | 1 | src/components/journey/journeyDefs.js BASE_DEFS (jny-) | Remedies (older): no page of the new design draws it. |   |
| `icon.ic-fuel` | icon | icon_unused | 1 | src/components/journey/journeyDefs.js BASE_DEFS (jny-) | Remedies (older): no page of the new design draws it. |   |
| `REMEDY.defline` | variable | written_no_page | 2 | CONDITION/{channel,refill}.json · candidates.defline | Written, and no code reads it. journeyData.js:128 DEFLINE holds the Channel and Refill lines, and its only readers (journeyData.js:273, JourneyStage.jsx:844) look up a condition, never a remedy. The base named the wordsheet as its reader. That page draws CONDITION.defline with CONDITION.appr_tail. |   |

## Keys in this folder's files (2)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `CONDITION.kind` | `REMEDY` | 2 | marks a remedy term apart from a condition |
| `CONDITION.remedy` | `CONDITION` | 3 | which remedy a condition takes |

## Retired sets (2)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 2 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (12)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`CONDITION.term.template.json`](CONDITION.term.template.json) | [`CONDITION.term`](../../../by_variable/md/term.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`CONDITION.defline.template.json`](CONDITION.defline.template.json) | [`CONDITION.defline`](../../../by_variable/md/defline.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`CONDITION.fold_verdict.template.json`](CONDITION.fold_verdict.template.json) | [`CONDITION.fold_verdict`](../../../by_variable/md/fold_verdict.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`CONDITION.reading.template.json`](CONDITION.reading.template.json) | [`CONDITION.reading`](../../../by_variable/md/reading.md) | `CONDITION` | 57 | 55 | 0 | 0 | 2 |
| [`CONDITION.run_line.template.json`](CONDITION.run_line.template.json) | [`CONDITION.run_line`](../../../by_variable/md/run_line.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`CONDITION.run_short.template.json`](CONDITION.run_short.template.json) | [`CONDITION.run_short`](../../../by_variable/md/run_short.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`CONDITION.run_headline.template.json`](CONDITION.run_headline.template.json) | [`CONDITION.run_headline`](../../../by_variable/md/run_headline.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`CONDITION.appr_tail.template.json`](CONDITION.appr_tail.template.json) | [`CONDITION.appr_tail`](../../../by_variable/md/appr_tail.md) | `REMEDY` | 2 | 2 | 0 | 0 | 0 |
| [`REMEDY.term.template.json`](REMEDY.term.template.json) | [`REMEDY.term`](../../../by_variable/md/term.md) | `REMEDY` | 2 | 2 | 0 | 0 | 0 |
| [`tpl_ladder.condition.template.json`](tpl_ladder.condition.template.json) | [`tpl_ladder · condition`](../../../by_variable/md/tpl_ladder.condition.md) | `CONDITION` | 9 | 9 | 0 | 0 | 0 |
| [`tpl_now_line.core.template.json`](tpl_now_line.core.template.json) | [`tpl_now_line · core`](../../../by_variable/md/tpl_now_line.core.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
| [`icon.ic-condition.template.json`](icon.ic-condition.template.json) | [`icon.ic-condition`](../../../by_variable/md/icon.ic-condition.md) | `CONDITION` | 3 | 3 | 0 | 0 | 0 |
