# AXIS · STEM × 10: The ten Day Masters

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 12 of its 17 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `STEM`, shown as STEM |
| Name | The ten Day Masters |
| Kind | primitive |
| Count | 10 |
| Members | `甲`, `乙`, `丙`, `丁`, `戊`, `己`, `庚`, `辛`, `壬`, `癸` |
| Basis | 天干: the ten heavenly stems, five elements by two polarities. The day stem is the Day Master (日主), so there are ten Day Master archetypes. |
| Proof of the count | src/engine/calculator.js · HS:28. STEM_ELEM maps each to one of 5 elements, STEM_YIN to a polarity: 5 x 2 = 10 |
| Station folder | `by_axis/json/STEM/` |
| Folder of its templates | `by_axis/json/STEM/` |
| Status | live |
| Flags | none |
| Part of | `STEM_BAND`, `STEM_ELEMENT`, `STEM_MONTH`, `JIAZI`, `STEM_BAND_PATTERN` |

## Variables homed here (17)

### Text (12)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`STEM.archetype_name`](../../../by_variable/md/archetype_name.md) | Day Master archetype name | text.vocab | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `STEM/*.json`, key `archetype_name`. Also in: components/onboarding/WelcomeScreen.jsx:19 WELCOME_PLATES (a code copy the welcome screen reads). components/dashboard/UpgradeModal.jsx:31 ARCHETYPE_NAMES (a code copy the upgrade welcome reads) | firstrun.welcome, revelation.naming, revelation.story.model, revelation.story.rx, revelation.story.who, reading.catalogue and 25 more |
| [`STEM.manifesto`](../../../by_variable/md/manifesto.md) | Day Master manifesto | text.reading | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `STEM/*.json`, key `manifesto` | reading.daymaster.head, reading.dm.line, guidance.mentor |
| [`STEM.inscription`](../../../by_variable/md/inscription.md) | Day Master inscription | text.reading | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `STEM/*.json`, key `inscription` | revelation.story.who, reading.daymaster.claims, reading.dm.who |
| [`STEM.stem_keywords`](../../../by_variable/md/stem_keywords.md) | Three keywords of the Day Master | text.vocab | STEM × 10 | 3 | 1 | 30 | 30 | 0 | live | this folder: `STEM/*.json`, key `stem_keywords` | reading.dm.who |
| [`STEM.dm_claims`](../../../by_variable/md/dm_claims.md) | Two claims of the Day Master | text.reading | STEM × 10 | 2 | 1 | 20 | 20 | 0 | live | this folder: `STEM/*.json`, key `dm_claims`. Also in: content/reading/readingContent.js:14 DM_READING (a code copy the Mentor is sent, components/dashboard/consultantPayload.js:149) | revelation.story.who, reading.daymaster.claims, reading.dm.core, reading.dm.nature, guidance.mentor |
| [`STEM.dm_mechanism`](../../../by_variable/md/dm_mechanism.md) | Day Master mechanism line | text.reading | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `STEM/*.json`, key `dm_mechanism`. Also in: content/reading/readingContent.js:14 DM_READING (a code copy the Mentor is sent, components/dashboard/consultantPayload.js:149) | reading.daymaster.edge, reading.dm.line, guidance.mentor |
| [`STEM.gifts`](../../../by_variable/md/gifts.md) | Gift pool of the Day Master (seven gifts, a phrase and a description each) | text.reading | STEM × 10 | 14 | 1 | 140 | 140 | 0 | live | this folder: `STEM/*.json`, key `gifts` | reading.dm.energies |
| [`STEM.shadows`](../../../by_variable/md/shadows.md) | Shadow pool of the Day Master (seven shadows, a phrase and a description each) | text.reading | STEM × 10 | 14 | 1 | 140 | 140 | 0 | live | this folder: `STEM/*.json`, key `shadows` | reading.dm.energies |
| [`STEM.yourNature_desc`](../../../by_variable/md/yourNature_desc.md) | Your nature, the Day Master baseline | text.reading | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `STEM/*.json`, key `yourNature_desc` | reading.daymaster.claims, reading.dm.condition, reading.dm.core |
| [`STEM.dm_overview`](../../../by_variable/md/dm_overview.md) | Day Master overview (the sign) | text.reading | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `STEM/*.json`, key `dm_overview` | reading.daymaster.sign, reading.dm.who |
| [`STEM.ladder`](../../../by_variable/md/ladder.md) | The Day Master's own rows of the explanation ladder | text.reading | STEM × 10 | 6 | 1 | 63 | 63 | 0 | live | this folder: `STEM/*.json`, key `ladder` | revelation.naming, revelation.story.rx, revelation.story.who, reading.daymaster.claims, reading.daymaster.five, reading.daymaster.head and 8 more |
| [`code.archetypeSource.STEM_CARD_DATA.elementIntro`](../../../by_variable/md/element_intro.md) | Element intro of the Day Master sent to the Mentor | text.reading | STEM × 10 | 2 | 1 | 20 | 20 | 0 | live | this folder: `STEM/*.json`, key `element_intro`. Also in: content/archetypeSource.js:37 STEM_CARD_DATA (each stem's identity.elementIntro, sent to the Mentor by components/dashboard/consultantPayload.js:148. The station's older copy in __ore.elementIntro stays. The app reads this code copy until its B26 batch switches the screen.) | guidance.mentor |

### Pictures (4)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.dm_painting`](../../../by_variable/md/image.dm_painting.md) | Day Master painting (three a Day Master) | image | STEM × 10 | 3 | 1 | 30 | 30 | 0 | live | picture files: `public/concept-arts/stems/dm/{py}-d{1,2,3}.png` | revelation.story.cond, revelation.story.who, reading.daymaster.claims, reading.daymaster.edge, reading.daymaster.sign, reading.dm.who and 2 more |
| [`image.dm_stage`](../../../by_variable/md/image.dm_stage.md) | Day Master stage | image | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | picture files: `public/concept-arts/stems/dm/{py}-stage.png` | revelation.naming, revelation.story.rx, reading.daymaster.claims, reading.daymaster.edge, reading.daymaster.five, reading.daymaster.head and 5 more |
| [`image.stem_seal`](../../../by_variable/md/image.stem_seal.md) | Stem seal | image | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | picture files: `public/concept-arts/stems/{py}.png` | reading.catalogue, reading.dm.run, reading.energy, reading.energy.own.nature, reading.sheet, guidance.blueprint.season and 12 more |
| [`image.stem_medallion`](../../../by_variable/md/image.stem_medallion.md) | Day Master medallion | image | STEM × 10 | 1 | 1 | 10 | 10 | 0 | live | picture files: `public/concept-arts/stems/proc/{py}-{el}.png` | firstrun.welcome, revelation.naming, revelation.story.model, revelation.story.rx, reading.catalogue, reading.daymaster.head and 4 more |

### Derived facts (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`derived.dm_name`](../../../by_variable/md/derived.dm_name.md) | The Day Master's stem, as its character or as polarity and element (庚, Yang Metal) | derived | STEM × 10 | 1 | 1 | 0 | worked out |   | live | code: `src/components/journey/journeyData.js`, buildJourneyModel · stem, stemLit | revelation.story.model, reading.daymaster.head, reading.dm.line, reading.dm.who, reading.share, compat.add.current and 8 more |

## New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`STEM.ladder`](../../../by_variable/md/ladder.md) (text.reading, live): The Day Master's own rows of the explanation ladder
- [`image.dm_painting`](../../../by_variable/md/image.dm_painting.md) (image, live): Day Master painting (three a Day Master)
- [`image.dm_stage`](../../../by_variable/md/image.dm_stage.md) (image, live): Day Master stage

## Obsolete here (38)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `STEM.pinyin_display` | variable | written_no_page | 10 | STEM/*.json · candidates.pinyin_display | Written, and no page of the new design draws it (ruling 11). Settled from the code: no file reads it. Its one reader, share/ShareIdentityCard.jsx, was removed on 2026-12-04 with ShareCardOverlay.jsx and share.css, which nothing imported (commit 06f6eaf) |   |
| `code.archetypeSource.STEM_CARD_DATA` | variable | written_no_page | 307 | src/content/archetypeSource.js | The legacy fields of the table (subtitle, chips, yourNature.phrase, blocks, manual) are read by EnergyManualScreen.jsx only, on the route app-manual, which no door leads to. One field of the table is live and is not in this row: identity.elementIntro is sent to the Mentor (consultantPayload.js:148) and is the variable code.archetypeSource.STEM_CARD_DATA.elementIntro (ruling F). A second field of the table also reaches the Mentor: identity.archetypeLabel (components/dashboard/consultantPayload.js:76), the polarity, element and archetype name in one string. It is joined from facts the map already holds, so no variable was added for it. |   |
| `STEM.who` | variable | held_empty | 0 | STEM/*.json · candidates.who | The field is held in the station and holds no text in any file. No page of the new design reads it. |   |
| `STEM.energy_faces` | variable | held_empty | 0 | STEM/*.json · candidates.energy_faces | The field is held in the station and holds no text in any file. No page of the new design reads it. |   |
| `ore.STEM.retired_2026-11-29_yn1` | variable | retired_ore | 10 | STEM/*.json · __ore.retired_2026-11-29_yn1 | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field STEM.yourNature_desc |
| `ore.STEM.note.in_candidates` | variable | retired_ore | 10 | STEM/*.json · __ore.note | legacy corpus carried as mining material (fates pending rulings incl. §7 #4 / provisional R4) A note only, not content. |   |
| `ore.STEM.ore_gifts_shadows_note.in_candidates` | variable | retired_ore | 10 | STEM/*.json · __ore.ore_gifts_shadows_note | MINED 2026-08-05 — the ore gifts/shadows were rewritten into the candidates-level tagged pools above (band-tier campaign block B); priors in git. A note only, not content. |   |
| `ore.STEM.subtitle.in_candidates` | variable | retired_ore | 10 | STEM/*.json · __ore.subtitle | Retired content, kept in the station. |   |
| `ore.STEM.chips.in_candidates` | variable | retired_ore | 50 | STEM/*.json · __ore.chips | Retired content, kept in the station. |   |
| `ore.STEM.yourNature_phrase.in_candidates` | variable | retired_ore | 10 | STEM/*.json · __ore.yourNature_phrase | Retired content, kept in the station. |   |
| `ore.STEM.elementIntro.in_candidates` | variable | retired_ore | 20 | STEM/*.json · __ore.elementIntro | Retired content, kept in the station. |   |
| `ore.STEM.manual.in_candidates` | variable | retired_ore | 40 | STEM/*.json · __ore.manual | Retired content, kept in the station. |   |
| `ore.STEM.energy.in_candidates` | variable | retired_ore | 0 | STEM/*.json · __ore.energy | Retired content, kept in the station. |   |
| `ore.STEM.psych.in_candidates` | variable | retired_ore | 0 | STEM/*.json · __ore.psych | Retired content, kept in the station. |   |
| `ore.STEM.archetypes.in_candidates` | variable | retired_ore | 0 | STEM/*.json · __ore.archetypes | Retired content, kept in the station. |   |
| `ore.STEM.blocks.in_candidates` | variable | retired_ore | 689 | STEM/*.json · __ore.blocks | Retired content, kept in the station. |   |
| `ore.STEM.retired_band_pools.in_candidates` | variable | retired_ore | 321 | STEM/*.json · __ore.retired_band_pools | band-tagged ×5 pools RETIRED 2026-09-15 (REA_02 §5h: door-tagged ×7 supersede; bands retired, the role set already is the band) | the live field STEM.gifts. the live field STEM.shadows |
| `ore.STEM.retired_thin_self_items.in_candidates` | variable | retired_ore | 25 | STEM/*.json · __ore.retired_thin_self_items | Retired content, kept in the station. |   |
| `ore.STEM.retired_door_audit_2026-09-16.in_candidates` | variable | retired_ore | 48 | STEM/*.json · __ore.retired_door_audit_2026-09-16 | Retired content, kept in the station. |   |
| `ore.STEM.retired_derivation_law_2026-09-16.in_candidates` | variable | retired_ore | 168 | STEM/*.json · __ore.retired_derivation_law_2026-09-16 | Retired content, kept in the station. |   |
| `ore.STEM.retired_inner_judge_2026-09-17.in_candidates` | variable | retired_ore | 27 | STEM/*.json · __ore.retired_inner_judge_2026-09-17 | Retired content, kept in the station. |   |
| `ore.STEM.retired_2026-09-20_evaluation_rulings.in_candidates` | variable | retired_ore | 8 | STEM/*.json · __ore.retired_2026-09-20_evaluation_rulings | Retired content, kept in the station. | the live field STEM.shadows |
| `ore.STEM.retired_2026-09-21_cold_read.in_candidates` | variable | retired_ore | 114 | STEM/*.json · __ore.retired_2026-09-21_cold_read | Retired content, kept in the station. | the live field STEM.shadows. the live field STEM.gifts |
| `ore.STEM.retired_2026-10-17_diagnosis.in_candidates` | variable | retired_ore | 10 | STEM/*.json · __ore.retired_2026-10-17_diagnosis | The door-tagged gift and shadow pools (P4 v3, REA_02 §5h, owner 2026-09-15; cold read 2026-09-21) and their door_note. Retired from the Day Master page on 2026-10-17 when the page became the chart's diagnosis (owner: 'Go |   |
| `ore.STEM.retired_2026-10-27_manifesto_l1.in_candidates` | variable | retired_ore | 10 | STEM/*.json · __ore.retired_2026-10-27_manifesto_l1 | Retired content, kept in the station. |   |
| `ore.STEM.retired_2026-09-20_batch4.in_candidates` | variable | retired_ore | 8 | STEM/*.json · __ore.retired_2026-09-20_batch4 | Retired content, kept in the station. | the live field STEM.gifts. the live field STEM.shadows |
| `ore.STEM.energy_faces_retired_2026-11-14_ef1.in_candidates` | variable | retired_ore | 40 | STEM/*.json · __ore.energy_faces_retired_2026-11-14_ef1 | owner 2026-11-14: EF1 A (the ladder's five rungs replaced the abstract five-energies reading) |   |
| `ore.STEM.who_retired_2026-11-29_cc5.in_candidates` | variable | retired_ore | 1 | STEM/*.json · __ore.who_retired_2026-11-29_cc5 | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) |   |
| `icon.dm-bing` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-ding` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-geng` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-gui` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-ji` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-jia` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-ren` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-wu` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-xin` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |
| `icon.dm-yi` | icon | icon_unused | 1 | public/icons.svg | Day Master line marks (older): no page of the new design draws it. |   |

## Keys in this folder's files (1)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `STEM.door_note` | `STEM` | 10 | a note on the element behind each door of the gift pool. No file prints it: journeyData.js:1052 to 1056 reads gifts and shadows only (QA2 B5) |

## Retired sets (24)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 24 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (17)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`STEM.archetype_name.template.json`](STEM.archetype_name.template.json) | [`STEM.archetype_name`](../../../by_variable/md/archetype_name.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`STEM.manifesto.template.json`](STEM.manifesto.template.json) | [`STEM.manifesto`](../../../by_variable/md/manifesto.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`STEM.inscription.template.json`](STEM.inscription.template.json) | [`STEM.inscription`](../../../by_variable/md/inscription.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`STEM.stem_keywords.template.json`](STEM.stem_keywords.template.json) | [`STEM.stem_keywords`](../../../by_variable/md/stem_keywords.md) | `STEM` | 30 | 30 | 0 | 0 | 0 |
| [`STEM.dm_claims.template.json`](STEM.dm_claims.template.json) | [`STEM.dm_claims`](../../../by_variable/md/dm_claims.md) | `STEM` | 20 | 20 | 0 | 0 | 0 |
| [`STEM.dm_mechanism.template.json`](STEM.dm_mechanism.template.json) | [`STEM.dm_mechanism`](../../../by_variable/md/dm_mechanism.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`STEM.gifts.template.json`](STEM.gifts.template.json) | [`STEM.gifts`](../../../by_variable/md/gifts.md) | `STEM` | 140 | 140 | 0 | 0 | 0 |
| [`STEM.shadows.template.json`](STEM.shadows.template.json) | [`STEM.shadows`](../../../by_variable/md/shadows.md) | `STEM` | 140 | 140 | 0 | 0 | 0 |
| [`STEM.yourNature_desc.template.json`](STEM.yourNature_desc.template.json) | [`STEM.yourNature_desc`](../../../by_variable/md/yourNature_desc.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`STEM.dm_overview.template.json`](STEM.dm_overview.template.json) | [`STEM.dm_overview`](../../../by_variable/md/dm_overview.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`STEM.ladder.template.json`](STEM.ladder.template.json) | [`STEM.ladder`](../../../by_variable/md/ladder.md) | `STEM` | 63 | 63 | 0 | 0 | 0 |
| [`image.dm_painting.template.json`](image.dm_painting.template.json) | [`image.dm_painting`](../../../by_variable/md/image.dm_painting.md) | `STEM` | 30 | 30 | 0 | 0 | 0 |
| [`image.dm_stage.template.json`](image.dm_stage.template.json) | [`image.dm_stage`](../../../by_variable/md/image.dm_stage.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`image.stem_seal.template.json`](image.stem_seal.template.json) | [`image.stem_seal`](../../../by_variable/md/image.stem_seal.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`image.stem_medallion.template.json`](image.stem_medallion.template.json) | [`image.stem_medallion`](../../../by_variable/md/image.stem_medallion.md) | `STEM` | 10 | 10 | 0 | 0 | 0 |
| [`code.archetypeSource.STEM_CARD_DATA.elementIntro.template.json`](code.archetypeSource.STEM_CARD_DATA.elementIntro.template.json) | [`code.archetypeSource.STEM_CARD_DATA.elementIntro`](../../../by_variable/md/element_intro.md) | `STEM` | 20 | 20 | 0 | 0 | 0 |
| [`derived.dm_name.template.json`](derived.dm_name.template.json) | [`derived.dm_name`](../../../by_variable/md/derived.dm_name.md) | `STEM` | 10 | 0 | 10 | 0 | 0 |
