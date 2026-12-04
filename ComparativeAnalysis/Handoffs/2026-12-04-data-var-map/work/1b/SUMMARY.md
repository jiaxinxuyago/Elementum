# Phase 1B: the variable base as it stands

Date 2026-12-04. Revised the same day after the buddy check (section 9). Every number here comes from a script in `scripts/` and can be made again. Nothing outside this folder was changed.

## 1. How it was made
- `inv_station.py` walks the station and counts text in any script. `keygram.py` holds the key grammar: every key token is put in a set by its value and by the place the resolver gives it. `codemap.mjs` is the transcription checker with its writes removed. `map_content.mjs` matches every string of `src/content` against the station. `inv_code.mjs` reads every set from the code. `inv_icons.mjs` reads the icon sources and the census of 2026-12-03. `assets.py` is the audit's picture walker, run again.
- `deepwalk.mjs` walks the running build with the switch on and opens every disclosure: at each of 4,499 stops it reads the visible text (inactive journey screens hidden), opens every closed expander (75 sets), every tab (50 tab sets), and taps every other control once (1,686 taps that opened something: word pills, keyword chips, links, doors, tiles, wheel dots), then puts the page back. 9 runs: bal advisor, nohour advisor, ref advisor, ref free, ref seeker, x1 advisor, with the reading, Almanac and compatibility parts of three of them walked a second time so that every page behind a door is read. The first walks (17 chart and tier runs, 104 Almanac readings tile by tile) stay as a second body of evidence. One run and the seats list were walked with the switch off.
- `probe_walk.py` asks of each station string: was it drawn. A string counts through runs of its words that no other variable holds. Slot patterns are also looked for by their fixed words in order. Short labels count only with a reader named in code.
- `read_by_new_design`: **yes** drawn in a walk. **no** no reader in any switch-on code path, or no text. **reader_exists_not_drawn** a reader exists in a switch-on path and no walk drew it. **only-with-the-switch-off** drawn or readable only with the switch off.

## 2. Totals
| File | What | Count |
|---|---|---|
| variables_existing.json | station JSON files | 258 (+ README of STEM_BAND_PATTERN + _ORDER.json = 260) |
| | station fields (axis and key) | 98 under 91 key names: 87 variables and 11 keys (ruling 15). The table `keys` holds 13 rows with two key tables of tpl_cycle_line. 4,169 units, 1,706 labels, 224 more labels in Chinese, 136,800 words |
| | templated files | 34, holding 181 templates or unit families. 3,235 units, 181 labels, 128,729 words |
| | live units in all | 7,404 (the audit counted 7,291 on 2026-12-03) |
| | registry variables read by the new design | yes 47 (3,056 units). no 22 (164). reader_exists_not_drawn 2 (0). switch-off only 16 (949) |
| | templates and unit families read | yes 132 (3,190 strings). no 39 (129). reader_exists_not_drawn 5 (38). switch-off only 5 (49) |
| | tables in src/content with text outside the live station | 11: written_no_page 8, mentor_context 2, station_text 1 (ruling 16) |
| metrics_existing.json | measure families | 19, holding 62 single measures. 30 are level or thread measures (15 function, 5 day, 7 pair, 3 domain). 11 plain marks |
| icons_existing.json | icons | 107 (83 with an id, 24 inline). 77 in use, 30 not. The 38 collection icons sit in 7 families |
| images_existing.json | pictures | 339 raster files (and 2 svg), 91.8 MB, 27 families. 17 variant grids need 238 files and hold 181 (57 missing). 18 families seen drawn by the new design |
| retired.json | retired sets in `__ore` | 115 (11,459 units, 349,443 words). The audit's 112 plus 3 written since. 3 of the 115 are notes, not content |
| | other retired keys | 5 (`retired_gloss`, 75 measure lines). STEM_BAND_PATTERN ×150 is obsolete (ruling 13) |
| | rows for the obsolete section | 77: written_no_page 62, old_design_only 12, parked_by_ruling 3. Kept out of it: 7 rows with a reader that no walk drew, 13 keys, and 13 empty fields and push lines. 30 icon ids not in use. 7 picture families |
| axes_existing.json | sets found in code | 82 (3 of them form or alternate sets). 103 unit families with their key grammar. 15 places where a document and the code differ |

## 3. Every set found, with its count and proof
Proof is a file under `Elementum_App/src/`, the constant, and its line. Ids follow ruling D. (form) and (alt) mark the sets that are forms and alternates, not axes.

| Set | Count | Proof | Set | Count | Proof |
|---|---|---|---|---|---|
| ELEMENT | 5 | `contract/archetypeSchema.js · ELEMENTS`:52 | STAR_FAMILY | 8 | `components/journey/inkArt.jsx · STAR_FAMILY`:74 |
| POLARITY | 2 | `engine/calculator.js · STEM_YIN`:32 | STAR_KIND | 2 | `engine/depth/stars.js · STARS`:27 |
| STEM | 10 | `engine/calculator.js · HS`:28 | STRUCTURE | 11 | `engine/depth/chartDepth.js · STRUCTURE_NAME`:35 |
| BRANCH | 12 | `engine/calculator.js · EB`:29 | STRUCTURE_STATUS | 3 | `engine/depth/chartDepth.js · structureOf`:54 |
| ANIMAL | 12 | `engine/almanac/yearSign.js · YEAR_ANIMAL`:19 | STEM_MONTH | 120 | `engine/depth/seasonTable.js · SEASON_TABLE`:3 |
| JIAZI | 60 | `engine/calculator.js · HS x EB stepped together (index % 10, index % 12)` | BOND | 6 | `components/reading/depthResolve.js · BOND_KEY`:55 |
| GOD | 10 | `engine/almanac/index.js · GOD_ID`:36 | YEAR_REACTION | 14 | `engine/almanac/yearReactions.js · REACTION_ID`:37 |
| FAMILY | 5 | `content/k2.js · K2_FUNCTIONS`:33 | HEXAGRAM | 64 | `engine/almanac/heluo.js · GRID`:40 |
| CONDITION | 3 | `components/journey/journeyData.js · CONDITION`:123 | TRIGRAM | 8 | `engine/almanac/heluo.js · TRI`:30 |
| BAND | 3 | `contract/archetypeSchema.js · BANDS`:50 | WORLD_YEAR | 9 | `engine/almanac/yearReactions.js · WORLD`:94 |
| REMEDY | 2 | `components/journey/journeyData.js · APPROACH`:124 | LIFE_STAGE | 12 | `engine/dayMetrics.js · STAGES`:55 |
| POLE | 3 | `content/ladder.js · LADDER_TRY_POLE`:318 | FUNCTION_MEASURE | 15 | `content/metrics.js · FUNCTION_METRICS`:53 |
| PERIOD_SIDE | 2 | `components/reading/domainsResolve.js · decadePole`:72 | DAY_MEASURE | 5 | `engine/dayMetrics.js · dayMetrics`:95 |
| ROLE | 5 | `engine/energyRoles.js · ROLE_ORDER`:80 | PAIR_MEASURE | 7 | `engine/compatMetrics.js · compatMetrics`:97 |
| VOLUME | 5 | `engine/energyRoles.js · volumeOf`:23 | DOMAIN_MEASURE | 3 | `components/journey/JourneyStage.jsx · domMeasure`:605 |
| LEVEL | 5 | `engine/functionMetrics.js · traitLevel`:24 | THREAD_STAND | 5 | `components/dashboard/tabs/CompatB1.jsx · WHERE`:71 |
| LEVEL_BAND | 3 | `content/metrics.js · FUNCTION_METRIC_SCALE.bands`:18 | DRAW_DECK | 5 | `content/elementalDraw.js · DRAW_DECKS`:4 |
| POSITION | 7 | `content/positions.js · SLOTS`:37 | SELF_REPORT_CHAPTER | 5 | `content/selfReportContent.js · CHAPTER_ELEMENT`:24 |
| GATE | 4 | `content/positions.js · GATES`:12 | SELF_REPORT_DOMAIN | 5 | `content/selfReportContent.js · DOMAIN_ELEMENT`:63 |
| DOMAIN | 8 | `engine/almanac/index.js · DOMAINS`:29 | SCHEMA_LIFE_DOMAIN | 4 | `contract/archetypeSchema.js · VARY_CARDINALITY.lifeDomain`:107 |
| LIFT | 5 | `components/dashboard/almanac/almanacResolve.js · LIFT_WORD`:35 | TENSE (form) | 3 | `components/reading/depthResolve.js · gateTense`:77 |
| TIER | 3 | `infra/pricing.js · TIERS`:9 | ALTERNATE (alt) | 2 | `components/reading/chaptersResolve.js · resolveEnergyChapters`:175 |
| STEM_BAND | 30 | `content/stemVariants.js · STEM_VARIANTS`:18 | STRENGTH | 2 | `engine/almanac/yearReactions.js · isStrong`:24 |
| ELEMENT_GOD | 50 | `content/k2.js · K2_CELLS`:77 | CARRY_STATE | 8 | `components/journey/journeyData.js · CARRY_POLES`:306 |
| ELEMENT_PAIR | 25 | `content/pairs.js · PAIR_CELLS`:20 | STEM_ELEMENT | 50 | `components/journey/inkArt.jsx · stripArt`:31 |
| GOD_POSITION | 70 | `content/positions.js · POSITION_READINGS`:57 | ELEMENT_POLARITY | 10 | `components/journey/inkArt.jsx · energyHero`:32 |
| TG_PAIRING | 9 | `content/tgPatterns.js · TG_PATTERNS`:20 | COMPAT_ART | 11 | `components/journey/inkArt.jsx · compatArt`:80 |
| PAIRING_RULE | 9 | `engine/depth/pairings.js · PAIRING_RULES`:13 | HEXAGRAM_LINE (form) | 6 | `content/year.js · YEAR_UNITS`:3 |
| CHART_PATTERN | 5 | `contract/archetypeSchema.js · PATTERNS`:51 | TIE | 7 | `engine/compatMetrics.js · TIE_WORD`:79 |
| ELEMENT_PAIR_UNORDERED | 15 | `content/compatContent.js · COMPAT_PAIR_TEXT`:3 | BREAKER | 16 | `content/depth.js · DEPTH_UNITS`:3 |
| PAIR_RELATION | 5 | `content/compatContent.js · COMPAT_TEASER`:81 | BREAKER_DETAIL | 12 | `content/depth.js · DEPTH_UNITS`:3 |
| EVENT_KIND | 6 | `engine/almanac/index.js · KIND`:43 | LUNAR_SIDE | 2 | `components/dashboard/almanac/yearResolve.js · resolveYear`:74 |
| DAY_SIGN | 8 | `icons/readingIcons.js · READING_ICONS`:26 | SHOWN | 3 | `content/depth.js · DEPTH_UNITS`:3 |
| LEAD_KIND | 12 | `engine/almanac/index.js · RARITY`:47 | SEEN_KIND | 2 | `content/depth.js · DEPTH_UNITS`:3 |
| STAR_DAY | 8 | `engine/almanac/index.js · STAR_DAY`:45 | SEASON_JOB | 6 | `content/depth.js · DEPTH_UNITS`:3 |
| MARK | 5 | `engine/almanac/index.js · MARK_SCORE`:46 | GATE_SET | 11 | `content/depth.js · DEPTH_UNITS`:3 |
| ENERGY_STATE | 7 | `engine/almanac/index.js · energyState`:153 | STRUCTURE_RULE | 9 | `content/depth.js · DEPTH_UNITS`:3 |
| GROUND | 5 | `engine/almanac/index.js · groundRelation`:145 | MEET_KIND | 4 | `content/year.js · YEAR_UNITS`:3 |
| PERIOD | 3 | `engine/almanac/index.js · RARITY`:47 | TURN_KIND | 3 | `content/year.js · YEAR_UNITS`:3 |
| SOLAR_TERM | 12 | `engine/almanac/solarTerms.js · TERM_NAMES`:5 | WORLD_PART | 10 | `content/year.js · YEAR_UNITS`:3 |
| STAR | 19 | `engine/depth/stars.js · STARS + DAY_PILLAR_STARS + voidOf`:27 | STAR_ARRIVAL_PERIOD | 2 | `content/depthStars.js · STAR_UNITS`:3 |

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
- Registry, written and with no reader (18): CONDITION.zh, CONDITION.cond_tail, ELEMENT.energy_tile_hook, ELEMENT.energy_tile_tag, ELEMENT_GOD.structural_interaction, ELEMENT_GOD.k2_overview, FAMILY.relation_noun, FAMILY.shadow_noun, FAMILY.family_line, FUNCTION_METRICS.element_note, GOD.charge, GOD.pole_friction, GOD.face_kw, GOD.family_brief, GOD.family_clause, GOD.family_element, STEM.pinyin_display, TG_PATTERN.line.
- Registry, a reader exists and no walk drew it (2): GOD.adj_catalyst, GOD.adj_friction.
- Registry, switch off only (16): ELEMENT_GOD.k2_functional, ELEMENT_GOD.k2_domain_readings, GOD.domains, GOD.definition_line, GOD.pole_catalyst, GOD.face_teaser, POSITION.defline, POSITION.reading, POSITION.teaser, POSITION.domain_readings, POSITION.relations, POSITION.turn_catalyst, POSITION.turn_friction, POSITION.shadow_line, POSITION.health_line, TG_PATTERN.reading. The seats list of an energy has no door in the new energy page (two tiles, EP1). By ruling 1 the seat fields go to the obsolete section as written_no_page, NO_DOOR. The others go as old_design_only.
- Registry, empty today: ELEMENT_GOD.k2_card, POSITION.life_chapter, STEM.who, STEM.energy_faces.
- Templated files with nothing drawn: tpl_carry_lead, tpl_carry_row, tpl_cast_line, tpl_core_energy_line, tpl_core_own_element, tpl_core_seal_explainer, tpl_dm_prescription, tpl_dx_line, tpl_element_verdict, tpl_elemental_draw, tpl_hour_chip, tpl_pattern_conclusion, tpl_pill_title, tpl_pool_bridge, tpl_pool_note, tpl_presence_frames, tpl_relation_row, tpl_section_teasers, tpl_self_report, tpl_share_coreline, tpl_verdict_line.
- Templates and unit families with a reader that no walk drew (5): tpl_almanac ENERGY · year, tpl_depth TEMPLATED · bridge, tpl_depth TEMPLATED · rescue, tpl_depth TEMPLATED · season_need, tpl_year title.meet.
- Icons not in use (30): 10 Day Master line marks, 5 older section marks, 2 remedies, 2 yin and yang marks, dom-rel, 4 interface icons, 6 inline drawings. Picture families for the obsolete section (7): Pair painting 3:2, Fan painting, Function painting, Persona painting, Stem thumbnail, Brush samples, Background references.

## 5. Disagreements, step 1: station, registry, contract, REA_03
1. **station and _ORDER.json.** TEMPLATED holds 34 files and _ORDER.json lists 29. Missing from the order: tpl_chapters, tpl_depth, tpl_domains, tpl_stars, tpl_year. The transcription checker also maps 29 of the 34 (those five go through their own build tools).
2. **station and by_variable.** 98 registry fields sit under 91 key names, so the pivot has 91 files. Six names are shared across axes: term (CONDITION + POSITION), defline (CONDITION + POSITION), reading (CONDITION + POSITION + TG_PATTERN), function (ELEMENT_PAIR + FUNCTION_METRICS), domains (GOD + POSITION), yourNature_desc (STEM + STEM_BAND). A variable id must carry its axis.
3. **REA_03 §3 to §5 and the station.** 12 variables REA_03 names have no station key: k2_R, k2_X, k2_chips, k2_face, k2_gate_teaser, k2_persona_punchline, k2_ruling_domain, mean_line, palace_frames, self_card, stem_painting, stem_seal. self_card is LIVE LOCKED ×30 in REA_03 and sits in the station only as the retired set STEM_BAND · retired_2026-10-17_band_card.
4. **the station and REA_03 §3 to §5.** 51 of the 91 registry key names are not named in REA_03 §3 to §5 (among them fn_reading, edge, adj_chips, domain_climb, decade_lines, ladder, head, story, bars, run_line, turn_catalyst). 14 of the 34 templated files are not named there: tpl_almanac, tpl_chapters, tpl_codex_tests, tpl_compat, tpl_depth, tpl_domains, tpl_elemental_draw, tpl_ladder, tpl_now_line, tpl_section_teasers, tpl_self_report, tpl_stars, tpl_type, tpl_year.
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
15. **station patterns and the code that prints the sentence.** tpl_hour_chip: the station line joins "Cast without your hour" and "close, not exact" with a dash, and ReadingPillarChartCard.jsx:116 writes them in JSX as two sentences with full stops. tpl_relation_row: the station pattern is "{El} is your {Relation}" and JourneyStage.jsx:560 and :1198 write "{El} is your {function noun}" in JSX. Both sentences are drawn. Neither is read from the station.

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
- A yes rests on text drawn in a walk. 14 registry yes answers rest on the first walk, on a pattern or on labels with a named reader, and carry a confidence note.
- JIAZI 60 has no list in code. ENERGY_STATE 7, GROUND 5, STRUCTURE_STATUS 3 and DOMAIN_MEASURE 3 are read from function bodies. SHOWN, SEEN_KIND, SEASON_JOB, GATE_SET, STRUCTURE_RULE, MEET_KIND, TURN_KIND and WORLD_PART are read from the unit keys, with no constant behind them.
- The sentence frames behind the day and pair measure facts (142 and 53 distinct sentences) are the audit's numbers, not recounted.
- A picture set by a style rule is not caught by the walk. The icon census is that of 2026-12-03, checked against the sprite ids of today's walks.
- One render error came up in the first walk: `LadderReading` threw "Cannot read properties of undefined (reading 'el')" twice and the error boundary recovered (`tmp/vite.log`). Not traced.

## 8. Open questions
The thirteen questions of the first report are answered by `01_AXIS_RULINGS.md` (rulings 1 to 13), and the three of the first revision by rulings 15, 18 and 20 and by the code (section 10). One stays open:
1. The rows marked reader_exists_not_drawn: a reader exists and no walk drew them (rescue, bridge, season_need, title.meet, ENERGY · year of the Almanac, the two adj fallbacks). Phase 2 settles each by running the engine over a large set of charts.

## 9. After the buddy check
- **B1, live content marked not read.** The walk now opens every expander, tab and control (`deepwalk.mjs`) and every answer was computed again. Now: GOD.decade_lines yes (52 of 120), tpl_depth GOD · year_domain yes, CONDITION.defline yes, CONDITION.fold_verdict yes, STEM.dm_mechanism yes, POSITION.slot_zh yes, tpl_codex_tests score yes, reason yes, root yes, allies yes, tpl_ladder function_plain yes, tpl_rx_ribbon pattern yes, tpl_type name yes. The hour chip and the relation sentence are drawn, and section 10 files them as code text. A row with a reader that no walk drew is reader_exists_not_drawn, never no, and stays out of the obsolete feed.
- **B2, variants with text.** `inv_station.py` now counts text in any script and in lists. The six fields read 70, 70, 5, 9, 9, 5. Every field was counted again: 93 of 98 hold text in every variant file. The Latin unit and label counts are unchanged, and labels in Chinese are counted beside them.
- **B3, inner dimensions.** Each inner set is now the union of the sub keys over all files, named only when every member belongs to the set. ELEMENT_PAIR.carry: CARRY_STATE×8 (7 a variant) · SUB_KEYS×2. carry_yin: CARRY_STATE×4 (3 a variant) · SUB_KEYS×2. GOD.decade_lines: DOMAIN×7 (3 a variant) · POLE×2 · TENSE×2. POSITION.domain_climb: DOMAIN×8 (3 a variant) · SUB_KEYS×5, where the 5 are headline and recognition and the three tense forms. STEM.ladder: 7 sub keys. (helping and heavy are PERIOD_SIDE since ruling 20.)
- **B4, axis tags of unit families.** `keygram.py` replaces the tags guessed from sizes. All 103 families are placed and 0 hold a token no rule took. mark is MARK×5. STAR · arriving is PERIOD×2 (decade, year). head is LEAD_KIND×7 with its own sub sets. rule is FAMILY×5 and POLE. Tense and a, b are recorded as forms and alternates. none, any and quiet are literals.
- **S1, S2.** 82 sets now (59 before): TENSE and ALTERNATE as form and alternate sets, STRENGTH, LEAD_KIND, CARRY_STATE, STEM_ELEMENT, ELEMENT_POLARITY, COMPAT_ART, HEXAGRAM_LINE, TIE, and the sets the unit keys use. The eight proofs of S2 cite the right constant and line.
- **S3.** A label answer needs a reader named in code. FAMILY.shadow_noun no, GOD.charge no, FAMILY.family_key key (ruling 15). tpl_carry_lead: Overfueled no, Underfueled no, Balanced no.
- **S4.** The zero probe patterns are now looked for by their fixed words in order and settled from code where the walk is silent. Each carries its basis. The tpl_hour_chip difference is disagreement 15 of section 5.
- **S5.** The journey sprite is a source for its 23 base symbols and no id is left without a source. The family ar is POLE × 3 with 2 drawn. The 24 inline drawings have a file, a line and a name. The five first run signs are filed under ELEMENT and the two taichi marks under POLARITY. The collection sits in 7 families.
- **S6.** 339 raster files and 2 svg. App icons are out of the obsolete feed. `retired.json · images` and section 4 list the same 7 families. The fourth year sign is dropped: the Year page shows three years, so the grid needs 238 and holds 181.
- **S7.** The measure family is named ROLE (5), folding to POLE × 3 on the page. The third domain measure is effort.
- **S8.** Section 7 says what the walk opens and what it does not.
- **N3.** Recorded: the words sheet of the Reading tab, GLOSS and STAGE_EN (`variables_existing.json · code_built_text`), the birth chart as an engine output (`metrics_existing.json`, family BIRTH_CHART), and the routes with no door.
- **Rulings.** Axis ids follow `01_AXIS_RULINGS.md` section D (GOD_POSITION, TG_PAIRING, ELEMENT_PAIR_UNORDERED, the ELEMENT order, FAMILY members with aliases). The obsolete feed carries the statuses of ruling 11.

## 10. After the second check
1. **POSITION.domains** is yes: `ReadingPillarChartCard.jsx`:20 prints it on the Birth chart. Out of the keys.
2. **GOD.definition_line** is only-with-the-switch-off, old_design_only, in the obsolete feed.
3. **GOD.domains** is only-with-the-switch-off, old_design_only, in the obsolete feed.
4. **tpl_type · five** is no, written_no_page, in the obsolete feed.
5. **Keys (ruling 15, S3).** STEM.door_note is a key. The table `keys` of `variables_existing.json` holds 13 rows: CONDITION.kind, ELEMENT_GOD.dm_element, FAMILY.family_key, FUNCTION_METRICS.function, FUNCTION_METRICS.gods, GOD.ruling_domains, POSITION.gate, POSITION.slot_kind, STEM.door_note, TG_PATTERN.trigger_gods, TG_PATTERN.target_domains, tpl_cycle_line.feeds, tpl_cycle_line.tames. They are out of the variables (87 registry variables stay) and out of the obsolete feed. tpl_cycle_line · feeds and tames are keys by the code: `journeyData.js`:604 to 606 and `EnergyJourney.jsx`:154 and :155 use them to find which element feeds or checks another, and never print them.
6. **Two key levels (B6, S1, ruling 17).** Compounds: domains · domain_gaps: DOMAIN_GATE 21. ladder · nature_pair: ELEMENT_PAIR 20. ladder · in_you: FAMILY_VOLUME 25. ladder · notice: FAMILY_LEVEL_BAND 15. ladder · try: FAMILY_POLE 15. ladder · try_bridged: FAMILY_BRIDGE 10. now_line · fn_clause: CONDITION_FAMILY 12. self_report · chapter_element: SELF_REPORT_CHAPTER_ELEMENT 25. self_report · domain_element: SELF_REPORT_DOMAIN_ELEMENT 25. Forms: tpl_ladder · condition is CONDITION 3 with 3 forms, tpl_compat · pairs is ELEMENT_PAIR_UNORDERED 15 with 3 forms. S1: teaser is PAIR_RELATION×5, mode, relation_labels and family_teams are FAMILY×5 by alias, needs is NEED_STATE×7 (VOLUME 5 and same, balanced). By script: of the 78 other templates 0 are unexplained and 3 state absent cells (nature_pair 5, verdict_line clauses 4, presence_frames empty). Of the 103 unit families 78 hold the full product of their sets, 25 state their absent cells (1,839 in all, 841 of them in STRUCTURE · status, which stays COUNT_UNPROVEN by ruling 10) and 0 are unexplained. Each row carries `count_check`.
7. **A yes on one or two matched strings (ruling 18).** 19 such rows stand, each with `reader_on_a_switch_on_page`: CONDITION.fold_verdict, CONDITION.run_short, CONDITION.appr_tail, ELEMENT_GOD.adj_chips, tpl_almanac · STAR · day, tpl_almanac · TEMPLATED · echo, tpl_almanac · TEMPLATED · mark, tpl_almanac · TEMPLATED · pillar, tpl_cycle_line · relation_labels, tpl_depth · TEMPLATED · year_bond, tpl_domains · domain_unruled, tpl_domains · domain_unruled_headline, tpl_ladder · need_phrase, tpl_now_line · core, tpl_year · lived.meet, tpl_year · lived.title.meet, tpl_year · meet, tpl_year · title.domain, tpl_year · title.land. Changed: CONDITION.cond_tail is no (the model carries condTail and no component reads it).
8. **S2.** STAR · arriving is STAR_ARRIVAL_PERIOD×2. The token decade of ENERGY · favours is a literal. head is LEAD_KIND×5 with energy and land as its two parts. star_void is STAR_KIND×2 and the literal own. BREAKER 16, BREAKER_DETAIL 12 and LUNAR_SIDE 2 are in the table, which now holds 82 sets.
9. **S4, ruling 20.** POLE is grow, release, keep with the aliases catalyst, friction, balanced, even. helping and heavy are PERIOD_SIDE × 2, proven at `domainsResolve.js`:72 and `almanacResolve.js`:102. REA_01 does not name it (no line of REA_01_Archetype_System.md holds helping or a period side), so it carries NEW_AXIS and SPECIAL_FAMILY. FAMILY runs body, mind, expression, action, order.
10. **S5, ruling 16.** The 11 code tables: mentor_context 2 (RELATIONS, PERSONA_READING: `consultantPayload.js`:102 and :155, live, NOT_IN_STATION). written_no_page 8, in the obsolete feed with their code path (PERSONA_DOMAINS, ENERGY_CONTENT, RIBBON_INTRO and DM_READING_FALLBACK have no importer. FACE_CARD ruleT and ruleB, ENERGY_TILE pol and the legacy fields of STEM_CARD_DATA and TG_CARD_DATA have no reader on a page with a door). station text 1 (TG_PATTERNS). None is drawn by a switch-on page.
11. **S6, ruling 14.** GOD.decade_lines stays yes. No change was needed here.
12. **tpl_relation_row, from the code.** `JourneyStage.jsx`:560 writes the sentence in JSX and reads no pattern. The station pattern lives only as a literal in `tools/export-reading-templates.mjs`:366. So the pattern is no, written_no_page, and the drawn sentence is code text, NOT_IN_STATION (`code_built_text · sentences_written_in_jsx`). The same holds, by the same proof, for tpl_hour_chip (`ReadingPillarChartCard.jsx`:116, tool line 373) and tpl_share_coreline (`JourneyStage.jsx`:1888, tool line 370): both are no now. The checker had tpl_hour_chip as yes.
