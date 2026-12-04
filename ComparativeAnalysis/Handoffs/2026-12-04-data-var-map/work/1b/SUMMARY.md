# Phase 1B: the variable base as it stands

Date 2026-12-04. Revised the same day after the buddy check (section 9). Every number here comes from a script in `scripts/` and can be made again. Nothing outside this folder was changed.

## 1. How it was made
- `inv_station.py` walks the station and counts text in any script. `keygram.py` holds the key grammar: every key token is put in a set by its value and by the place the resolver gives it. `codemap.mjs` is the transcription checker with its writes removed. `map_content.mjs` matches every string of `src/content` against the station. `inv_code.mjs` reads every set from the code. `inv_icons.mjs` reads the icon sources and the census of 2026-12-03. `assets.py` is the audit's picture walker, run again.
- `deepwalk.mjs` walks the running build with the switch on and opens every disclosure: at each of 184 stops it reads the visible text (inactive journey screens hidden), opens every closed expander (0 sets), every tab (0 tab sets), and taps every other control once (156 taps that opened something: word pills, keyword chips, links, doors, tiles, wheel dots), then puts the page back. 4 runs: bal advisor, ref advisor, ref free, ref seeker. The first walks (17 chart and tier runs, 104 Almanac readings tile by tile) stay as a second body of evidence. One run and the seats list were walked with the switch off.
- `probe_walk.py` asks of each station string: was it drawn. A string counts through runs of its words that no other variable holds. Slot patterns are also looked for by their fixed words in order. Short labels count only with a reader named in code.
- `read_by_new_design`: **yes** drawn in a walk. **no** no reader in any switch-on code path, or no text. **reader_exists_not_drawn** a reader exists in a switch-on path and no walk drew it. **only-with-the-switch-off** drawn or readable only with the switch off.

## 2. Totals

| File | What | Count |
|---|---|---|
| variables_existing.json | station JSON files | 258 (+ README of STEM_BAND_PATTERN + _ORDER.json = 260) |
| | registry variables (axis and key) | 98 under 91 key names. 4,169 units, 1,706 labels, 224 more labels in Chinese, 136,800 words |
| | templated files | 34, holding 183 templates or unit families. 3,235 units, 181 labels, 128,729 words |
| | live units in all | 7,404 (the audit counted 7,291 on 2026-12-03) |
| | registry variables read by the new design | yes 53 (3,139 units). no 28 (141). reader_exists_not_drawn 3 (10). switch-off only 14 (879) |
| | templates and unit families read | yes 131 (3,154 strings). no 33 (126). reader_exists_not_drawn 13 (57). switch-off only 6 (79) |
| | tables in src/content with text outside the live station | 11 |
| metrics_existing.json | measure families | 19, holding 62 single measures. 30 are level or thread measures (15 function, 5 day, 7 pair, 3 domain). 11 plain marks |
| icons_existing.json | icons | 107 (83 with an id, 24 inline). 77 in use, 30 not. The 38 collection icons sit in 7 families |
| images_existing.json | pictures | 339 raster files (and 2 svg), 91.8 MB, 27 families. 17 variant grids need 238 files and hold 181 (57 missing). 18 families seen drawn by the new design |
| retired.json | retired sets in `__ore` | 115 (11,459 units, 349,443 words). The audit's 112 plus 3 written since. 3 of the 115 are notes, not content |
| | other retired keys | 5 (`retired_gloss`, 75 measure lines). STEM_BAND_PATTERN ×150 is obsolete (ruling 13) |
| | rows for the obsolete section | 81: written_no_page 43, key 2, old_design_only 20, empty 8, not_a_page 5, parked_by_ruling 3. Kept out of it: 16 rows with a reader that no walk drew. 30 icon ids not in use. 7 picture families |
| axes_existing.json | sets found in code | 78 (3 of them form or alternate sets). 103 unit families with their key grammar. 15 places where a document and the code differ |

## 3. Every set found, with its count and proof

Proof is a file under `Elementum_App/src/`, the constant, and its line. Ids follow ruling D. (form) and (alt) mark the sets that are forms and alternates, not axes.

| Set | Count | Proof | Set | Count | Proof |
|---|---|---|---|---|---|
| ELEMENT | 5 | `contract/archetypeSchema.js · ELEMENTS`:52 | STAR | 19 | `engine/depth/stars.js · STARS + DAY_PILLAR_STARS + voidOf`:27 |
| POLARITY | 2 | `engine/calculator.js · STEM_YIN`:32 | STAR_FAMILY | 8 | `components/journey/inkArt.jsx · STAR_FAMILY`:74 |
| STEM | 10 | `engine/calculator.js · HS`:28 | STAR_KIND | 2 | `engine/depth/stars.js · STARS`:27 |
| BRANCH | 12 | `engine/calculator.js · EB`:29 | STRUCTURE | 11 | `engine/depth/chartDepth.js · STRUCTURE_NAME`:35 |
| ANIMAL | 12 | `engine/almanac/yearSign.js · YEAR_ANIMAL`:19 | STRUCTURE_STATUS | 3 | `engine/depth/chartDepth.js · structureOf`:54 |
| JIAZI | 60 | `engine/calculator.js · HS x EB stepped together (index % 10, index % 12)` | STEM_MONTH | 120 | `engine/depth/seasonTable.js · SEASON_TABLE`:3 |
| GOD | 10 | `engine/almanac/index.js · GOD_ID`:36 | BOND | 6 | `components/reading/depthResolve.js · BOND_KEY`:55 |
| FAMILY | 5 | `content/k2.js · K2_FUNCTIONS`:33 | YEAR_REACTION | 14 | `engine/almanac/yearReactions.js · REACTION_ID`:37 |
| CONDITION | 3 | `components/journey/journeyData.js · CONDITION`:123 | HEXAGRAM | 64 | `engine/almanac/heluo.js · GRID`:40 |
| BAND | 3 | `contract/archetypeSchema.js · BANDS`:50 | TRIGRAM | 8 | `engine/almanac/heluo.js · TRI`:30 |
| REMEDY | 2 | `components/journey/journeyData.js · APPROACH`:124 | WORLD_YEAR | 9 | `engine/almanac/yearReactions.js · WORLD`:94 |
| POLE | 3 | `content/ladder.js · LADDER_TRY_POLE`:318 | LIFE_STAGE | 12 | `engine/dayMetrics.js · STAGES`:55 |
| ROLE | 5 | `engine/energyRoles.js · ROLE_ORDER`:80 | FUNCTION_MEASURE | 15 | `content/metrics.js · FUNCTION_METRICS`:53 |
| VOLUME | 5 | `engine/energyRoles.js · volumeOf`:23 | DAY_MEASURE | 5 | `engine/dayMetrics.js · dayMetrics`:95 |
| LEVEL | 5 | `engine/functionMetrics.js · traitLevel`:24 | PAIR_MEASURE | 7 | `engine/compatMetrics.js · compatMetrics`:97 |
| LEVEL_BAND | 3 | `content/metrics.js · FUNCTION_METRIC_SCALE.bands`:18 | DOMAIN_MEASURE | 3 | `components/journey/JourneyStage.jsx · domMeasure`:605 |
| POSITION | 7 | `content/positions.js · SLOTS`:37 | THREAD_STAND | 5 | `components/dashboard/tabs/CompatB1.jsx · WHERE`:71 |
| GATE | 4 | `content/positions.js · GATES`:12 | DRAW_DECK | 5 | `content/elementalDraw.js · DRAW_DECKS`:4 |
| DOMAIN | 8 | `engine/almanac/index.js · DOMAINS`:29 | SELF_REPORT_CHAPTER | 5 | `content/selfReportContent.js · CHAPTER_ELEMENT`:24 |
| LIFT | 5 | `components/dashboard/almanac/almanacResolve.js · LIFT_WORD`:35 | SELF_REPORT_DOMAIN | 5 | `content/selfReportContent.js · DOMAIN_ELEMENT`:63 |
| TIER | 3 | `infra/pricing.js · TIERS`:9 | SCHEMA_LIFE_DOMAIN | 4 | `contract/archetypeSchema.js · VARY_CARDINALITY.lifeDomain`:107 |
| STEM_BAND | 30 | `content/stemVariants.js · STEM_VARIANTS`:18 | TENSE (form) | 3 | `components/reading/depthResolve.js · gateTense`:77 |
| ELEMENT_GOD | 50 | `content/k2.js · K2_CELLS`:77 | ALTERNATE (alt) | 2 | `components/reading/chaptersResolve.js · resolveEnergyChapters`:175 |
| ELEMENT_PAIR | 25 | `content/pairs.js · PAIR_CELLS`:20 | STRENGTH | 2 | `engine/almanac/yearReactions.js · isStrong`:24 |
| GOD_POSITION | 70 | `content/positions.js · POSITION_READINGS`:57 | CARRY_STATE | 8 | `components/journey/journeyData.js · CARRY_POLES`:306 |
| TG_PAIRING | 9 | `content/tgPatterns.js · TG_PATTERNS`:20 | STEM_ELEMENT | 50 | `components/journey/inkArt.jsx · stripArt`:31 |
| PAIRING_RULE | 9 | `engine/depth/pairings.js · PAIRING_RULES`:13 | ELEMENT_POLARITY | 10 | `components/journey/inkArt.jsx · energyHero`:32 |
| CHART_PATTERN | 5 | `contract/archetypeSchema.js · PATTERNS`:51 | COMPAT_ART | 11 | `components/journey/inkArt.jsx · compatArt`:80 |
| ELEMENT_PAIR_UNORDERED | 15 | `content/compatContent.js · COMPAT_PAIR_TEXT`:3 | HEXAGRAM_LINE (form) | 6 | `content/year.js · YEAR_UNITS`:3 |
| PAIR_RELATION | 5 | `content/compatContent.js · COMPAT_TEASER`:81 | TIE | 7 | `engine/compatMetrics.js · TIE_WORD`:79 |
| EVENT_KIND | 6 | `engine/almanac/index.js · KIND`:43 | SHOWN | 3 | `content/depth.js · DEPTH_UNITS`:3 |
| DAY_SIGN | 8 | `icons/readingIcons.js · READING_ICONS`:26 | SEEN_KIND | 2 | `content/depth.js · DEPTH_UNITS`:3 |
| LEAD_KIND | 12 | `engine/almanac/index.js · RARITY`:47 | SEASON_JOB | 6 | `content/depth.js · DEPTH_UNITS`:3 |
| STAR_DAY | 8 | `engine/almanac/index.js · STAR_DAY`:45 | GATE_SET | 11 | `content/depth.js · DEPTH_UNITS`:3 |
| MARK | 5 | `engine/almanac/index.js · MARK_SCORE`:46 | STRUCTURE_RULE | 9 | `content/depth.js · DEPTH_UNITS`:3 |
| ENERGY_STATE | 7 | `engine/almanac/index.js · energyState`:153 | MEET_KIND | 4 | `content/year.js · YEAR_UNITS`:3 |
| GROUND | 5 | `engine/almanac/index.js · groundRelation`:145 | TURN_KIND | 3 | `content/year.js · YEAR_UNITS`:3 |
| PERIOD | 3 | `engine/almanac/index.js · RARITY`:47 | WORLD_PART | 10 | `content/year.js · YEAR_UNITS`:3 |
| SOLAR_TERM | 12 | `engine/almanac/solarTerms.js · TERM_NAMES`:5 | STAR_ARRIVAL_PERIOD | 2 | `content/depthStars.js · STAR_UNITS`:3 |

Station folders. The folder POSITION is the axis GOD_POSITION: 10 gods by 7 seats (the year, month and hour stem and branch, and the day branch. The day stem is the Day Master and holds no god). The folder TG_PATTERN is the axis TG_PAIRING: the nine named classical pairings of gods (食神制杀, 伤官见官, 财官相生 and six more), each with its trigger gods and target parts of life. It is not the contract's tgPattern ×5.

| Folder | Axis id | JSON files | Made of |
|---|---|---|---|
| CONDITION | CONDITION and REMEDY (two axes in one folder) | 5 | CONDITION 3 + REMEDY 2 |
| ELEMENT | ELEMENT | 5 | ELEMENT |
| ELEMENT_GOD | ELEMENT_GOD | 50 | ELEMENT × GOD |
| ELEMENT_PAIR | ELEMENT_PAIR | 25 | ELEMENT (core) × ELEMENT (energy), ordered |
| FAMILY | FAMILY | 5 | FAMILY |
| FUNCTION_METRICS | FAMILY | 5 | FAMILY (the five functions) |
| GOD | GOD | 10 | GOD |
| POSITION | GOD_POSITION | 70 | GOD × POSITION (10 gods × 7 seats) |
| STEM | STEM | 10 | STEM |
| STEM_BAND | STEM_BAND | 30 | STEM × CONDITION |
| STEM_BAND_PATTERN | obsolete (ruling 13) | 0 | STEM × CONDITION × PATTERN, held |
| TEMPLATED | none | 34 | no axis: one file a template |
| TG_PATTERN | TG_PAIRING | 9 | nine named classical pairings of gods |

## 4. What the new design does not read

- Registry, written and with no reader (22): CONDITION.zh, CONDITION.remedy, ELEMENT.energy_tile_hook, ELEMENT.energy_tile_tag, ELEMENT_GOD.structural_interaction, ELEMENT_GOD.k2_overview, FAMILY.relation_noun, FAMILY.shadow_noun, FAMILY.family_line, FUNCTION_METRICS.element_note, GOD.persona_name, GOD.charge, GOD.pole_friction, GOD.face_kw, GOD.family_brief, GOD.family_clause, POSITION.term_zh, POSITION.slot_zh, STEM.pinyin_display, STEM.door_note, TG_PATTERN.name_zh, TG_PATTERN.line.
- Registry, a reader exists and no walk drew it (3): GOD.adj_catalyst, GOD.adj_friction, STEM.dm_mechanism.
- Registry, switch off only (14): ELEMENT_GOD.k2_functional, ELEMENT_GOD.k2_domain_readings, GOD.definition_line, GOD.pole_catalyst, GOD.face_teaser, POSITION.defline, POSITION.reading, POSITION.domain_readings, POSITION.relations, POSITION.turn_catalyst, POSITION.turn_friction, POSITION.shadow_line, POSITION.health_line, TG_PATTERN.reading. The seats list of an energy has no door in the new energy page (two tiles, EP1). By ruling 1 these go to the obsolete section as written_no_page, NO_DOOR.
- Registry, empty today: ELEMENT_GOD.k2_card, POSITION.life_chapter, STEM.who, STEM.energy_faces.
- Templated files with nothing drawn: tpl_carry_row, tpl_cast_line, tpl_core_energy_line, tpl_core_own_element, tpl_core_seal_explainer, tpl_dm_prescription, tpl_dx_line, tpl_element_verdict, tpl_elemental_draw, tpl_pattern_conclusion, tpl_pool_bridge, tpl_pool_note, tpl_presence_frames, tpl_section_teasers, tpl_self_report, tpl_verdict_line.
- Templates and unit families with a reader that no walk drew (13): tpl_almanac ENERGY · year, tpl_almanac TEMPLATED · mark, tpl_almanac TEMPLATED · pillar, tpl_codex_tests score, tpl_codex_tests reason, tpl_codex_tests root, tpl_codex_tests allies, tpl_depth TEMPLATED · bridge, tpl_depth TEMPLATED · rescue, tpl_depth TEMPLATED · season_need, tpl_type name, tpl_type five, tpl_year title.meet.
- Icons not in use (30): 10 Day Master line marks, 5 older section marks, 2 remedies, 2 yin and yang marks, dom-rel, 4 interface icons, 6 inline drawings. Picture families for the obsolete section (7): Pair painting 3:2, Fan painting, Function painting, Persona painting, Stem thumbnail, Brush samples, Background references.

## 5. Disagreements, step 1: station, registry, contract, REA_03

1. **station and _ORDER.json.** TEMPLATED holds 34 files and _ORDER.json lists 29. Missing from the order: tpl_chapters, tpl_depth, tpl_domains, tpl_stars, tpl_year. The transcription checker also maps 29 of the 34 (those five go through their own build tools).
2. **station and by_variable.** 98 registry fields sit under 91 key names, so the pivot has 91 files. Six names are shared across axes: term (CONDITION + POSITION), defline (CONDITION + POSITION), reading (CONDITION + POSITION + TG_PATTERN), function (ELEMENT_PAIR + FUNCTION_METRICS), domains (GOD + POSITION), yourNature_desc (STEM + STEM_BAND). A variable id must carry its axis.
3. **REA_03 §3 to §5 and the station.** 12 variables REA_03 names have no station key: k2_R, k2_X, k2_chips, k2_face, k2_gate_teaser, k2_persona_punchline, k2_ruling_domain, mean_line, palace_frames, self_card, stem_painting, stem_seal. self_card is LIVE LOCKED ×30 in REA_03 and sits in the station only as the retired set STEM_BAND · retired_2026-10-17_band_card.
4. **the station and REA_03 §3 to §5.** 61 of the 91 registry key names are not named in REA_03 §3 to §5 (among them fn_reading, edge, adj_chips, domain_climb, decade_lines, ladder, head, story, bars, run_line, turn_catalyst). 14 of the 34 templated files are not named there: tpl_almanac, tpl_chapters, tpl_codex_tests, tpl_compat, tpl_depth, tpl_domains, tpl_elemental_draw, tpl_ladder, tpl_now_line, tpl_section_teasers, tpl_self_report, tpl_stars, tpl_type, tpl_year.
5. **REA_03 status and the station.** tpl_carry_row and tpl_pool_bridge are LIVE in REA_03 and their station files hold retired content only. tpl_presence_frames and tpl_pattern_conclusion are PLANNED and hold empty patterns. dm_claims and dm_mechanism are PLANNED in REA_03, written 10 of 10 in the station and drawn by the new design. stem_keywords is RETIRED in REA_03 and the new Day Master page draws the keywords (28 of 30 labels). inscription is UNSURFACED in REA_03 and the new design draws it.
6. **REA_03 §1 and the station folders.** §1 has no row for ELEMENT_PAIR ×25, TG_PATTERN ×9 or FUNCTION_METRICS ×5, and gives POSITION ×7 where the folder holds 70 (god by seat). §2.3 counts about 41 templated globals, the folder holds 34. §1 marks STEM·BAND and ELEMENT·GOD Planned, both are written and live (30 of 30, 50 of 50).
7. **the code registry (archetypeSource.js) and the station.** STEM_CARD_DATA still exports subtitle, chips, yourNature.phrase, elementIntro, blocks and manual, and TG_CARD_DATA exports every legacy ten-god field. The station holds all of that only as __ore (306 and 237 units). The walks saw none of it drawn with the switch on. EnergyManualScreen.jsx and readingResolve.js still import the two tables, and the route app-manual still opens with no door to it.
8. **the contract (archetypeSchema.js) and the code registry.** ARCHETYPE_SCHEMA has groups gifts and shadows on the stem record. STEM_CARD_DATA has neither (they moved to dmPools.js, built from the station). The record has identity.inscription, keywords and overview, which the contract does not list. archetypeCoverage.js walks the contract and counts the two groups as optional and missing (15 fields present, 0 required missing for 庚).
9. **the contract and everything else.** VARY_DIMENSIONS has 13 dimensions. It has no dimension for the seat (7), the family (5), the element pair (25), the 8 parts of life, the star (19) or the period. tgPattern is 5 there and the station's TG_PATTERN is 9, a different class. lifeDomain is 4 there and the engine has 8. TIERS is free, pro, internal, mixed and pricing.js has free, seeker, advisor. The compound tg·lifeDomain×40 in code reads stem·lifeDomain×40 in REA_03 §1.
10. **the dev bar mirror (devVariables.js) and the station.** the Schema tab lists 35 variables on 5 surfaces of the older screens. 10 of its names are not station keys (stem_literacy, condition, lead_god_per_element, function_noun, roles, adj, glossary_body, self_card, position, k2_energy_card). It lists no variable of Domains, Life Chapters, Stars, the Blueprint, the Almanac, the year or compatibility.
11. **station text and code text.** 11 tables in src/content hold text with no live station key: dailyGuidance RELATIONS (35 units), PERSONA_READING (50), ENERGY_CONTENT (30), PERSONA_DOMAINS (13), FACE_CARD ruleT and ruleB (10), RIBBON_INTRO (5), ENERGY_TILE pol and art (5), DM_READING_FALLBACK (4), and the two legacy card tables. Code text with no station file: the Codex (8 entries, CodexScreen.jsx), the words sheet of the Reading tab (8 entries, one by CONDITION), GLOSS (GOD × 10, depthResolve.js:43) and STAGE_EN (LIFE_STAGE × 12, dayMetrics.js:60).
12. **FUNCTION_METRICS and the checker.** the measure scale sits beside candidates in FUNCTION_METRICS/*.json (key scale) and the retired lines sit under retired_gloss, outside __ore. The checker compares candidates only, so neither is under the transcription check (audit defect D5, still true).
13. **the station folder STEM_BAND_PATTERN and the code.** the README says 15 hand-authored 庚 variants live in stemVariants.js. STEM_VARIANTS holds 30 keys, all stem by band, and no pattern grain.
14. **CONDITION files and their fields.** the folder holds 5 files. 3 are conditions with 10 fields each. 2 are remedy terms (channel, refill) with 5 fields (term, zh, defline, appr_tail, kind). remedy is written for 2 of the 3 conditions (Balanced has none by design).
15. **station patterns and the code that prints the sentence.** tpl_hour_chip: the station line is "Cast without your hour — close, not exact. Discover it →" and ReadingPillarChartCard.jsx:116 writes "Cast without your hour. Close, not exact." in JSX, with full stops. tpl_relation_row: the station pattern is "{El} is your {Relation}" and JourneyStage.jsx:560 and :1198 write "{El} is your {function noun}" in JSX. Both sentences are drawn. Neither is read from the station.

## 6. Disagreements, step 8: a document's count against the code

1. **CONDITION.** Document: REA_03 §1: ×3 (+2). Brief: CONDITION 3. Code: journeyData.js CONDITION 3 + APPROACH 2. Two classes in one folder: the 3 conditions and the 2 remedy terms.
2. **POSITION.** Document: REA_03 §1: POSITION ×7 (pillar palace). §4 row: ×70 (god × gate·slot). Code: positions.js SLOTS 7, POSITION_READINGS 70. The folder is the compound GOD × POSITION. The primitive POSITION is 7.
3. **STEM_BAND_PATTERN.** Document: REA_03 §1: ×150, Partial (庚). Folder README: 15 hand-authored 庚 variants in stemVariants.js. Code: stemVariants.js STEM_VARIANTS holds 30 keys, all STEM_BAND. No pattern grain is left in code. Held and empty. The README’s 15 variants are no longer in code.
4. **TG_PATTERN.** Document: archetypeSchema.js VARY_CARDINALITY.tgPattern = 5 (pure, rooted, flowing, forging, tested). REA_03 §1 compound tags band·tgPattern×15, stem·band·tgPattern×150. Code: tgPatterns.js TG_PATTERNS 9, pairings.js PAIRING_RULES 9. One name, two classes: the contract’s 5 chart patterns and the station’s 9 classical pairings.
5. **TEMPLATED.** Document: REA_03 §2.3: templated globals ~41. Brief: 34. Code: n/a. _ORDER.json misses tpl_chapters, tpl_depth, tpl_domains, tpl_stars, tpl_year.
6. **DOMAIN.** Document: archetypeSchema.js lifeDomain = 4 (career, relationships, wealth, health). REA_03 §1 stem·lifeDomain×40, contract tg·lifeDomain×40. Code: almanac/index.js DOMAINS 8, positions.js DOMAIN_TAXONOMY 8. selfReportContent.js DOMAIN_ELEMENT 5 (Career, Relationships, Wealth, Health, Purpose). Three domain lists: 8 live, 5 in the Self-Report, 4 in the contract.
7. **TIER.** Document: archetypeSchema.js TIERS = free, pro, internal, mixed. Code: infra/pricing.js TIERS = free, seeker, advisor. The contract’s tier names are stale.
8. **FAMILY.** Document: Brief: FAMILY 5 = the five functions = RELATION. Code: journeyData.js FAMILY_FN keys self, resource, output, wealth, officer. almanac/index.js FN_OF_FAMILY and chartDepth.js FAMILY use seal for resource. K2_FUNCTIONS keys body, mind, expression, action, order. RELATION_LABELS keys own, feeds, tames, you_feed, you_tame. One class of 5 under five key sets and two station folders.
9. **ELEMENT order.** Document: n/a. Code: archetypeSchema ELEMENTS Wood, Fire, Earth, Metal, Water. dominanceWheel EL_ORDER metal, earth, water, wood, fire. Three orders for one class of 5.
10. **STAR.** Document: tpl_stars construct: 19 stars. ASSETS.md: 7 star families + the empty state. Code: stars.js STARS 17 + DAY_PILLAR_STARS 1 + the Void = 19. inkArt.jsx STAR_FAMILY 8 values. STARS kind holds help, test though the comment names help, test, mixed. Agree at 19. The kind mixed is named and never used.
11. **EVENT_KIND and DAY_SIGN.** Document: Brief: the day’s relation signs 8. Code: almanac/index.js KIND 6. BOND_KIND maps 7 classical bonds to the 6. readingIcons.js sign-* 8. 6 landing kinds + star + void = 8 signs. Agree.
12. **ring number.** Document: METHODS.md 2.13: a table of 15 numbers, 56 to 85. Code: compatMetrics.js ringNumber: 50 + 2 a level above the first on five measures, 50 to 90. compatibility.js SCORES kept as the fallback. The document describes the older rule.
13. **audit counts.** Document: COVERAGE.md: 7,291 live units, 112 retired sets, tpl_chapters 484, tpl_depth 494, tpl_stars 283, tpl_almanac 384, tpl_year 1,225. Code: n/a. The station grew since 2026-12-03 (other sessions are writing).
14. **VARY_LIBRARY status.** Document: archetypeSchema.js VARY_LIBRARY: tg planned, element available, band and tgPattern in-use, no dimension for position, family, condition pair, element pair, domain (8), star, period. Code: the content is keyed by all of those. The contract describes the legacy STEM_CARD_DATA model (schema version 0.1.0-draft).
15. **YEAR.** Document: VARY_CARDINALITY.annualPillar = 60, status available. Code: year.js YEAR_UNITS hold year signs 丙午 and 丁未, and 乙巳 in the lived form. 3 of 60 year signs carry written units.

## 7. Counts I could not prove, and what the walk did not open

- The deep walk taps a control once in a run (by its class, text and label), at most 16 new controls a stop. It does not type in a field, sign in, pay, share, or send a Mentor message. It does not open the routes app-selfreport, app-manual and app-draw as pages of the new design: they open by route and no door leads to them. Steps that failed: 0.
- A yes rests on text drawn in a walk. 44 registry yes answers rest on the first walk, on a pattern or on labels with a named reader, and carry a confidence note.
- JIAZI 60 has no list in code. ENERGY_STATE 7, GROUND 5, STRUCTURE_STATUS 3 and DOMAIN_MEASURE 3 are read from function bodies. SHOWN, SEEN_KIND, SEASON_JOB, GATE_SET, STRUCTURE_RULE, MEET_KIND, TURN_KIND and WORLD_PART are read from the unit keys, with no constant behind them.
- The sentence frames behind the day and pair measure facts (142 and 53 distinct sentences) are the audit's numbers, not recounted.
- A picture set by a style rule is not caught by the walk. The icon census is that of 2026-12-03, checked against the sprite ids of today's walks.
- One render error came up in the first walk: `LadderReading` threw "Cannot read properties of undefined (reading 'el')" twice and the error boundary recovered (`tmp/vite.log`). Not traced.

## 8. Open questions

The thirteen questions of the first report are answered by `01_AXIS_RULINGS.md`. Left for the director:
1. `tpl_relation_row`: the sentence "{El} is your {function}" is drawn from JSX. Is the station pattern the variable of that field, or is the field code text to move into the station (QA B1, in doubt).
2. The rows marked reader_exists_not_drawn: a reader exists and no walk drew them. Keep them live, or settle each with the engine over a large set of charts in Phase 2.
3. POLE in the keys is written three ways (grow, release, even. helping, heavy. catalyst, friction, balanced). The map needs one member list with these as aliases.

## 9. After the buddy check

- **B1, live content marked not read.** The walk now opens every expander, tab and control (`deepwalk.mjs`) and every answer was computed again. Now: GOD.decade_lines yes (1 of 120), tpl_depth GOD · year_domain only-with-the-switch-off, CONDITION.defline yes, CONDITION.fold_verdict yes, STEM.dm_mechanism reader_exists_not_drawn, POSITION.slot_zh no, tpl_codex_tests score reader_exists_not_drawn, reason reader_exists_not_drawn, root reader_exists_not_drawn, allies reader_exists_not_drawn, tpl_ladder function_plain yes, tpl_hour_chip yes, tpl_rx_ribbon pattern yes, tpl_type name reader_exists_not_drawn. tpl_relation_row is yes and flagged in doubt. A row with a reader that no walk drew is reader_exists_not_drawn, never no, and stays out of the obsolete feed.
- **B2, variants with text.** `inv_station.py` now counts text in any script and in lists. The six fields read 70, 70, 5, 9, 9, 5. Every variable was counted again: 93 of 98 hold text in every variant file. The Latin unit and label counts are unchanged, and labels in Chinese are counted beside them.
- **B3, inner dimensions.** Each inner set is now the union of the sub keys over all files, named only when every member belongs to the set. ELEMENT_PAIR.carry: CARRY_STATE×8 (7 a variant) · SUB_KEYS×2. carry_yin: CARRY_STATE×4 (3 a variant) · SUB_KEYS×2. GOD.decade_lines: DOMAIN×7 (3 a variant) · POLE×2 · TENSE×2. POSITION.domain_climb: DOMAIN×8 (3 a variant) · SUB_KEYS×5, where the 5 are headline and recognition and the three tense forms. STEM.ladder: 7 sub keys.
- **B4, axis tags of unit families.** `keygram.py` replaces the tags guessed from sizes. All 103 families are placed and 0 hold a token no rule took. mark is MARK×5. STAR · arriving is PERIOD×2 (decade, year). head is LEAD_KIND×7 with its own sub sets. rule is FAMILY×5 and POLE. Tense and a, b are recorded as forms and alternates. none, any and quiet are literals.
- **S1, S2.** 78 sets now (59 before): TENSE and ALTERNATE as form and alternate sets, STRENGTH, LEAD_KIND, CARRY_STATE, STEM_ELEMENT, ELEMENT_POLARITY, COMPAT_ART, HEXAGRAM_LINE, TIE, and the sets the unit keys use. The eight proofs of S2 cite the right constant and line.
- **S3.** A label answer needs a reader named in code. FAMILY.shadow_noun no, GOD.charge no, FAMILY.family_key no. tpl_carry_lead: Overfueled yes, Underfueled yes, Balanced no.
- **S4.** The zero probe patterns are now looked for by their fixed words in order and settled from code where the walk is silent. Each carries its basis. The tpl_hour_chip difference is disagreement 15 of section 5.
- **S5.** The journey sprite is a source for its 23 base symbols and no id is left without a source. The family ar is POLE × 3 with 2 drawn. The 24 inline drawings have a file, a line and a name. The five first run signs are filed under ELEMENT and the two taichi marks under POLARITY. The collection sits in 7 families.
- **S6.** 339 raster files and 2 svg. App icons are out of the obsolete feed. `retired.json · images` and section 4 list the same 7 families. The fourth year sign is dropped: the Year page shows three years, so the grid needs 238 and holds 181.
- **S7.** The measure family is named ROLE (5), folding to POLE × 3 on the page. The third domain measure is effort.
- **S8.** Section 7 says what the walk opens and what it does not.
- **N3.** Recorded: the words sheet of the Reading tab, GLOSS and STAGE_EN (`variables_existing.json · code_built_text`), the birth chart as an engine output (`metrics_existing.json`, family BIRTH_CHART), and the routes with no door.
- **Rulings.** Axis ids follow `01_AXIS_RULINGS.md` section D (GOD_POSITION, TG_PAIRING, ELEMENT_PAIR_UNORDERED, the ELEMENT order, FAMILY members with aliases). The obsolete feed carries the statuses of ruling 11.
