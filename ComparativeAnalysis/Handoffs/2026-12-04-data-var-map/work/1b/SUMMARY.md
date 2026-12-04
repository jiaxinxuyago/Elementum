# Phase 1B: the variable base as it stands

Date 2026-12-04. Every number here comes from a script in `scripts/` and can be made again. Nothing outside this folder was changed.

## 1. How it was made
- `inv_station.py` walks the station. `codemap.mjs` is the transcription checker with its writes removed: it gives the field map between the station and `src/content`. `map_content.mjs` matches every string of `src/content` against the station. `inv_code.mjs` reads every set from the code's own constants. `inv_icons.mjs` reads the icon sources and the census of 2026-12-03. `assets.py` is the audit's picture walker, run again today.
- `textwalk.mjs`, `yearwalk.mjs` and `seatwalk.mjs` walk the running build and keep every line of text and every picture path a page draws: 17 chart and tier runs with the switch on (0 steps missed), 104 Almanac readings opened tile by tile, 1 run with the switch off, and the seats list of an energy with the switch off. `probe_walk.py` then asks of each station string: was it drawn. A string counts only through text no other variable holds.
- `read_by_new_design` has the values yes, no, only-with-the-switch-off, and for 8 unit families not-seen-in-walk (a resolver selects them, no walked chart or day called them).

## 2. Totals

| File | What | Count |
|---|---|---|
| variables_existing.json | station JSON files | 258 (+ README of STEM_BAND_PATTERN + _ORDER.json = 260) |
| | registry variables (axis and key) | 98 under 91 key names. 4,169 units, 1,706 labels, 136,800 words |
| | templated files | 34, holding 183 templates or unit families. 3,235 units, 181 labels, 128,729 words |
| | live units in all | 7,404 (the audit counted 7,291 on 2026-12-03) |
| | registry variables read by the new design | yes 55 (2,924 units). no 31 (446 units). only with the switch off 12 (799 units) |
| | templates and unit families read | yes 125 (3,142 strings). no 46 (194). not seen in the walk 8 (34). only with the switch off 4 (46) |
| | tables in src/content with text outside the live station | 11 |
| metrics_existing.json | measure families | 18, holding 61 single measures. 30 are level or thread measures (15 function, 5 day, 7 pair, 3 domain). 11 plain marks |
| icons_existing.json | icons | 107 (83 with an id, 24 inline). 77 in use, 30 not. 38 in the reading collection, in 11 axis families |
| images_existing.json | pictures | 341 files, 91.8 MB, 27 families. 17 variant grids need 239 files and hold 181 (58 missing). 18 families seen drawn by the new design |
| retired.json | retired sets in `__ore` | 115 (11,459 units, 349,443 words). The audit's 112 plus 3 written since (`retired_2026-12-03_beta1_batch` in GOD, POSITION, TEMPLATED). 3 of the 115 are notes, not content |
| | other retired keys | 5 (`retired_gloss`, 75 measure lines). Held: STEM_BAND_PATTERN ×150 |
| | variables no new screen reads | 93 rows (16 only with the switch off). 30 icon ids not in use. 9 picture families not seen |
| axes_existing.json | sets found in code | 59. 103 unit key classes. 15 places where a document and the code differ |

## 3. Every set found, with its count and proof

| Set | Count | Proof (file under `Elementum_App/src/`, constant, line) |
|---|---|---|
| ELEMENT | 5 | `contract/archetypeSchema.js · ELEMENTS`:52 |
| POLARITY | 2 | `engine/calculator.js · STEM_YIN`:32 |
| STEM | 10 | `engine/calculator.js · HS`:28 |
| BRANCH | 12 | `engine/calculator.js · EB`:29 |
| ANIMAL | 12 | `engine/almanac/yearSign.js · YEAR_ANIMAL`:19 |
| JIAZI | 60 | `engine/calculator.js · HS x EB stepped together (index % 10, index % 12)` |
| GOD | 10 | `engine/almanac/index.js · GOD_ID`:36 |
| FAMILY | 5 | `components/journey/journeyData.js · FAMILY_FN`:38 |
| CONDITION | 3 | `components/journey/journeyData.js · CONDITION`:123 |
| BAND | 3 | `contract/archetypeSchema.js · BANDS`:50 |
| REMEDY | 2 | `components/journey/journeyData.js · APPROACH`:124 |
| POLE | 3 | `content/ladder.js · LADDER_TRY_POLE`:318 |
| ROLE | 5 | `engine/energyRoles.js · ROLE_ORDER`:80 |
| VOLUME | 5 | `engine/energyRoles.js · volumeOf`:23 |
| LEVEL | 5 | `engine/functionMetrics.js · traitLevel`:24 |
| LEVEL_BAND | 3 | `content/metrics.js · FUNCTION_METRIC_SCALE`:18 |
| POSITION | 7 | `content/positions.js · SLOTS`:37 |
| GATE | 4 | `content/positions.js · GATES`:12 |
| DOMAIN | 8 | `engine/almanac/index.js · DOMAINS`:29 |
| LIFT | 5 | `components/dashboard/almanac/almanacResolve.js · LIFT_WORD`:35 |
| TIER | 3 | `infra/pricing.js · TIERS`:9 |
| STEM_BAND | 30 | `content/stemVariants.js · STEM_VARIANTS`:18 |
| ELEMENT_GOD | 50 | `content/k2.js · K2_CELLS`:77 |
| ELEMENT_PAIR | 25 | `content/pairs.js · PAIR_CELLS`:20 |
| GOD_POSITION | 70 | `content/positions.js · POSITION_READINGS`:57 |
| TG_PATTERN | 9 | `content/tgPatterns.js · TG_PATTERNS`:20 |
| PAIRING_RULE | 9 | `engine/depth/pairings.js · PAIRING_RULES`:13 |
| TG_STRUCTURE_PATTERN | 5 | `contract/archetypeSchema.js · PATTERNS`:51 |
| DM_ELEMENT_PAIR_UNORDERED | 15 | `content/compatContent.js · COMPAT_PAIR_TEXT`:3 |
| PAIR_RELATION | 5 | `content/compatContent.js · COMPAT_TEASER`:81 |
| EVENT_KIND | 6 | `engine/almanac/index.js · KIND`:43 |
| DAY_SIGN | 8 | `icons/readingIcons.js · READING_ICONS`:26 |
| STAR_DAY | 8 | `engine/almanac/index.js · STAR_DAY`:45 |
| MARK | 5 | `engine/almanac/index.js · MARK_SCORE`:46 |
| ENERGY_STATE | 7 | `engine/almanac/index.js · energyState`:153 |
| GROUND | 5 | `engine/almanac/index.js · groundRelation`:145 |
| PERIOD | 3 | `components/dashboard/almanac/almanacResolve.js · resolveAlmanac`:148 |
| SOLAR_TERM | 12 | `engine/almanac/solarTerms.js · TERM_NAMES`:5 |
| STAR | 19 | `engine/depth/stars.js · STARS`:27 |
| STAR_FAMILY | 8 | `components/journey/inkArt.jsx · STAR_FAMILY`:74 |
| STAR_KIND | 2 | `engine/depth/stars.js · STARS`:27 |
| STRUCTURE | 11 | `engine/depth/chartDepth.js · STRUCTURE_NAME`:35 |
| STRUCTURE_STATUS | 3 | `engine/depth/chartDepth.js · structureOf`:54 |
| STEM_MONTH | 120 | `engine/depth/seasonTable.js · SEASON_TABLE`:3 |
| BOND | 6 | `components/reading/depthResolve.js · resolveBlueprint`:225 |
| YEAR_REACTION | 14 | `engine/almanac/yearReactions.js · REACTION_ID`:37 |
| HEXAGRAM | 64 | `engine/almanac/heluo.js · GRID`:40 |
| TRIGRAM | 8 | `engine/almanac/heluo.js · TRI`:30 |
| WORLD_YEAR | 9 | `engine/almanac/yearReactions.js · WORLD`:94 |
| LIFE_STAGE | 12 | `engine/dayMetrics.js · STAGES`:55 |
| FUNCTION_MEASURE | 15 | `content/metrics.js · FUNCTION_METRICS`:53 |
| DAY_MEASURE | 5 | `engine/dayMetrics.js · dayMetrics`:95 |
| PAIR_MEASURE | 7 | `engine/compatMetrics.js · compatMetrics`:97 |
| DOMAIN_MEASURE | 3 | `components/journey/JourneyStage.jsx · domMeasure`:605 |
| THREAD_STAND | 5 | `components/dashboard/tabs/CompatB1.jsx · WHERE`:71 |
| DRAW_DECK | 5 | `content/elementalDraw.js · DRAW_DECKS`:4 |
| SELF_REPORT_CHAPTER | 5 | `content/selfReportContent.js · CHAPTER_ELEMENT`:24 |
| SELF_REPORT_DOMAIN | 5 | `content/selfReportContent.js · DOMAIN_ELEMENT`:63 |
| SCHEMA_LIFE_DOMAIN | 4 | `contract/archetypeSchema.js · VARY_DIMENSIONS`:76 |

Station folders. POSITION's 70 files are GOD × POSITION: 10 gods by 7 seats (year, month and hour stem and branch, and the day branch. The day stem is the Day Master and holds no god). TG_PATTERN's 9 are the nine named classical pairings of gods (食神制杀, 伤官见官, 财官相生 and six more), each with its trigger gods and target parts of life. It is not the contract's tgPattern ×5.

| Folder | JSON files | Made of |
|---|---|---|
| CONDITION | 5 | CONDITION 3 + REMEDY 2 |
| ELEMENT | 5 | ELEMENT |
| ELEMENT_GOD | 50 | ELEMENT × GOD |
| ELEMENT_PAIR | 25 | ELEMENT (core) × ELEMENT (energy), ordered |
| FAMILY | 5 | FAMILY |
| FUNCTION_METRICS | 5 | FAMILY (the five functions) |
| GOD | 10 | GOD |
| POSITION | 70 | GOD × POSITION (10 gods × 7 seats) |
| STEM | 10 | STEM |
| STEM_BAND | 30 | STEM × CONDITION |
| STEM_BAND_PATTERN | 0 | STEM × CONDITION × PATTERN, held |
| TEMPLATED | 34 | no axis: one file a template |
| TG_PATTERN | 9 | nine named classical pairings of gods |

## 4. What the new design does not read

- Registry, written and not drawn (22): CONDITION.defline, CONDITION.fold_verdict, ELEMENT.energy_tile_hook, ELEMENT.energy_tile_tag, ELEMENT_GOD.structural_interaction, ELEMENT_GOD.k2_overview, FAMILY.family_line, FUNCTION_METRICS.element_note, GOD.pole_friction, GOD.adj_catalyst, GOD.adj_friction, GOD.face_kw, GOD.face_teaser, GOD.family_brief, GOD.family_clause, GOD.family_element, GOD.decade_lines, POSITION.defline, POSITION.teaser, STEM.pinyin_display, STEM.dm_mechanism, TG_PATTERN.line.
- Registry, drawn only with the switch off (12): ELEMENT_GOD.k2_functional, ELEMENT_GOD.k2_domain_readings, GOD.definition_line, GOD.pole_catalyst, POSITION.reading, POSITION.domain_readings, POSITION.relations, POSITION.turn_catalyst, POSITION.turn_friction, POSITION.shadow_line, POSITION.health_line, TG_PATTERN.reading. The seats list of an energy has no door in the new energy page (two tiles, EP1), so the seat readings are off the new design.
- Registry, empty today: ELEMENT_GOD.k2_card, POSITION.life_chapter, STEM.who, STEM.energy_faces.
- Templated files with nothing drawn: tpl_carry_row, tpl_cast_line, tpl_core_energy_line, tpl_core_own_element, tpl_core_seal_explainer, tpl_dm_prescription, tpl_dx_line, tpl_element_verdict, tpl_elemental_draw, tpl_hour_chip, tpl_pattern_conclusion, tpl_pill_title, tpl_pool_bridge, tpl_pool_note, tpl_presence_frames, tpl_relation_row, tpl_section_teasers, tpl_self_report, tpl_verdict_line.
- Unit families not drawn: tpl_almanac ENERGY · year (19, Life Chapters' lines took their place) and PUSH (15, read by the push worker). tpl_depth season_job (18, no resolver builds the key).
- Icons not in use (30): 10 Day Master line marks, 5 older section marks, 2 remedies, 2 yin and yang marks, dom-rel, 4 interface icons, 6 inline drawings. Pictures with no reader: pair painting 3:2 (5 files), fan painting (5), function painting (5), persona painting (0 of 10 painted).

## 5. Disagreements, step 1: station, registry, contract, REA_03

1. **station and _ORDER.json.** TEMPLATED holds 34 files and _ORDER.json lists 29. Missing from the order: tpl_chapters, tpl_depth, tpl_domains, tpl_stars, tpl_year. The transcription checker also maps 29 of the 34 (those five go through their own build tools).
2. **station and by_variable.** 98 registry fields sit under 91 key names, so the pivot has 91 files. Six names are shared across axes: term (CONDITION + POSITION), defline (CONDITION + POSITION), reading (CONDITION + POSITION + TG_PATTERN), function (ELEMENT_PAIR + FUNCTION_METRICS), domains (GOD + POSITION), yourNature_desc (STEM + STEM_BAND). A variable id must carry its axis.
3. **REA_03 §3 to §5 and the station.** 12 variables REA_03 names have no station key: k2_R, k2_X, k2_chips, k2_face, k2_gate_teaser, k2_persona_punchline, k2_ruling_domain, mean_line, palace_frames, self_card, stem_painting, stem_seal. self_card is LIVE LOCKED ×30 in REA_03 and sits in the station only as the retired set STEM_BAND · retired_2026-10-17_band_card.
4. **the station and REA_03 §3 to §5.** 61 of the 91 registry key names are not named in REA_03 §3 to §5 (among them fn_reading, edge, adj_chips, domain_climb, decade_lines, ladder, head, story, bars, run_line, turn_catalyst). 14 of the 34 templated files are not named there: tpl_almanac, tpl_chapters, tpl_codex_tests, tpl_compat, tpl_depth, tpl_domains, tpl_elemental_draw, tpl_ladder, tpl_now_line, tpl_section_teasers, tpl_self_report, tpl_stars, tpl_type, tpl_year.
5. **REA_03 status and the station.** tpl_carry_row and tpl_pool_bridge are LIVE in REA_03 and their station files hold retired content only. tpl_presence_frames and tpl_pattern_conclusion are PLANNED and hold empty patterns. dm_claims is PLANNED in REA_03, written 10 of 10 in the station and drawn by the new design. stem_keywords is RETIRED in REA_03 and the new Day Master page draws the keywords (28 of 30 seen). inscription is UNSURFACED in REA_03 and the new design draws it (8 of 10 seen).
6. **REA_03 §1 and the station folders.** §1 has no row for ELEMENT_PAIR ×25, TG_PATTERN ×9 or FUNCTION_METRICS ×5, and gives POSITION ×7 where the folder holds 70 (god by seat). §2.3 counts about 41 templated globals, the folder holds 34. §1 marks STEM·BAND and ELEMENT·GOD Planned, both are written and live (30 of 30, 50 of 50).
7. **the code registry (archetypeSource.js) and the station.** STEM_CARD_DATA still exports subtitle, chips, yourNature.phrase, elementIntro, blocks and manual, and TG_CARD_DATA exports every legacy ten-god field. The station holds all of that only as __ore (306 and 237 units). The walk saw none of it drawn with the switch on. EnergyManualScreen.jsx and readingResolve.js still import the two tables.
8. **the contract (archetypeSchema.js) and the code registry.** ARCHETYPE_SCHEMA has groups gifts and shadows on the stem record. STEM_CARD_DATA has neither (they moved to dmPools.js, built from the station). The record has identity.inscription, keywords and overview, which the contract does not list. archetypeCoverage.js walks the contract and counts the two groups as optional and missing (15 fields present, 0 required missing for 庚).
9. **the contract and everything else.** VARY_DIMENSIONS has 13 dimensions. It has no dimension for the seat (7), the family (5), the element pair (25), the 8 parts of life, the star (19) or the period. tgPattern is 5 there and the station's TG_PATTERN is 9, a different class. lifeDomain is 4 there and the engine has 8. TIERS is free, pro, internal, mixed and pricing.js has free, seeker, advisor. The compound tg·lifeDomain×40 in code reads stem·lifeDomain×40 in REA_03 §1.
10. **the dev bar mirror (devVariables.js) and the station.** the Schema tab lists 35 variables on 5 surfaces of the older screens. 10 of its names are not station keys (stem_literacy, condition, lead_god_per_element, function_noun, roles, adj, glossary_body, self_card, position, k2_energy_card). It lists no variable of Domains, Life Chapters, Stars, the Blueprint, the Almanac, the year or compatibility.
11. **station text and code text.** 11 tables in src/content hold text with no live station key: dailyGuidance RELATIONS (35 units), PERSONA_READING (50), ENERGY_CONTENT (30), PERSONA_DOMAINS (13), FACE_CARD ruleT and ruleB (10), RIBBON_INTRO (5), ENERGY_TILE pol and art (5), DM_READING_FALLBACK (4), and the two legacy card tables. The Codex (8 entries, CodexScreen.jsx) has no station file either.
12. **FUNCTION_METRICS and the checker.** the measure scale sits beside candidates in FUNCTION_METRICS/*.json (key scale) and the retired lines sit under retired_gloss, outside __ore. The checker compares candidates only, so neither is under the transcription check (audit defect D5, still true).
13. **the station folder STEM_BAND_PATTERN and the code.** the README says 15 hand-authored 庚 variants live in stemVariants.js. STEM_VARIANTS holds 30 keys, all stem by band, and no pattern grain.
14. **CONDITION files and their fields.** the folder holds 5 files. 3 are conditions with 10 fields each. 2 are remedy terms (channel, refill) with 5 fields (term, zh, defline, appr_tail, kind). remedy is written for 2 of the 3 conditions (Balanced has none by design).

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

## 7. Counts I could not prove

- A no rests on the walk: 17 runs of every page, 104 Almanac readings, and one static check (the seats list). It is proof that those charts did not draw the text, not that no chart can. GOD.decade_lines (120 units) is the weakest: `domainsResolve.js` reads it and no walked page showed it, switch on or off.
- Short labels (one to three words) are matched as whole words. 29 registry answers rest on labels or shared text alone and are marked weak.
- JIAZI 60 has no list in code. ENERGY_STATE 7, GROUND 5, BOND 6, STRUCTURE_STATUS 3 and DOMAIN_MEASURE 3 are read from function bodies, not constants.
- The sentence frames behind the day and pair measure facts (142 and 53 distinct sentences) are the audit's numbers, not recounted.
- A picture set by a CSS class is not caught by the walk. The icon census is that of 2026-12-03: today's walk saw again 44 of its 59 sprite ids and no new id (the other 15 are drawn inline).
- One render error came up during the walk: `LadderReading` threw "Cannot read properties of undefined (reading 'el')" twice and the error boundary recovered (`tmp/vite.log`). Not traced.

## 8. Open questions for the director

1. The seat class: is the true axis GOD × POSITION (70), and do the seat fields off the new design (reading, relations, turns, shadow, health) go to the obsolete section or wait for a page.
2. CONDITION holds two classes in one folder: 3 conditions and 2 remedies. One axis of 5 or two axes.
3. FAMILY has five key sets (core, root, voice, drive, duty. self, resource or seal. Body to Order. own, feeds, tames) and two folders (FAMILY, FUNCTION_METRICS). Which names are the members.
4. The yin lines: is ELEMENT_PAIR 25 with sparse yin twins (16 to 25 written), or ELEMENT_PAIR × POLARITY 50, or STEM × ELEMENT 50 as the scroll strips already are.
5. Tense (lived, now, coming, ahead) and the a and b variants in Life Chapters, Stars, Domains and the year: an axis that multiplies the count, or lines inside a variant.
6. ENERGY_STATE 7 in the Almanac and the year (grow, need, heavy, even and three for the core): one axis, or POLE and VOLUME and CONDITION under one key.
7. The year: JIAZI 60 with 3 signs written and one more needed a year. Is the count 60 or one a year. The hexagram class is 64 with 6 lines each (449 units).
8. The pair class for compatibility: text by 15 unordered element pairs, teaser by 5 relations, pictures by 11, measures by the two whole charts.
9. The grain of a measure line: LEVEL 5 or the 3 bands, and for trait measures by POLE as the retired drafts were (75 lines).
10. Blueprint classes: STEM × month BRANCH 120 for the season, STRUCTURE 11 with status 3 and a breaker (116 written, sparse). What is the full count.
11. Written and unread: k2_overview, structural_interaction, decade_lines, face_teaser, the Self-Report (55), the Elemental Draw (20), the legacy card tables. Obsolete, or planned for a page.
12. Text with no station file: the Codex (8 entries), dailyGuidance (35), PERSONA_READING (50), the measure fact sentences. Into the station, or left in code as interface text.
13. STEM_BAND_PATTERN ×150: obsolete or planned. And the contract file archetypeSchema.js: rewrite to the new axes or retire.
