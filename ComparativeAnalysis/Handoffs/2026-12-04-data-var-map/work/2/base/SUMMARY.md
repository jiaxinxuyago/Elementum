# Phase 2A: the variable base

Date 2026-12-04. Built by `scripts/build_all.sh` from `work/1b` and four runs of the engine (`counts.md`). `check_base.py` passes. Nothing outside `work/2/base/` was written.

## Totals

- Axes: 130. By kind: computed 44, primitive 38, compound 29, calendar 7, pair 6, form 5, alternate 1. Live 119, obsolete 11.
- Variables: 266, and 13 keys. By status: live 248, planned 11, partial 7.
- Obsolete rows: 253. retired_ore 120, written_no_page 69, icon_unused 30, old_design_only 12, axis_obsolete 12, image_unused 7, parked_by_ruling 3.
- Flags on axes: NEW_AXIS 91, SPECIAL_FAMILY 63, AXIS_CHANGED 10. On variables: NEW_AXIS 139, SPECIAL_FAMILY 98, AXIS_CHANGED 79, NOT_IN_STATION 20, COUNT_UNPROVEN 2.

## Variables by type and status, units written and missing

A line written again for each year sign (ruling 26) is counted apart: its units are the need of one sign, and its written is counted over the signs written today (丙午 and 丁未, and 乙巳 in the lived form). A line keyed by a calendar class alone (the sign's title, its tease, its painting, the world's sign) is in the same columns, with the need of one year.

| Type | Variables | Live | Partial | Planned | Units (chart classes) | Written | Missing | Need of one year sign | Written, over the signs written |
|---|---|---|---|---|---|---|---|---|---|
| text.reading | 129 | 116 | 2 | 11 | 6,445 | 6,117 | 328 | 170 | 235 |
| text.vocab | 58 | 55 | 3 | 0 | 1,120 | 1,120 | 0 | 3 | 6 |
| text.template | 33 | 33 | 0 | 0 | 280 | 280 | 0 | 34 | 51 |
| text.teaser | 3 | 2 | 1 | 0 | 30 | 30 | 0 | 2 | 4 |
| metric | 18 | 18 | 0 | 0 | 67 | 0 | 0 | 0 | 0 |
| derived | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| icon | 10 | 10 | 0 | 0 | 50 | 50 | 0 | 0 | 0 |
| image | 14 | 13 | 1 | 0 | 235 | 235 | 0 | 1 | 1 |

Each year sign: 12 variables carry `per: JIAZI`. One sign in progress needs 92 of their units and one lived sign 92. Due next (ruling 24): by 4 February 2027 the lived form of 丙午, by 1 July 2027 the year after, 戊申.

Planned and not written: 11 variables, 328 units. CBR-1 A: MEASURES.function_line 75. CBR-1 A: MEASURES.day_line 30. CBR-1 A: MEASURES.pair_line 21. CBR-1 A: MEASURES.domain_line 9. CBR-1 A: MEASURES.day_ask 5. CBR-1 A: MEASURES.pair_ask 7. CBR-1 A: MEASURES.domain_ask 3. CBR-2 A: tpl_almanac · GOD · month_line 60. CBR-3 A: ELEMENT_GOD.edge_latent 50. UX7 A: tpl_almanac · ENERGY · day_portrait 34. UX7 A: tpl_almanac · ENERGY · month_portrait 34.

Written and never reached by the engine: 321 units in 33 variables (`counts.md` section 11). Written with no page: 2,019 units. Retired in the station: 14,288 units.

The obsolete feed of work/1b held 77 rows. Two left it by ruling 21 (tpl_hour_chip and tpl_relation_row are variables). Eight empty fields and one unit the engine settled (season_need) joined it: 84 variable rows.

## Counts proven by the engine

- STRUCTURE_STATE 87 (the code allows 88). 86 status notes are asked for and all are written. 30 written notes are never read.
- STEM_MONTH 120 of 120. FAMILY_ENERGY_STATE 17 (the station writes 19). YEAR_REACTION 14, by function 22, by strength 42 (the station writes 44). COMPAT_ART 11. ENERGY_STATE 7. PERIOD_LEAD 37. LANDING 25, of which a year sign leads with 13 to 21 (1,180 of 1,500 over the sixty signs).
- rescue: all 12 drawn. bridge: 1 of 2. season_need: never, now obsolete. title.meet: all 4 drawn. COUNT_UNPROVEN stays on no axis.

## Flagged axes

NEW_AXIS means no folder in the station and no name in REA_01, checked by grep for every axis (`new_axis_check` on each row). Each flagged axis has its one line in `axes.json` under `flag_note`, with its members and basis. They are grouped here by id and count.

91 axes carry NEW_AXIS, in three tiers (ruling 29, decided by script from the variables). (S) marks SPECIAL_FAMILY too.

To write: a ruling asks for content keyed by this class that is not written. The owner's action list (10): FAMILY_ENERGY_STATE 17 (S), DAY_MEASURE 5 (S), PAIR_MEASURE 7 (S), DOMAIN_MEASURE 3 (S), FUNCTION_MEASURE_BAND 75 (S), DAY_MEASURE_BAND 15 (S), PAIR_MEASURE_BAND 21 (S), DOMAIN_MEASURE_BAND 9 (S), JIAZI 60 (S), WORLD_YEAR 9 (S).

To home: the content is written and drawn. It lives inside a TEMPLATED file or in code and needs only a name and a home (59): POLARITY 2, POLE 3, VOLUME 5, GATE 4, DOMAIN 8, STAR 19, STAR_KIND 2, STAR_FAMILY 8 (S), STRUCTURE 11, LIFE_STAGE 12, HEXAGRAM 64 (S), ELEMENT_PAIR_OTHER 20, STEM_ELEMENT 50, ELEMENT_POLARITY 10, STEM_MONTH 120, GOD_DOMAIN 30, STAR_GATE 68, GOD_SHOWN 30 (S), GOD_SEEN_KIND 20, DOMAIN_GATE 21, FAMILY_VOLUME 25, FAMILY_LEVEL_BAND 15 (S), FAMILY_POLE 15, FAMILY_BRIDGE 10 (S), FAMILY_DIRECTION 10, FAMILY_GATE_DIRECTION 40, FAMILY_DOMAIN_DIRECTION 80, CONDITION_FAMILY 12, LEVEL 5 (S), THREAD_STAND 5 (S), LIFT 5 (S), FAMILY_PERIOD_POLE 13 (S), GROUND 5 (S), GROUND_DIRECTION 10 (S), NEED_STATE 7 (S), BRIDGE 2 (S), STRENGTH_TEST_OUTCOME 4 (S), TEST_RESULT 3 (S), STRUCTURE_RULE 9 (S), STRUCTURE_STATE 87 (S), BOND_GATE_SET 41 (S), YEAR_REACTION_FAMILY 22 (S), YEAR_REACTION_FAMILY_STRENGTH 42 (S), MEET_KIND 4 (S), TURN_KIND_POLE 9 (S), EVENT_KIND_GATE 24 (S), LANDING 25 (S), LEAD_KIND 12 (S), PERIOD_LEAD 37 (S), MARK 5 (S), STAR_DAY 8 (S), DAY_SIGN 8 (S), TIE 7 (S), PERIOD 3 (S), LUNAR_SIDE 2 (S), ELEMENT_PAIR_UNORDERED 15 (S), PAIR_RELATION 5 (S), COMPAT_ART 11 (S), CODEX_ENTRY 8 (S).

Part only: no variable is keyed by it alone. A part of a compound or a set of outcomes (22): BRANCH 12, STRENGTH 2, DIRECTION 2, ROLE 5, STRUCTURE_STATUS 3, BOND 6, TRIGRAM 8, LEVEL_BAND 3 (S), ENERGY_STATE 7 (S), PERIOD_SIDE 2 (S), CARRY_STATE 8 (S), BREAKER 16 (S), BREAKER_DETAIL 12 (S), SHOWN 3 (S), SEEN_KIND 2 (S), GATE_SET 11 (S), YEAR_REACTION 14 (S), TURN_KIND 3 (S), EVENT_KIND 6 (S), ANIMAL 12 (S), SOLAR_TERM 12 (S), STAR_ARRIVAL_PERIOD 2 (S).

SPECIAL_FAMILY and not new (2): ELEMENT_PAIR_CARRY_STATE 115, GOD_DOMAIN_PERIOD_SIDE 60.

AXIS_CHANGED:
- FAMILY 5: REA_01 names the five as Core, Root, Drive, Voice, Duty and calls the class retired from live surfaces. The code keys them five ways (K2_FUNCTIONS, FAMILY_FN, RELATION_LABELS, FN_OF_FAMILY, the chartDepth FAMILY map) and every page of the new design draws them as the five functions.
- CONDITION 3: REA_01 and REA_03 give CONDITION ×3 (+2). The code has two classes, CONDITION 3 and REMEDY 2, and the folder CONDITION holds both (ruling 2).
- REMEDY 2: REA_01 and REA_03 give the two remedies as (+2) under CONDITION. The code has them as a class of their own (journeyData.js APPROACH), and the map records REMEDY as its own axis (ruling 2).
- DOMAIN 8: The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D).
- TG_PAIRING 9: REA_01 and the folder call it TG·PATTERN ×9. The contract file gives tgPattern ×5, which is a different and obsolete class (CHART_PATTERN). The map names this one TG_PAIRING (ruling D).
- GOD_POSITION 70: REA_03 section 1 gives POSITION ×7. The folder POSITION holds 70 files, god by seat. The map names the compound GOD_POSITION and keeps POSITION for the seven seats (ruling 1).
- TEMPLATED 1: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.
- STEM_BAND_PATTERN 150: REA_01 and REA_03 still name STEM·BAND·PATTERN ×150. The folder is held and empty, no pattern grain is left in code and nothing reads it (ruling 13).
- CHART_PATTERN 5: The contract file calls it tgPattern ×5. No content is keyed by it. It is not TG_PAIRING.
- SCHEMA_LIFE_DOMAIN 4: The contract file gives lifeDomain 4. The engine has DOMAIN 8.

## Judgement calls

- **STRUCTURE_STATE 87 against STRUCTURE 11 with the status as a form of 3.** A breaker fixes the status, so the two do not multiply: 11 × 3 is 33 and the engine asks for 86 notes. The state is one computed axis whose count is the cells the engine met. Now ruling 27.
- **REMEDY.term and REMEDY.defline against one CONDITION.term of 5.** The station key CONDITION.term spans three conditions and two remedies. Ruling 2 has two axes, so the two remedy lines are variables of their own on REMEDY 2, and CONDITION.term is 3. A page that draws Channel or Refill binds REMEDY.term.
- **ELEMENT_GOD_DIRECTION 100 against ELEMENT_GOD 50 with two forms.** The side (an energy to grow or to release) is a fact of the chart, the classical 喜忌, not a moment or a tier. So adj_chips and fn_reading are keyed by the compound. It sits inside the ELEMENT_GOD files, so no new folder is needed.
- **GOD_DOMAIN_PERIOD_SIDE 60 with tense 2, for GOD.decade_lines.** Ruling F gives the parts. I joined them into one compound so the count shown is 60 archetypes, each written lived and ahead.
- **FAMILY_ENERGY_STATE 17 against 19.** The station writes 19 a period. The engine never makes Mind or Order even, by rule and over every run. The count is 17 and the two written cells are named as unreachable.
- **DIRECTION 2 beside POLE 3.** Where no line is written for an energy held even, a compound with POLE would count 15 where 10 exist, so the two-member set has its own name. Now ruling 28: every compound with a two-member side names DIRECTION and every one with three names POLE.
- **A line written again for each year sign.** Ruling 26: its axis is the chart class (FAMILY·ENERGY_STATE × 17, each year sign) and it carries per JIAZI. Twelve variables have this shape. No variable has it with another calendar class: the world's sign, its name, the sign's title, tease and painting are keyed by the calendar class alone and keep WORLD_YEAR 9 or JIAZI 60, one due a year. No line is written by solar term or by month sign.
- **A unit family with several key shapes is one variable.** tpl_almanac · TEMPLATED · head joins an energy half (13 cells) and a lead half (36). I kept one variable on PERIOD_LEAD with units as counted and the shapes in the notes, so the ids of work/1b stand.
- **PERIOD, TIER and WORLD_PART as forms.** A line written for a day and a month of the same archetype, for two tiers, or in ten fixed parts, holds forms of one variant (rulings A and 17). They are not multiplied into the count.
- **The push lines stay variables.** Five unit families of tpl_almanac are read by the push worker and by no page. They are live content, so they are in variables.json with surface push. The merge must not move them to the obsolete list.
- **Fields that hold no text are in the obsolete list.** Eight station fields are empty and unread (k2_card, life_chapter, who, energy_faces, and two templates REA_03 calls planned). They are listed as written_no_page with 0 units, so every station field has one place.
- **SPECIAL_FAMILY by kind.** Every computed, calendar and pair axis carries it, and a compound with such a part. The rulings name some of these as NEW_AXIS only (ANIMAL, YEAR_REACTION, HEXAGRAM). I added SPECIAL_FAMILY to them by the definition of the brief.
- **UX7: the grain of the Free portrait of a day and of a month.** The owner ruling gives no axis. The grain is FAMILY_ENERGY_STATE 17 with two paragraphs, after the year's Free portrait: 34 units each. It is the director's proposal (ruling 30), for the owner to confirm before it is written.

## For the merge

- A variable carries `read` and `reader` from work/1b, and the Mentor context rows carry `pages_hint` guidance.mentor.
- A metric is one variable a family (`metric.function_measure.level`). `aliases` holds the ids of work/1b for each family and each measure.
- `variables.json · fixed` lists the icon and picture families that never change. A page files them under fixed.
- `remap.json` holds every id renamed or retired, old to new: five axis ids (rulings 26 and 28) and two variable ids. No variable id of work/1b was renamed.
