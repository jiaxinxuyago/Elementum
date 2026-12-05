# AXIS · TG_PAIRING × 9: The nine pairings of gods

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 3 of its 4 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `TG_PAIRING`, shown as TG_PAIRING |
| Name | The nine pairings of gods |
| Kind | primitive |
| Count | 9 |
| Members | `shishen_zhi_sha` 食神制杀, `shang_guan_pei_yin` 伤官配印, `xiao_shen_duo_shi` 枭神夺食, `shang_guan_jian_guan` 伤官见官, `sha_yin_xiang_sheng` 杀印相生, `bi_jie_duo_cai` 比劫夺财, `shi_shang_sheng_cai` 食伤生财, `cai_guan_xiang_sheng` 财官相生, `guan_yin_xiang_sheng` 官印相生 |
| Alias set | `PAIRING_RULE`: The pairing rules of the engine (shishen_zhi_sha, shang_guan_pei_yin, xiao_shen_duo_shi, shang_guan_jian_guan, sha_yin_xiang_sheng, bi_jie_duo_cai, shi_shang_sheng_cai, cai_guan_xiang_sheng, guan_yin_xiang_sheng). The same nine members as TG_PAIRING. Kept so the engine constant has a row. |
| Basis | Nine named pairings of gods from the classics: 食神制杀, 伤官配印, 枭神夺食, 伤官见官, 杀印相生, 比劫夺财, 食伤生财, 财官相生, 官印相生. Each holds only under its classical condition. |
| Proof of the count | src/content/tgPatterns.js · TG_PATTERNS:20. engine/depth/pairings.js PAIRING_RULES keys: 9 |
| Station folder | `by_axis/json/TG_PATTERN/` |
| Folder of its templates | `by_axis/json/TG_PATTERN/` |
| Status | live |
| Flags | `AXIS_CHANGED`: REA_01 and the folder call it TG·PATTERN ×9. The contract file gives tgPattern ×5, which is a different and obsolete class (CHART_PATTERN). The map names this one TG_PAIRING (ruling D). |
| Part of | `TG_PAIRING_DOMAIN` |

## Variables homed here (4)

### Text (4)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`TG_PATTERN.name_zh`](../../../by_variable/md/name_zh.md) | Pairing name in Chinese | text.vocab | TG_PAIRING × 9 | 1 | 1 | 9 | 9 | 0 | live | this folder: `TG_PATTERN/*.json`, key `name_zh` | guidance.blueprint.pairings |
| [`TG_PATTERN.name_en`](../../../by_variable/md/name_en.md) | Pairing name | text.vocab | TG_PAIRING × 9 | 1 | 1 | 9 | 9 | 0 | live | this folder: `TG_PATTERN/*.json`, key `name_en` | guidance.blueprint.pairings |
| [`TG_PATTERN.fused_line`](../../../by_variable/md/fused_line.md) | Pairing line, fused with a seat reading | text.reading | TG_PAIRING × 9 | 1 | 1 | 9 | 9 | 0 | live | this folder: `TG_PATTERN/*.json`, key `fused_line` | guidance.domain.how |
| [`tpl_depth · TG_PATTERN · blueprint_line`](../../../by_variable/md/tpl_depth.TG_PATTERN.blueprint_line.md) | Pairing line of the Blueprint | text.reading | TG_PAIRING × 9 | 1 | 1 | 9 | 9 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["TG_PATTERN bi_jie_duo_cai · blueprint_line"] and its family` | guidance.blueprint.pairings |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_depth · TG_PATTERN · blueprint_line`](../../../by_variable/md/tpl_depth.TG_PATTERN.blueprint_line.md) (text.reading, live): Pairing line of the Blueprint

## Obsolete here (11)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `TG_PATTERN.line` | variable | written_no_page | 9 | TG_PATTERN/*.json · candidates.line | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: TG_PATTERNS[].line is named by no screen or resolver |   |
| `TG_PATTERN.reading` | variable | old_design_only | 9 | TG_PATTERN/*.json · candidates.reading | Drawn only where the design switch is off. To be deleted on release (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `ore.TG_PATTERN.retired_2026-11-29_humanized` | variable | retired_ore | 27 | TG_PATTERN/*.json · __ore.retired_2026-11-29_humanized | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field TG_PATTERN.line. the live field TG_PATTERN.reading. the live field TG_PATTERN.fused_line |
| `ore.TG_PATTERN.domains_round1_retired_2026-10-21.in_candidates` | variable | retired_ore | 31 | TG_PATTERN/*.json · __ore.domains_round1_retired_2026-10-21 | DOM-1 round-1 text replaced by the round-2 revisions (owner B4 A; R2 A 2026-10-21). Kept per the station law: retired text goes to __ore. | the live field TG_PATTERN.domain_lines. the live field TG_PATTERN.fused_line |
| `ore.TG_PATTERN.retired_2026-11-14_rulings_round.in_candidates` | variable | retired_ore | 22 | TG_PATTERN/*.json · __ore.retired_2026-11-14_rulings_round | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field TG_PATTERN.domain_lines. the live field TG_PATTERN.fused_line |
| `ore.TG_PATTERN.retired_2026-11-29_reaudit.in_candidates` | variable | retired_ore | 2 | TG_PATTERN/*.json · __ore.retired_2026-11-29_reaudit | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field TG_PATTERN.domain_lines |
| `ore.TG_PATTERN.retired_2026-10-21_section_audit.in_candidates` | variable | retired_ore | 4 | TG_PATTERN/*.json · __ore.retired_2026-10-21_section_audit | owner 2026-10-17 B4 A (land round 2, re-audit By position); R2 A 2026-10-21 | the live field TG_PATTERN.domain_lines. the live field TG_PATTERN.fused_line. the live field TG_PATTERN.name_en |
| `ore.TG_PATTERN.retired_2026-11-29_au.in_candidates` | variable | retired_ore | 1 | TG_PATTERN/*.json · __ore.retired_2026-11-29_au | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field TG_PATTERN.domain_lines |
| `ore.TG_PATTERN.retired_2026-11-14_fw1` | variable | retired_ore | 1 | TG_PATTERN/*.json · __ore.retired_2026-11-14_fw1 | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) |   |
| `ore.TG_PATTERN.retired_2026-12-01_beta1_audit.in_candidates` | variable | retired_ore | 1 | TG_PATTERN/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK D-019 | the live field TG_PATTERN.domain_lines |
| `ore.TG_PATTERN.retired_2026-12-04_beta1_rescore.in_candidates` | variable | retired_ore | 4 | TG_PATTERN/*.json · __ore.retired_2026-12-04_beta1_rescore | Domains corrective batch of 2026-12-04 (re-score rules 1 to 10): 359 rows were written again in the station, 4 of them in TG_PATTERN. The set holds each line as it read before the batch (commit 1832055). | the live field TG_PATTERN.domain_lines. the live field TG_PATTERN.fused_line |

## Classes held inside this folder (1)

The files of this folder also hold the content of one other class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `TG_PAIRING_DOMAIN` | Pairing by the part of life it touches | 18 | NEW, to home, held in TG_PATTERN | 1 |

### NEW AXIS, WRITTEN, NEEDS A HOME · TG_PAIRING·DOMAIN × 18: Pairing by the part of life it touches

**New axis, held inside the folder `TG_PATTERN`.** The class had no name of its own. Its one variable sits in the files of this folder. It gets no second folder: one class keeps one home.

|   |   |
|---|---|
| Axis | `TG_PAIRING_DOMAIN`, shown as TG_PAIRING·DOMAIN |
| Name | Pairing by the part of life it touches |
| Kind | compound |
| Count | 18 |
| Made of | `TG_PAIRING` × 9, `DOMAIN` × 8 |
| Cells cut | 54 cut of 72: a pairing targets one to three parts of life |
| Members | `shishen_zhi_sha_Career`, `shishen_zhi_sha_Health`, `shang_guan_pei_yin_Career`, `shang_guan_pei_yin_Mind`, `xiao_shen_duo_shi_Career`, `xiao_shen_duo_shi_Health`, `xiao_shen_duo_shi_Mind`, `shang_guan_jian_guan_Career`, `sha_yin_xiang_sheng_Career`, `sha_yin_xiang_sheng_Mind`, `sha_yin_xiang_sheng_Growth`, `bi_jie_duo_cai_Wealth`, `shi_shang_sheng_cai_Career`, `shi_shang_sheng_cai_Wealth`, `cai_guan_xiang_sheng_Career`, `cai_guan_xiang_sheng_Wealth`, `guan_yin_xiang_sheng_Career`, `guan_yin_xiang_sheng_Mind` |
| Basis | Each classical pairing is filed under the one to three parts of life it bears on (食伤生财 under Wealth). |
| Proof of the count | src/content/tgPatterns.js · TG_PATTERNS:20 |
| Station folder | `by_axis/json/TG_PATTERN/` |
| Folder of its templates | `by_axis/json/TG_PATTERN/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder of its own in the station and no name in REA_01: its content is held today inside the folder TG_PATTERN (ruling 55). To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

#### Variables homed here (1)

##### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`TG_PATTERN.domain_lines`](../../../by_variable/md/domain_lines.md) | Pairing line for a part of life | text.reading | TG_PAIRING·DOMAIN × 18 | 1 | 1 | 18 | 18 | 0 | live | this folder: `TG_PATTERN/*.json`, key `domain_lines` | guidance.domain.how |

#### New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`TG_PATTERN.domain_lines`](../../../by_variable/md/domain_lines.md) (text.reading, live): Pairing line for a part of life

#### Obsolete here (0)

None.

## Keys in this folder's files (2)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `TG_PATTERN.trigger_gods` | `TG_PAIRING` | 9 | the gods whose meeting makes the pairing: engine/depth/pairings.js tests them |
| `TG_PATTERN.target_domains` | `TG_PAIRING` | 9 | the parts of life a pairing line is filed under: domainsResolve.js |

## Retired sets (9)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 9 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (5)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`TG_PATTERN.name_zh.template.json`](TG_PATTERN.name_zh.template.json) | [`TG_PATTERN.name_zh`](../../../by_variable/md/name_zh.md) | `TG_PAIRING` | 9 | 9 | 0 | 0 | 0 |
| [`TG_PATTERN.name_en.template.json`](TG_PATTERN.name_en.template.json) | [`TG_PATTERN.name_en`](../../../by_variable/md/name_en.md) | `TG_PAIRING` | 9 | 9 | 0 | 0 | 0 |
| [`TG_PATTERN.fused_line.template.json`](TG_PATTERN.fused_line.template.json) | [`TG_PATTERN.fused_line`](../../../by_variable/md/fused_line.md) | `TG_PAIRING` | 9 | 9 | 0 | 0 | 0 |
| [`TG_PATTERN.domain_lines.template.json`](TG_PATTERN.domain_lines.template.json) | [`TG_PATTERN.domain_lines`](../../../by_variable/md/domain_lines.md) | `TG_PAIRING_DOMAIN` | 18 | 18 | 0 | 0 | 0 |
| [`tpl_depth.TG_PATTERN.blueprint_line.template.json`](tpl_depth.TG_PATTERN.blueprint_line.template.json) | [`tpl_depth · TG_PATTERN · blueprint_line`](../../../by_variable/md/tpl_depth.TG_PATTERN.blueprint_line.md) | `TG_PAIRING` | 9 | 9 | 0 | 0 | 0 |
