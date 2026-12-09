# AXIS · FAMILY × 5: Function (the five families of the ten gods)

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 6 of its 14 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `FAMILY`, shown as FAMILY |
| Name | Function (the five families of the ten gods) |
| Kind | primitive |
| Count | 5 |
| Members | `body`, `mind`, `expression`, `action`, `order` |
| Other keys for a member | `body` = self, own, 比劫, Core. `mind` = resource, seal, feeds you, 印, Root, feeds. `expression` = output, you feed, 食傷, Voice. `action` = wealth, you shape, 財, Drive, you tame. `order` = officer, shapes you, 官殺, Duty, tames |
| Basis | The ten gods in their five families (比劫, 印, 食傷, 財, 官殺). It is the same class as the five relations an element can hold to the Day Master. The app names them the five functions: Body, Mind, Expression, Action, Order. |
| Proof of the count | src/content/k2.js · K2_FUNCTIONS:33. aliases (ruling 3): body = self = own = 比劫. mind = resource = seal = feeds you = feeds = 印. expression = output = you feed = 食傷. action = wealth = you shape = you tame = 財. order = officer = shapes you = tames = 官殺. feeds, tames and you tame were added on 7 December 2026 (B29), for the keys of RELATION_LABELS. journeyData.js FAMILY_FN keys: self, resource, output, wealth, officer. mergedReading.js RELATION_LABELS keys: own, feeds, tames, you_feed, you_tame. engine/almanac/index.js FN_OF_FAMILY uses seal for resource. The station folders FAMILY and FUNCTION_METRICS are both keyed by it |
| Station folder | `by_axis/json/FAMILY/` |
| Folder of its templates | `by_axis/json/FAMILY/` |
| Status | live |
| Flags | `AXIS_CHANGED`: REA_01 names the five as Core, Root, Drive, Voice, Duty and calls the class retired from live surfaces. The code keys them five ways (K2_FUNCTIONS, FAMILY_FN, RELATION_LABELS, FN_OF_FAMILY, the chartDepth FAMILY map) and every page of the new design draws them as the five functions. |
| Part of | `FAMILY_VOLUME`, `FAMILY_LEVEL_BAND`, `FAMILY_POLE`, `FAMILY_BRIDGE`, `FAMILY_DIRECTION`, `FAMILY_GATE_DIRECTION`, `FAMILY_DOMAIN_DIRECTION`, `CONDITION_FAMILY`, `FAMILY_ENERGY_STATE`, `FAMILY_PERIOD_POLE`, `YEAR_REACTION_FAMILY`, `FUNCTION_MEASURE` |
| Note | The station folder FUNCTION_METRICS is keyed by this axis too. |

## Variables homed here (14)

### Text (13)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_cycle_line · relation_labels`](../../../by_variable/md/tpl_cycle_line.relation_labels.md) | Relation label (what an element is to you) | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_cycle_line.json`, key `relation_labels` | reading.catalogue, reading.sheet |
| [`code.journeyData.REL_HEAD_FALLBACK`](../../../by_variable/md/rel_head_fallback.md) | Headline pattern of an energy, used where a pair has no headline | text.template | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | dormant | this folder: `FAMILY/*.json`, key `rel_head_fallback` | no page |
| [`tpl_depth · TEMPLATED · rescue`](../../../by_variable/md/tpl_depth.TEMPLATED.rescue.md) | What protects the structure | text.template | FAMILY × 5 (4 to write) | 3 | 1 | 12 | 12 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["TEMPLATED tpl_depth · rescue.officer"] and its family` | guidance.blueprint.structure |
| [`tpl_ladder · function_plain`](../../../by_variable/md/tpl_ladder.function_plain.md) | Function in plain words | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `function_plain` | reading.daymaster.five |
| [`tpl_ladder · function_short`](../../../by_variable/md/tpl_ladder.function_short.md) | Function, short | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `function_short` | revelation.story.model |
| [`tpl_ladder · mode_plain`](../../../by_variable/md/tpl_ladder.mode_plain.md) | Mode in plain words | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `mode_plain` | revelation.story.rx, reading.daymaster.type, reading.dm.type |
| [`tpl_ladder · need_phrase`](../../../by_variable/md/tpl_ladder.need_phrase.md) | Need phrase | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `need_phrase` | revelation.story.rx, reading.daymaster.type, reading.dm.type |
| [`tpl_type · mode`](../../../by_variable/md/tpl_type.mode.md) | Mode of the type line | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_type.json`, key `mode` | reading.catalogue, reading.daymaster.type, reading.dm.type |
| [`code.dailyGuidance.RELATIONS`](../../../by_variable/md/day_relation.md) | Daily guidance lines sent to the Mentor | text.reading | FAMILY × 5 | 9 | 1 | 45 | 45 | 0 | live | this folder: `FAMILY/*.json`, key `day_relation` | guidance.mentor |
| [`code.k2.K2_FUNCTIONS`](../../../by_variable/md/function_label.md) | Function name (Body, Mind, Expression, Action, Order) | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | this folder: `FAMILY/*.json`, key `function_label`. Also in: components/reading/chaptersResolve.js:62 (the name Body typed as the word a Life Chapters energy falls back to, here and at line 64. ChaptersViews.jsx prints it.). components/journey/ChaptersViews.jsx:26 FNI (the five names typed as the keys the icon of a function is found by. The key is the printed word, lines 154 and 234.). components/journey/FnMark.jsx:22 FN_KEY (the five names typed as keys: the function a printed name stands for.). components/journey/FnMark.jsx:23 FN_SPLIT (the five names typed in the pattern a printed line is split on, to lead each name with its icon.). components/journey/RunSequence.jsx:129 (two of the names typed: the printed name of a function is tested against them to sort the balance.). components/journey/V5Views.jsx:202 (the same test as RunSequence.jsx:129.). components/reading/ReadingDayMasterCard.jsx:88 (the five names typed in the label of the balance read to a screen reader.) | revelation.story.energy, revelation.story.model, revelation.story.rx, reading.catalogue, reading.daymaster.five, reading.daymaster.type and 25 more |
| [`code.EnergyJourney.RelationMark`](../../../by_variable/md/relation_mark.md) | Caption of the relation mark (You feed Fire, Water feeds you, You shape Earth, Metal shapes you) | text.template | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | this folder: `FAMILY/*.json`, key `relation_mark`. Also in: components/journey/EnergyJourney.jsx:193 said (the caption, and the core form at line 189. A mark between two energies that are not the core keeps its words in JSX. The app reads this code copy until its B26 batch switches the screen.) | reading.energy, reading.energy.own.nature, reading.sheet |
| [`code.chaptersResolve.FN_WORD`](../../../by_variable/md/fn_word.md) | A function in a few plain words (your own energy, thinking and support, ...) | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | this folder: `FAMILY/*.json`, key `fn_word` | guidance.chapters.chapter |
| [`code.depthResolve.FAMILY_NOUN`](../../../by_variable/md/family_noun.md) | What an element is to the reader, as a noun phrase (what you earn, what you think, your own strength, what you make, what you answer to) | text.vocab | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | this folder: `FAMILY/*.json`, key `family_noun` | guidance.blueprint.runs |

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.fn`](../../../by_variable/md/icon.fn.md) | Function mark | icon | FAMILY × 5 | 1 | 1 | 5 | 5 | 0 | live | icons: `src/icons/readingIcons.js`, fn-action, fn-body, fn-expression, fn-mind, fn-order | reading.dm.energies, reading.dm.run, reading.energy, reading.energy.fn.keywords, reading.energy.fn.measures, reading.energy.fn.open and 7 more |

## New since the Beta 1 design (13)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.journeyData.REL_HEAD_FALLBACK`](../../../by_variable/md/rel_head_fallback.md) (text.template, dormant): Headline pattern of an energy, used where a pair has no headline
- [`tpl_depth · TEMPLATED · rescue`](../../../by_variable/md/tpl_depth.TEMPLATED.rescue.md) (text.template, live): What protects the structure
- [`tpl_ladder · function_plain`](../../../by_variable/md/tpl_ladder.function_plain.md) (text.vocab, live): Function in plain words
- [`tpl_ladder · function_short`](../../../by_variable/md/tpl_ladder.function_short.md) (text.vocab, live): Function, short
- [`tpl_ladder · mode_plain`](../../../by_variable/md/tpl_ladder.mode_plain.md) (text.vocab, live): Mode in plain words
- [`tpl_ladder · need_phrase`](../../../by_variable/md/tpl_ladder.need_phrase.md) (text.vocab, live): Need phrase
- [`tpl_type · mode`](../../../by_variable/md/tpl_type.mode.md) (text.vocab, live): Mode of the type line
- [`icon.fn`](../../../by_variable/md/icon.fn.md) (icon, live): Function mark
- [`code.dailyGuidance.RELATIONS`](../../../by_variable/md/day_relation.md) (text.reading, live): Daily guidance lines sent to the Mentor
- [`code.k2.K2_FUNCTIONS`](../../../by_variable/md/function_label.md) (text.vocab, live): Function name (Body, Mind, Expression, Action, Order)
- [`code.EnergyJourney.RelationMark`](../../../by_variable/md/relation_mark.md) (text.template, live): Caption of the relation mark (You feed Fire, Water feeds you, You shape Earth, Metal shapes you)
- [`code.chaptersResolve.FN_WORD`](../../../by_variable/md/fn_word.md) (text.vocab, live): A function in a few plain words (your own energy, thinking and support, ...)
- [`code.depthResolve.FAMILY_NOUN`](../../../by_variable/md/family_noun.md) (text.vocab, live): What an element is to the reader, as a noun phrase (what you earn, what you think, your own strength, what you make, what you answer to)

## Obsolete here (7)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `FAMILY.relation_noun` | variable | written_no_page | 5 | FAMILY/*.json · candidates.relation_noun | Written, and no page of the new design draws it (ruling 11). no reader in code: its table (journeyData.js · RELATION_NOUN, reading/surfaceContent.js · ROLE_CFG) is used by no screen, resolver or engine file |   |
| `FAMILY.shadow_noun` | variable | written_no_page | 5 | FAMILY/*.json · candidates.shadow_noun | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: SHADOW_NOUN (journeyData.js:46) has no importer. The label match was the domain measure named Weight (QA S3) |   |
| `FAMILY.family_line` | variable | written_no_page | 5 | FAMILY/*.json · candidates.family_line | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: FAMILY_LINE is defined in journeyData.js and used nowhere |   |
| `FUNCTION_METRICS.element_note` | variable | written_no_page | 5 | FUNCTION_METRICS/*.json · candidates.element_note | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: metrics.js carries element_note and no file names it |   |
| `tpl_cycle_line · family_teams` | variable | written_no_page | 5 | TEMPLATED/tpl_cycle_line.json · candidates.family_teams | Written, and no page of the new design draws it (ruling 11). no reader in code: its table (cycles.js · FAMILY_TEAM) is used by no screen, resolver or engine file |   |
| `ore.FAMILY.retired_2026-11-29_humanized` | variable | retired_ore | 5 | FAMILY/*.json · __ore.retired_2026-11-29_humanized | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field FAMILY.family_line |
| `image.function_painting` | image | image_unused | 5 | Elementum_App/public/concept-arts/sections/fn_{fn}.png | FN_ART is defined in EnergyJourney.jsx:27 and never called |   |

## Keys in this folder's files (1)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `FAMILY.family_key` | `FAMILY` | 5 | the code key of a family (self, wealth, officer and so on) |

## Retired sets (1)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 1 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (14)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_cycle_line.relation_labels.template.json`](tpl_cycle_line.relation_labels.template.json) | [`tpl_cycle_line · relation_labels`](../../../by_variable/md/tpl_cycle_line.relation_labels.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`code.journeyData.REL_HEAD_FALLBACK.template.json`](code.journeyData.REL_HEAD_FALLBACK.template.json) | [`code.journeyData.REL_HEAD_FALLBACK`](../../../by_variable/md/rel_head_fallback.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`tpl_depth.TEMPLATED.rescue.template.json`](tpl_depth.TEMPLATED.rescue.template.json) | [`tpl_depth · TEMPLATED · rescue`](../../../by_variable/md/tpl_depth.TEMPLATED.rescue.md) | `FAMILY` | 15 | 12 | 0 | 0 | 3 |
| [`tpl_ladder.function_plain.template.json`](tpl_ladder.function_plain.template.json) | [`tpl_ladder · function_plain`](../../../by_variable/md/tpl_ladder.function_plain.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`tpl_ladder.function_short.template.json`](tpl_ladder.function_short.template.json) | [`tpl_ladder · function_short`](../../../by_variable/md/tpl_ladder.function_short.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`tpl_ladder.mode_plain.template.json`](tpl_ladder.mode_plain.template.json) | [`tpl_ladder · mode_plain`](../../../by_variable/md/tpl_ladder.mode_plain.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`tpl_ladder.need_phrase.template.json`](tpl_ladder.need_phrase.template.json) | [`tpl_ladder · need_phrase`](../../../by_variable/md/tpl_ladder.need_phrase.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`tpl_type.mode.template.json`](tpl_type.mode.template.json) | [`tpl_type · mode`](../../../by_variable/md/tpl_type.mode.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`icon.fn.template.json`](icon.fn.template.json) | [`icon.fn`](../../../by_variable/md/icon.fn.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`code.dailyGuidance.RELATIONS.template.json`](code.dailyGuidance.RELATIONS.template.json) | [`code.dailyGuidance.RELATIONS`](../../../by_variable/md/day_relation.md) | `FAMILY` | 45 | 45 | 0 | 0 | 0 |
| [`code.k2.K2_FUNCTIONS.template.json`](code.k2.K2_FUNCTIONS.template.json) | [`code.k2.K2_FUNCTIONS`](../../../by_variable/md/function_label.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`code.EnergyJourney.RelationMark.template.json`](code.EnergyJourney.RelationMark.template.json) | [`code.EnergyJourney.RelationMark`](../../../by_variable/md/relation_mark.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`code.chaptersResolve.FN_WORD.template.json`](code.chaptersResolve.FN_WORD.template.json) | [`code.chaptersResolve.FN_WORD`](../../../by_variable/md/fn_word.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
| [`code.depthResolve.FAMILY_NOUN.template.json`](code.depthResolve.FAMILY_NOUN.template.json) | [`code.depthResolve.FAMILY_NOUN`](../../../by_variable/md/family_noun.md) | `FAMILY` | 5 | 5 | 0 | 0 | 0 |
