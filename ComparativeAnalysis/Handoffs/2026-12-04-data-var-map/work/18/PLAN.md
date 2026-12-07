# B26 plan: every reading variable read from its station JSON

From the B25 audit (`AUDIT.md`, `audit.json`). Every (B) and (C) variable, 163 in all, ends with its words in a station JSON (with its md mirror) and the app reading that JSON through a generated module. Live words stay byte for byte the same.

## How the work is cut

- **S batches** touch the station and the tools only. Each writes the missing station keys or files from today's code words, and a generator that writes either a new module under `src/content/gen/` that nothing imports yet, or keys that no code reads yet into an existing generated module. The live words cannot change.
- **R, E and J batches** touch app files only. Each switches its files from the hand copy to the generated words. R: content modules and resolvers. E: engine tables. J: inline screen labels.
- **M** applies the map changes last: one file, `variables.json`, is shared by every variable, so no other batch edits it. Each batch leaves its map change as a patch in its notes.
- No two batches edit the same app file, station file or tool (checked by `work/18/scripts/build.py`: 0 clashes). A variable whose words are copied in several app files is switched by each batch that owns one of those files. That is why a few variables appear in more than one R, E or J batch.
- Order, by risk: S0, then S1 to S8 (any order, in parallel), then R1 to R9 (content tables first), then E1 and E2 (engine), then J1 to J4 (inline screen labels), then M. An R, E or J batch starts only when the S batches it names are merged.
- Size: every batch is 14 variables or fewer but three single-file batches: R2 `mergedReading.js` (23), R3 `ladder.js` (18), R8 `depthResolve.js` (19). One file cannot be split between batches. R2 and R3 are plain transcriptions the export check already maps field by field. R8 is the riskiest batch of the plan: it gets the most careful checker.
- Package.json and the check line are touched once, by S0, through a runner that loads one file per generator from `tools/station-modules/`.

## The proof kit (every batch)

1. Values: a script in the batch's notes imports the old table (from a main worktree) and the new generated value, and compares each with `JSON.stringify`: 0 differences. For a template, it fills the station template with the slots of 22 invented charts and compares with the string the old code builds. Invented charts only: never the real birth in the rules.
2. Live build: `npm run build` without VITE_DEVTOOLS on main and on the batch. S batches that add only new modules: `diff -r dist` empty. Batches that extend an imported generated module: the dist differs only by the added keys, listed. R, E, J batches: the rendered text of every live screen identical to main (the capture of `work/16/live` or `tools/qa-route-sweep.mjs` and `tools/qa-journey-sweep.mjs` over the same invented charts), and the string literals of the bundle a superset of main's at most by key names.
3. Engine and Mentor: `qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo` unchanged. For the Mentor content, the payload of `consultantPayload.js` for 22 invented charts identical to main.
4. Gates of the rules: eslint 0 errors, `npm run check` exit 0, the four map steps (the third writes 0), the generator's own `--check`, no DevBar, data-devbar or dataVarMap in the live build.

## The batches

| Batch | What | Variables | Station files | App files and tools | Needs |
|---|---|---|---|---|---|
| S0 | Rails for every later batch (tools only, no words) | 0 | 0 | 4 | - |
| S1 | Member axis keys: FAMILY, ELEMENT, GOD, STEM | 12 | 4 | 2 | S0 |
| S2 | TEMPLATED keys: tpl_depth, tpl_chapters | 10 | 2 | 4 | S0 |
| S3 | TEMPLATED keys: tpl_domains, tpl_stars, tpl_year | 11 | 3 | 6 | S0 |
| S4 | TEMPLATED keys: tpl_almanac, tpl_compat, and the two twins | 10 | 4 | 4 | S0 |
| S5 | New TEMPLATED files: tpl_journey, tpl_hour_finder | 8 | 2 | 4 | S0 |
| S6 | 00_ station files, part 1 | 14 | 9 | 2 | S0 |
| S7 | 00_ station files, part 2 | 10 | 7 | 2 | S0 |
| S8 | 00_ station files, part 3 | 10 | 9 | 2 | S0 |
| R1 | Content modules that are whole station copies | 14 | 0 | 6 | S0, S4 |
| R2 | mergedReading.js | 23 | 0 | 1 | S0 |
| R3 | ladder.js | 18 | 0 | 1 | S0 |
| R4 | k2, Day Master reading, faces, daily guidance | 9 | 0 | 4 | S0, S1 |
| R5 | archetypeSource and the two name copies | 7 | 0 | 3 | S0, S1 |
| R6 | positions and the element contract | 7 | 0 | 2 | S0, S1, S7 |
| R7 | journeyData.js | 14 | 0 | 1 | S0, S1, S5 |
| R8 | depthResolve.js | 19 | 0 | 1 | S1, S2, S3, S6, S7 |
| R9 | chaptersResolve, domainsResolve, almanacResolve | 11 | 0 | 3 | S1, S2, S3, S4, S6, S7, S8 |
| E1 | Engine tables, Almanac side | 9 | 0 | 5 | S1, S7, S8 |
| E2 | Engine tables, metrics and depth | 8 | 0 | 4 | S6, S7 |
| J1 | Reading screens (JSX) | 9 | 0 | 8 | S1, S3, S4, S5, S7 |
| J2 | Guidance screens (JSX) | 10 | 0 | 5 | S1, S2, S3, S7, S8 |
| J3 | Almanac screens (JSX) | 12 | 0 | 4 | S3, S4, S6, S7, S8 |
| J4 | Compatibility, Codex, profile, hour finder, chart card (JSX) | 13 | 0 | 6 | S4, S5, S6, S8 |
| M | The map source, last | 0 | 2 | 0 | all |

### S0 · Rails for every later batch (tools only, no words)



Edits: `Elementum_App/tools/build-station-modules.mjs (new runner)`, `Elementum_App/tools/station-modules/ (new registry folder, one file per later generator)`, `Elementum_App/package.json (one call in "check")`, `Elementum_App/tools/build-template-twins.mjs (mirror station files one level down in 00_NAMED/<AXIS>/ and 00_NEW_AXES/1_TO_WRITE/<AXIS>/)`.

Generator: A runner `node tools/build-station-modules.mjs [--check]` that loads every file of tools/station-modules/ (each exports {station files, out module, build()}), so later batches add a file and never touch package.json. The twin tool learns the 00_ folders.

Proof: Nothing in src/ changes: `npm run build` on main and on the batch give the same dist, byte for byte (`diff -r dist`). Twin tool run twice writes 0 the second time.

### S1 · Member axis keys: FAMILY, ELEMENT, GOD, STEM

Variables: `code.journeyData.REL_HEAD_FALLBACK`, `code.dailyGuidance.RELATIONS`, `code.k2.K2_FUNCTIONS`, `code.EnergyJourney.RelationMark`, `code.chaptersResolve.FN_WORD`, `code.depthResolve.FAMILY_NOUN`, `code.journeyData.EL_HZ`, `code.archetypeSchema.ELEMENTS`, `code.dailyGuidance.ELEMENT_HOURS`, `code.depthResolve.GLOSS`, `code.facesContent.PERSONA_READING`, `code.archetypeSource.STEM_CARD_DATA.elementIntro`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `Reading/Database/templates/by_axis/json/FAMILY/{core,drive,duty,root,voice}.json`, `Reading/Database/templates/by_axis/json/ELEMENT/{wood,fire,earth,metal,water}.json`, `Reading/Database/templates/by_axis/json/GOD/*.json (10)`, `Reading/Database/templates/by_axis/json/STEM/*.json (10)`.

Edits: `Elementum_App/tools/station-modules/member-vocab.mjs (new)`, `Elementum_App/src/content/gen/memberVocab.js (new, generated)`.

Generator: New generator tools/station-modules/member-vocab.mjs: reads the new keys of the four folders, writes src/content/gen/memberVocab.js. STEM element_intro is the live copy of __ore.elementIntro (the ore stays).

Proof: A proof script imports today's tables (journeyData REL_HEAD_FALLBACK, dailyGuidance RELATIONS and ELEMENT_HOURS, k2 K2_FUNCTIONS, EnergyJourney RelationMark words, chaptersResolve FN_WORD, depthResolve FAMILY_NOUN and GLOSS, journeyData EL_HZ, archetypeSchema ELEMENTS, facesContent PERSONA_READING, STEM_CARD_DATA elementIntro) and the generated module, and compares every value with JSON.stringify: 0 differences. For a table not exported today, the script reads it from the source text. Nothing imports the new module, so dist is byte for byte the same as main. build-domains-content and build-dm-pools --check still pass (they read GOD and STEM).

### S2 · TEMPLATED keys: tpl_depth, tpl_chapters

Variables: `code.depthResolve.stars_claim`, `code.depthResolve.rescue_label`, `code.depthResolve.missing_label`, `code.depthResolve.shareWords`, `code.depthResolve.WHEN`, `code.chaptersResolve.claim`, `code.chaptersResolve.decade_label`, `code.ChaptersViews.year_head`, `code.ChaptersViews.years_lock`, `code.chaptersResolve.brings`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_depth.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json`.

Edits: `Elementum_App/tools/build-depth-content.mjs`, `Elementum_App/tools/build-chapters-content.mjs`, `Elementum_App/src/content/depth.js (generated)`, `Elementum_App/src/content/depthChaptersEnergy.js (generated)`.

Generator: Extend build-depth-content and build-chapters-content only if a new key needs it (they transcribe candidates.units whole). Slot words are written as {slot} templates, the form the resolvers already fill.

Proof: Each new unit key is one no code looks up yet (grep the key in src: only the generated module). Filling each new template with the slots of 22 invented charts gives the string the code builds today, 0 differences. depth.js and depthChaptersEnergy.js differ from main only by the added keys (diff the exports). qa-depth-golden and the journey sweep give the same text on the live build.

### S3 · TEMPLATED keys: tpl_domains, tpl_stars, tpl_year

Variables: `code.DomainsViews.claim`, `code.depthResolve.domain_intro`, `code.DepthViews.seatHead`, `code.depthResolve.seat_meta`, `code.depthResolve.gap_label`, `code.depthResolve.period_label`, `code.domainsResolve.notes`, `code.DepthViews.domain_frames`, `code.depthResolve.star_where`, `code.DepthViews.stars_years_lock`, `code.AlmanacYearB2.lock_whole_year`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_domains.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json`.

Edits: `Elementum_App/tools/build-domains-content.mjs`, `Elementum_App/tools/build-stars-content.mjs`, `Elementum_App/tools/build-year-content.mjs`, `Elementum_App/src/content/domains.js (generated)`, `Elementum_App/src/content/depthStars.js (generated)`, `Elementum_App/src/content/year.js (generated)`.

Generator: Extend build-domains-content: it picks named keys of tpl_domains, so the eight new keys need a line each in DOMAINS_CONTENT. build-stars-content and build-year-content transcribe units whole. The year tool gates every unit by voice (REA_20 section 6): run --gate on the lock line first. If it fails, the line goes to a key the gate skips, by a one-line rule in the tool.

Proof: As S2: new keys unread by code, templates filled with 22 invented charts equal today's strings, the three modules differ from main only by the added keys, qa-domains-gate --au, qa-year-coverage and the sweeps unchanged.

### S4 · TEMPLATED keys: tpl_almanac, tpl_compat, and the two twins

Variables: `code.AlmanacDayB1.condition_head`, `code.almanacResolve.landing_clause`, `code.AlmanacViews.also_touched`, `code.AlmanacMonthB1.landHead`, `code.AlmanacViews.season_month_line`, `code.AlmanacDayB1.void_line`, `code.almanacResolve.ahead`, `code.CompatB1.measuresHead`, `tpl_hour_chip · pattern`, `tpl_relation_row · pattern`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_compat.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_hour_chip.json`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_relation_row.json`.

Edits: `Elementum_App/tools/build-almanac-content.mjs`, `Elementum_App/src/content/almanac.js (generated)`, `Elementum_App/workers/push/almanacCopy.js (must stay byte for byte the same)`, `Elementum_App/tools/export-reading-templates.mjs (its two literals for tpl_hour_chip and tpl_relation_row)`.

Generator: Extend nothing in build-almanac-content. New keys must not start with "TEMPLATED tpl_almanac · head." or "PUSH · ", or build-push-copy puts them in the push worker. The two twins: the live words become candidates.pattern (the full-stop form and the plain form of the relation row as two keys), the older words go to candidates.__ore. export-reading-templates.mjs then compares the twins with the JSX words, not its own literals.

Proof: As S2, plus `git diff --exit-code workers/push/almanacCopy.js` after build-push-copy, and export-reading-templates exit 0.

### S5 · New TEMPLATED files: tpl_journey, tpl_hour_finder

Variables: `code.journeyData.words_sheet`, `code.RunSequence.body_mind_line`, `code.journeyData.mechTitle`, `code.V5Views.AcrossChart`, `code.JourneyStage.v5Next`, `code.ChartResonanceScreen.ROUNDS`, `code.ChartResonanceScreen.confNote`, `code.ChartResonanceScreen.result_templates`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_journey.json (new)`, `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_hour_finder.json (new)`.

Edits: `Elementum_App/tools/station-modules/journey-words.mjs (new)`, `Elementum_App/tools/station-modules/hour-finder.mjs (new)`, `Elementum_App/src/content/gen/journeyWords.js (new)`, `Elementum_App/src/content/gen/hourFinder.js (new)`.

Generator: Two new generators in the S0 registry. ROUNDS keeps its scoring tags next to the words (tags are data the app needs, the station holds them under the same entry).

Proof: Values equal today's tables and frames (templates filled with 22 invented charts and the 12 hour answers). Nothing imports the new modules: dist byte for byte the same as main.

### S6 · 00_ station files, part 1

Variables: `code.CodexScreen.ENTRIES`, `code.CodexScreen.ref`, `code.AlmanacViews.CODEX_NOTE`, `code.depthResolve.STAR_GLOSS`, `code.stars.STARS`, `code.dayMetrics.STAGE_EN`, `code.dayMetrics.facts`, `code.dayMetrics.labels`, `code.compatMetrics.facts`, `code.compatMetrics.labels`, `code.CompatB1.WHERE`, `code.almanacResolve.LIFT_WORD`, `code.compatMetrics.TIE_WORD`, `code.MetricBars.stand_words`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `00_NAMED/CODEX_ENTRY/codex.json`, `00_NAMED/STAR/stars.json`, `00_NAMED/LIFE_STAGE/life_stages.json`, `00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, `00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, `00_NAMED/THREAD_STAND/thread_stands.json`, `00_NAMED/LIFT/lifts.json`, `00_NAMED/TIE/ties.json`, `00_NAMED/LEVEL/levels.json`.

Edits: `Elementum_App/tools/station-modules/named-1.mjs (new)`, `Elementum_App/src/content/gen/named1.js (new)`.

Generator: One generator for the nine files. The metric facts are frames, not the 142 and 53 sentences: the station holds the frames with their {slots}.

Proof: Values equal today's tables and frames. For the facts: run dayMetrics over the same 2,000 days and compatMetrics over the same 1,797 pairs with the frames filled from the generated module in a test harness: the same 142 and 53 sentences. Nothing imports the module: dist the same.

### S7 · 00_ station files, part 2

Variables: `code.chartDepth.STRUCTURE_NAME`, `code.positions.GATES`, `code.MergedViews.pillOf`, `code.AlmanacViews.energy_row`, `code.positions.DOMAIN_TAXONOMY`, `code.domainsResolve.OWN`, `code.depthResolve.statusLabel`, `code.depthResolve.need_label`, `code.depthResolve.bond_label`, `code.BlueprintFigures.TIE_ZH`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `00_NAMED/STRUCTURE/structures.json`, `00_NAMED/GATE/gates.json`, `00_NAMED/POLE/poles.json`, `00_NAMED/DOMAIN/domains.json`, `00_NAMED/STRUCTURE_STATUS/structure_status.json`, `00_NAMED/SHOWN/shown.json`, `00_NAMED/BOND/bonds.json`.

Edits: `Elementum_App/tools/station-modules/named-2.mjs (new)`, `Elementum_App/src/content/gen/named2.js (new)`.

Generator: One generator. GATES holds all the spellings found today (gate name, chapter, short chapter word, life, the age span in its four spellings) so every copy can read one place.

Proof: As S6.

### S8 · 00_ station files, part 3

Variables: `code.chaptersResolve.LAND_VERB`, `code.almanac.BOND_KIND`, `code.almanac.RARITY`, `code.CompatB1.TIE`, `code.yearSign.YEAR_ANIMAL`, `code.AlmanacViews.CUE`, `code.yearReactions.REACTION_ID`, `code.heluo.GRID`, `code.ProfileScreen.energy_current`, `code.ChartResonanceScreen.HOURS`.

Station files (under `Reading/Database/templates/by_axis/json/` where not written out): `00_NAMED/EVENT_KIND/event_kinds.json`, `00_NAMED/LEAD_KIND/lead_kinds.json`, `00_NAMED/PAIR_RELATION/pair_relations.json`, `00_NAMED/ANIMAL/animals.json`, `00_NAMED/DOMAIN_STATE/domain_states.json`, `00_NAMED/YEAR_REACTION/year_reactions.json`, `00_NAMED/HEXAGRAM/hexagrams.json`, `00_NAMED/POLARITY/polarities.json`, `00_NAMED/BRANCH/branches.json`.

Edits: `Elementum_App/tools/station-modules/named-3.mjs (new)`, `Elementum_App/src/content/gen/named3.js (new)`.

Generator: One generator.

Proof: As S6.

### R1 · Content modules that are whole station copies

Variables: `ELEMENT_PAIR.mechanism`, `ELEMENT_PAIR.function`, `ELEMENT_PAIR.cta_verdict`, `ELEMENT_PAIR.carry`, `ELEMENT_PAIR.carry_yin`, `ELEMENT_PAIR.mechanism_yin`, `FUNCTION_METRICS.bars`, `GOD.persona_name`, `TG_PATTERN.name_zh`, `TG_PATTERN.name_en`, `TG_PATTERN.fused_line`, `STEM_BAND.yourNature_desc`, `tpl_compat · pairs`, `tpl_compat · teaser`.

Files: `Elementum_App/src/content/pairs.js`, `Elementum_App/src/content/metrics.js`, `Elementum_App/src/content/tgNames.js`, `Elementum_App/src/content/tgPatterns.js`, `Elementum_App/src/content/stemVariants.js`, `Elementum_App/src/content/compatContent.js`.

Needs: S0, S4 merged.

Generator: Six generators in the registry, each writing its module whole from the station (pairs.js says it is "regenerated wholesale" but no tool does it today). Logic in a module (tgPatterns gods and targets, metrics scale, tgNames other tables) is carried by the generator from a fixed head kept in the tool, or the words move to src/content/gen/ and the module imports them.

Proof: the proof kit, items 1, 2 and 4. 

### R2 · mergedReading.js

Variables: `CONDITION.run_line`, `CONDITION.run_short`, `CONDITION.run_headline`, `ELEMENT_PAIR.head`, `ELEMENT_PAIR.head_yin`, `ELEMENT_PAIR.story`, `ELEMENT_PAIR.story_yin`, `tpl_codex_tests · score`, `tpl_codex_tests · reason`, `tpl_codex_tests · season`, `tpl_codex_tests · root`, `tpl_codex_tests · allies`, `tpl_cycle_line · relation_labels`, `tpl_now_line · fn_clause`, `tpl_now_line · core`, `tpl_now_line · volume_clause`, `tpl_rx_ribbon · pattern`, `tpl_rx_ribbon · clauses`, `tpl_type · name`, `tpl_type · pattern`, `tpl_type · mode`, `tpl_type · needs`, `tpl_type · circle`.

Files: `Elementum_App/src/content/mergedReading.js`.

Needs: S0 merged.

Generator: One generator writes mergedReading.js whole from CONDITION, ELEMENT_PAIR and five TEMPLATED files. 23 variables, over the size, because they are one file and the work is a transcription the export check already maps field by field.

Proof: the proof kit, items 1, 2 and 4. 

### R3 · ladder.js

Variables: `STEM.ladder`, `tpl_ladder · naming_footnote`, `tpl_ladder · model_heading`, `tpl_ladder · model_close`, `tpl_ladder · element_heading`, `tpl_ladder · function_plain`, `tpl_ladder · function_short`, `tpl_ladder · nature_pair`, `tpl_ladder · in_you`, `tpl_ladder · notice`, `tpl_ladder · try`, `tpl_ladder · condition`, `tpl_ladder · mode_plain`, `tpl_ladder · need_phrase`, `tpl_ladder · circle_close`, `tpl_ladder · need_pattern`, `tpl_ladder · bridge`, `tpl_ladder · try_bridged`.

Files: `Elementum_App/src/content/ladder.js`.

Needs: S0 merged.

Generator: One generator writes LADDER and STEM_LADDER from tpl_ladder and STEM ladder. LADDER_NOTICE_BAND and LADDER_TRY_POLE are logic and stay in a fixed head. 18 variables, over the size, one file, a transcription.

Proof: the proof kit, items 1, 2 and 4. 

### R4 · k2, Day Master reading, faces, daily guidance

Variables: `ELEMENT_GOD.adj_chips`, `ELEMENT_GOD.fn_reading`, `ELEMENT_GOD.edge`, `code.k2.K2_FUNCTIONS`, `STEM.dm_claims`, `STEM.dm_mechanism`, `code.facesContent.PERSONA_READING`, `code.dailyGuidance.RELATIONS`, `code.dailyGuidance.ELEMENT_HOURS`.

Files: `Elementum_App/src/content/k2.js`, `Elementum_App/src/content/reading/readingContent.js`, `Elementum_App/src/content/reading/facesContent.js`, `Elementum_App/src/content/dailyGuidance.js`.

Needs: S0, S1 merged.

Generator: A generator for K2_CELLS (new, in the registry) and DM_READING. The other tables of these modules that the map retired stay as they are. PERSONA_READING, RELATIONS and ELEMENT_HOURS import from gen/memberVocab.js.

Proof: the proof kit, items 1, 2 and 4, and 3. 

### R5 · archetypeSource and the two name copies

Variables: `STEM.archetype_name`, `STEM.manifesto`, `STEM.inscription`, `STEM.stem_keywords`, `STEM.yourNature_desc`, `STEM.dm_overview`, `code.archetypeSource.STEM_CARD_DATA.elementIntro`.

Files: `Elementum_App/src/content/archetypeSource.js`, `Elementum_App/src/components/onboarding/WelcomeScreen.jsx`, `Elementum_App/src/components/dashboard/UpgradeModal.jsx`.

Needs: S0, S1 merged.

Generator: A generator for a small module src/content/gen/stemIdentity.js (names, manifesto, inscription, keywords, nature, overview, element intro). archetypeSource.js takes them from it. WelcomeScreen and UpgradeModal import only the names (UpgradeModal must stay off the 276 KB archetypeSource on purpose).

Proof: the proof kit, items 1, 2 and 4, and 3. 

### R6 · positions and the element contract

Variables: `POSITION.domains`, `POSITION.term`, `POSITION.term_zh`, `POSITION.slot_zh`, `code.positions.GATES`, `code.positions.DOMAIN_TAXONOMY`, `code.archetypeSchema.ELEMENTS`.

Files: `Elementum_App/src/content/positions.js`, `Elementum_App/src/contract/archetypeSchema.js`.

Needs: S0, S1, S7 merged.

Generator: POSITION_READINGS domains, term, term_zh, slot_zh come from POSITION/*.json through a generator. GATES, CHAPTERS, DOMAIN_TAXONOMY from gen/named2.js, ELEMENTS from gen/memberVocab.js. The keys stay.

Proof: the proof kit, items 1, 2 and 4. 

### R7 · journeyData.js

Variables: `CONDITION.term`, `CONDITION.defline`, `CONDITION.fold_verdict`, `CONDITION.reading`, `CONDITION.appr_tail`, `REMEDY.term`, `GOD.adj_catalyst`, `GOD.adj_friction`, `code.journeyData.REL_HEAD_FALLBACK`, `code.journeyData.words_sheet`, `code.journeyData.EL_HZ`, `code.journeyData.mechTitle`, `code.archetypeSchema.ELEMENTS`, `code.k2.K2_FUNCTIONS`.

Files: `Elementum_App/src/components/journey/journeyData.js`.

Needs: S0, S1, S5 merged.

Generator: A generator for the CONDITION and GOD tables (src/content/gen/conditionWords.js), the rest from gen/memberVocab.js and gen/journeyWords.js. EL_NAME and FAMILY_FN read the generated names.

Proof: the proof kit, items 1, 2 and 4. 

### R8 · depthResolve.js

Variables: `code.depthResolve.GLOSS`, `code.depthResolve.STAR_GLOSS`, `code.depthResolve.stars_claim`, `code.depthResolve.statusLabel`, `code.depthResolve.rescue_label`, `code.depthResolve.missing_label`, `code.depthResolve.need_label`, `code.depthResolve.bond_label`, `code.depthResolve.domain_intro`, `code.depthResolve.seat_meta`, `code.depthResolve.gap_label`, `code.depthResolve.period_label`, `code.depthResolve.star_where`, `code.depthResolve.FAMILY_NOUN`, `code.depthResolve.shareWords`, `code.depthResolve.WHEN`, `code.positions.GATES`, `code.stars.STARS`, `code.archetypeSchema.ELEMENTS`.

Files: `Elementum_App/src/components/reading/depthResolve.js`.

Needs: S1, S2, S3, S6, S7 merged.

Generator: No new generator: the resolver reads depth.js, domains.js, depthStars.js (extended in S2, S3) and the gen modules, and fills the templates with its existing fill(). 19 variables, over the size, one file.

Proof: the proof kit, items 1, 2 and 4. 

### R9 · chaptersResolve, domainsResolve, almanacResolve

Variables: `code.chaptersResolve.claim`, `code.chaptersResolve.FN_WORD`, `code.chaptersResolve.decade_label`, `code.chaptersResolve.LAND_VERB`, `code.chaptersResolve.brings`, `code.almanacResolve.LIFT_WORD`, `code.positions.GATES`, `code.domainsResolve.notes`, `code.domainsResolve.OWN`, `code.almanacResolve.landing_clause`, `code.almanacResolve.ahead`.

Files: `Elementum_App/src/components/reading/chaptersResolve.js`, `Elementum_App/src/components/reading/domainsResolve.js`, `Elementum_App/src/components/dashboard/almanac/almanacResolve.js`.

Needs: S1, S2, S3, S4, S6, S7, S8 merged.

Generator: No new generator: the three resolvers read the extended generated modules and the gen modules.

Proof: the proof kit, items 1, 2 and 4. 

### E1 · Engine tables, Almanac side

Variables: `code.almanac.BOND_KIND`, `code.almanac.RARITY`, `code.positions.GATES`, `code.k2.K2_FUNCTIONS`, `code.positions.DOMAIN_TAXONOMY`, `code.yearSign.YEAR_ANIMAL`, `code.yearReactions.REACTION_ID`, `code.heluo.GRID`, `code.archetypeSchema.ELEMENTS`.

Files: `Elementum_App/src/engine/almanac/index.js`, `Elementum_App/src/engine/almanac/yearSign.js`, `Elementum_App/src/engine/almanac/yearReactions.js`, `Elementum_App/src/engine/almanac/heluo.js`, `Elementum_App/src/engine/calculator.js`.

Needs: S1, S7, S8 merged.

Generator: No new generator. The engine keeps its keys and ids. Only the printed words come from gen/named2.js, gen/named3.js and gen/memberVocab.js. Engine files trip the engine guard hook: every edit reruns qa-engine-regression.

Proof: the proof kit, items 1, 2 and 4, and 3. 

### E2 · Engine tables, metrics and depth

Variables: `code.dayMetrics.STAGE_EN`, `code.dayMetrics.facts`, `code.dayMetrics.labels`, `code.compatMetrics.facts`, `code.compatMetrics.labels`, `code.compatMetrics.TIE_WORD`, `code.chartDepth.STRUCTURE_NAME`, `code.stars.STARS`.

Files: `Elementum_App/src/engine/dayMetrics.js`, `Elementum_App/src/engine/compatMetrics.js`, `Elementum_App/src/engine/depth/chartDepth.js`, `Elementum_App/src/engine/depth/stars.js`.

Needs: S6, S7 merged.

Generator: No new generator. The frames come from gen/named1.js and are filled where the literals are built today.

Proof: the proof kit, items 1, 2 and 4, and 3. 

### J1 · Reading screens (JSX)

Variables: `code.MergedViews.pillOf`, `tpl_relation_row · pattern`, `code.DomainsViews.claim`, `code.JourneyStage.v5Next`, `code.RunSequence.body_mind_line`, `code.journeyData.EL_HZ`, `code.EnergyJourney.RelationMark`, `code.archetypeSchema.ELEMENTS`, `code.V5Views.AcrossChart`.

Files: `Elementum_App/src/components/journey/MergedViews.jsx`, `Elementum_App/src/components/journey/WheelMotion.jsx`, `Elementum_App/src/components/journey/JourneyStage.jsx`, `Elementum_App/src/components/journey/RunSequence.jsx`, `Elementum_App/src/components/journey/EnergyJourney.jsx`, `Elementum_App/src/components/journey/LadderViews.jsx`, `Elementum_App/src/components/journey/FunctionReading.jsx`, `Elementum_App/src/components/journey/V5Views.jsx`.

Needs: S1, S3, S4, S5, S7 merged.

Generator: No new generator. Each literal becomes a lookup in a generated module and a fill.

Proof: the proof kit, items 1, 2 and 4. Show the dev link too (DP2): the switch must not change it either.

### J2 · Guidance screens (JSX)

Variables: `code.DepthViews.seatHead`, `code.DepthViews.domain_frames`, `code.DepthViews.stars_years_lock`, `code.positions.GATES`, `code.AlmanacViews.CUE`, `code.DomainsViews.claim`, `code.ChaptersViews.year_head`, `code.ChaptersViews.years_lock`, `code.BlueprintFigures.TIE_ZH`, `code.archetypeSchema.ELEMENTS`.

Files: `Elementum_App/src/components/journey/DepthViews.jsx`, `Elementum_App/src/components/journey/DomainsViews.jsx`, `Elementum_App/src/components/journey/ChaptersViews.jsx`, `Elementum_App/src/components/journey/GuidanceHub.jsx`, `Elementum_App/src/components/journey/BlueprintFigures.jsx`.

Needs: S1, S2, S3, S7, S8 merged.

Generator: No new generator.

Proof: the proof kit, items 1, 2 and 4. Show the dev link too (DP2): the switch must not change it either.

### J3 · Almanac screens (JSX)

Variables: `code.AlmanacViews.CODEX_NOTE`, `code.AlmanacViews.energy_row`, `code.AlmanacViews.also_touched`, `code.AlmanacViews.season_month_line`, `code.AlmanacViews.CUE`, `code.yearSign.YEAR_ANIMAL`, `code.AlmanacDayB1.condition_head`, `code.AlmanacDayB1.void_line`, `code.MetricBars.stand_words`, `code.AlmanacMonthB1.landHead`, `code.AlmanacYearB2.lock_whole_year`, `tpl_relation_row · pattern`.

Files: `Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx`, `Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx`, `Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx`, `Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx`.

Needs: S3, S4, S6, S7, S8 merged.

Generator: No new generator. Most of the Almanac pages are dev only today (ALMANAC_LIVE): say which lines reach elementum.life.

Proof: the proof kit, items 1, 2 and 4. Show the dev link too (DP2): the switch must not change it either.

### J4 · Compatibility, Codex, profile, hour finder, chart card (JSX)

Variables: `code.CompatB1.WHERE`, `code.CompatB1.TIE`, `code.CompatB1.measuresHead`, `code.MetricBars.stand_words`, `tpl_type · circle`, `code.CodexScreen.ENTRIES`, `code.CodexScreen.ref`, `code.ProfileScreen.energy_current`, `code.ChartResonanceScreen.HOURS`, `code.ChartResonanceScreen.ROUNDS`, `code.ChartResonanceScreen.confNote`, `code.ChartResonanceScreen.result_templates`, `tpl_hour_chip · pattern`.

Files: `Elementum_App/src/components/dashboard/tabs/CompatB1.jsx`, `Elementum_App/src/components/journey/MetricBars.jsx`, `Elementum_App/src/components/dashboard/CodexScreen.jsx`, `Elementum_App/src/components/dashboard/tabs/ProfileScreen.jsx`, `Elementum_App/src/components/dashboard/ChartResonanceScreen.jsx`, `Elementum_App/src/components/reading/ReadingPillarChartCard.jsx`.

Needs: S4, S5, S6, S8 merged.

Generator: No new generator. The Codex h1 keeps its line break: the station word is one line, the JSX splits it at the same space.

Proof: the proof kit, items 1, 2 and 4. Show the dev link too (DP2): the switch must not change it either.

### M · The map source, last


Files: `Reading/Database/datamap/variables.json (source of each moved variable, kind code to station)`, `Reading/Database/datamap/FOUND_ON_THE_WAY.md (close the "typed twice" rows)`.


Generator: No generator. Each earlier batch leaves its map change as a patch in its notes. This batch applies them all, then the four map steps.

Proof: the four map steps exit 0, the third writes 0, `--check` exit 0, and the counts in REA_03 move only by the moved variables (source kind code to station).

## Before B26 starts

1. The director rules on AUDIT.md "What does not fit" items 1 to 3: live switch with proof, the home of the 00_ classes, and whether engine keys and classical names are reading content.
2. B27 (Q32 slots) waits for S0: the empty marked entries go into the same station files, and the generators must leave an entry with state empty out of every generated module, so it is never shown. That rule belongs in S0's runner.
