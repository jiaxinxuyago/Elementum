FAIL

# Phase 1B check: the inventory of the variable base

Date 2026-12-04. Checker, not the builder. Nothing was changed except this file and my scratch files in `qa/`. No git writes. My dev server on port 5192 is stopped.

Findings: 4 blockers, 8 should fix, 4 notes.

The counts hold. The station recount, the 59 set counts and the retired sets all agree with my own scripts. The fail is on the read answers and on three groups of axis and count fields. The rows the builder's walk missed sit behind the tabs of a domain page, the word pills of the Reading tab, the "How is this worked out?" link, and on pages 4 and 6 of the Day Master page. `scripts/textwalk.mjs` clicks tabs on the Guidance hub and the Year page only (lines 72 and 80 to 82). That text was marked not read, and `retired.json · variables_no_new_screen_reads` carries it toward the obsolete section.

## How I checked

- `qa/axes_check.mjs`: imports every exported constant of the table and counts it. The constants that are not exported I read at the cited line.
- `qa/station_recount.py`: my own walk of the station. `qa/unit_families.py`: the unit families from the station keys.
- `qa/fullwalk.mjs` with `qa/lib.mjs`: my own walk of the running build, switch on (`<html class="dp2">` confirmed in each run). It reads only visible text, takes inactive journey screens out, opens every tab, every closed expander and the word pills. Four full runs (1995-04-29 advisor, 1995-05-13 advisor, 1990-09-17 seeker, 1988-11-03 free), 1,237 stops, 0 page errors. Short probes for the domain tabs, the words sheet, the share card, the revelation, the Birth chart, a chart with no hour and the Day Master page.
- `qa/disprove_all.py`: every one of the builder's 101 rows not marked yes, looked for in my captures by its longest fixed run of words (4 words or more). `qa/pattern_probe.py`: slot patterns by their fixed words.
- `qa/metrics_check.mjs`: runs `dayMetrics` and `compatMetrics` on 96 charts.

## Blockers

### B1. Live content is marked not read by the new design (14 rows, 1 more in doubt)

All 14 sit in `retired.json · variables_no_new_screen_reads`. Each was seen drawn with the switch on.

| Row | Builder says | Where the new design draws it | Reader in code | Seen by me |
|---|---|---|---|---|
| `GOD.decade_lines` (120 units) | no | A domain page, tab By decade, Advisor | `reading/depthResolve.js`:382, `journey/DepthViews.jsx`:281 | 33 of 120 on two advisor charts. `qa/shot-domain-career-bydecade-ref-advisor-on.png` |
| `tpl_depth · GOD · year_domain` (30) | only with the switch off | A domain page, tab By year, Advisor | `depthResolve.js`:386, `DepthViews.jsx`:282 | 21 of 30 |
| `CONDITION.defline` (5) | no | Reading tab, "The words on this page", the condition word | `JourneyStage.jsx`:972 and :1780, `journeyData.js`:267 to 273 | 3 of 3 conditions. `qa/shot-readingtab-condword.png` |
| `CONDITION.fold_verdict` (3 labels) | no | The same sheet on a Balanced chart: "Nothing to force" and the Balanced line | `journeyData.js`:272 | 1 of 3 (Balanced). The other two have no reader with the switch on |
| `STEM.dm_mechanism` (10) | no | The Day Master page (Reading tab, tap the archetype name), page 6 "How your edge is built" | `V5Views.jsx`:75, `JourneyStage.jsx`:995, `MergedViews.jsx`:177 | 2 of 2 stems walked |
| `POSITION.slot_zh` (70 files) | no, "structural key" | Birth chart, the seat rows (年干 to 时支) | `ReadingPillarChartCard.jsx`:18 | 7 of 7 seat signs |
| `tpl_codex_tests` score, reason, root, allies (4 rows, 9 strings) | no | Day Master reading, page 3, link "How is this worked out?" | `RunSequence.jsx`:179 to 189, `journeyData.js`:1001 to 1012 | score on 4 charts, reason 3 of 4, root 2 of 2, allies 2 of 2 |
| `tpl_ladder · function_plain` (5) | only with the switch off | The Day Master page, page 4 | `MergedViews.jsx`:161, :241, :251 | 5 of 5 |
| `tpl_hour_chip · pattern` | no | Birth chart of a chart with no hour | `ReadingPillarChartCard.jsx`:116 | yes. The code line has full stops where the station line has a dash, so a word for word probe misses it |
| `tpl_rx_ribbon · pattern` | no, nothing probed | Day Master reading, page 5: "Release Metal and Earth. Grow Fire" | `journeyData.js`:991 | 3 charts |
| `tpl_type · name` | no, nothing probed | The revelation, "YOUR TYPE": "The Blade · Mind mode" | `journeyData.js`:1031 | 2 charts |

In doubt, for the director: `tpl_relation_row · pattern` ("{El} is your {Relation}"). The energy tiles and pages draw "Metal is your Body" on 22 stops (`JourneyStage.jsx`:560 and :1198). The code writes the sentence in JSX and fills the slot with the function noun, not the relation noun. The sentence is live. The station pattern is not what the code reads.

Why it matters: 120 decade lines and 30 year lines are Advisor reading text that other sessions rewrote on 2026-12-03 (the new `retired_2026-12-03_beta1_batch` set in GOD and TEMPLATED holds their older wording). Filing them as obsolete would bury content in active authoring.

### B2. The count of variants that hold text is wrong for six fields

`inv_station.py`:6 counts words with a Latin only pattern, and skips the key `zh`. Fields written in Chinese, or as lists of god names, come out as 0.

| Field | Builder `variants_with_text` | Station |
|---|---|---|
| `POSITION.term_zh` | 0 of 70 | 70 of 70 (比肩在日支 and so on). Drawn on the Birth chart |
| `POSITION.slot_zh` | 0 of 70 | 70 of 70. Drawn on the Birth chart |
| `CONDITION.zh` | 0 of 5 | 5 of 5 |
| `TG_PATTERN.name_zh` | 0 of 9 | 9 of 9. Drawn in the Blueprint and the year reading |
| `TG_PATTERN.trigger_gods` | 0 of 9 | 9 of 9 (lists of gods) |
| `FUNCTION_METRICS.gods` | 0 of 5 | 5 of 5 (lists of gods) |

These would enter the map as written 0.

### B3. Four of the ten inner dimension records are wrong

My count: distinct sub keys across the files of the variable.

| Variable | Builder `inner_dims` | Station and code |
|---|---|---|
| `ELEMENT_PAIR.carry` | CARRY_STATE×7 | 8 states. `journeyData.js`:306 `CARRY_POLES` lists 8. 7 is the most one file holds |
| `GOD.decade_lines` | DOMAIN×4, POLE×2, TENSE×2 | 7 domains across the ten gods, 3 a god (its ruling domains). 3 × 2 × 2 = 12 lines a god, 120 in all |
| `POSITION.domain_climb` | DOMAIN×4, TENSE×5 | 8 domains across the seats, at most 3 a seat. The 5 are lived, lived_past, ahead, headline, recognition. Two of them are not tenses |
| `STEM.ladder` | FUNCTION×1, VOLUME×2 | 7 sub keys (as_line, behaviour, contrast, element_line, overrides, recognition, self_nature). Neither tag describes it |

The other six agree. `ELEMENT_PAIR.carry_yin` is tagged POLE×4 and its four are carry states (catalyst, excess, friction, wide), so the name is wrong and the count is right.

### B4. Axis tags on unit families are guessed, and some are wrong

`axes_existing.json · unit_key_classes` and `templates[].keyed_by` name a set for each key position by its size. Checked against the key values the builder's own file records:

- `tpl_almanac · PUSH · mark` and `tpl_almanac · TEMPLATED · mark`: tagged GATE×5. The five values are birthday, decade, gate, month, year, which is MARK×5.
- `tpl_stars · STAR · arriving`: tagged GATE×2. The two values are decade and year.
- `tpl_almanac · TEMPLATED · head`: tagged GATE×7. One position holds seven lead kinds, the other mixes gates and poles.
- `tpl_almanac · TEMPLATED · rule`: FUNCTION×6. Five functions and the word even.
- `tpl_chapters · ENERGY · decade`: TENSE×6 (coming, early, late, lived, now, teen) and TENSE×5 (a, b mixed with three tenses).
- `tpl_chapters · TEMPLATED · land` TENSE×3 (b, early, late). `TEMPLATED · ground` TENSE×2 (b, lived). `tpl_depth · TEMPLATED · rescue` TENSE×2 (lived, none).
- `tpl_depth · TEMPLATED · bond` EVENT_KIND×7 and `tpl_year · animal` EVENT_KIND×7: the six kinds and a none key. `tpl_year · hex` HEXAGRAM×65: 64 and one extra key. `tpl_year · react` FAMILY_KEY×6: five and any.
- 9 families carry `KEY×n` with no set named, and 17 of the 103 carry no tag.

The unit counts of all 103 families agree with my recount (384, 554, 533, 287, 1,225). Only the tags are at fault.

## Should fix

### S1. Sets the code is keyed by that the table of 59 misses

| Set | Count | Proof |
|---|---|---|
| TENSE | 3 (coming, now, lived), with early, teen, ahead, lived_past as written variants | `reading/depthResolve.js`:77 `gateTense`, `reading/chaptersResolve.js`:90 |
| VARIANT | 2 (a, b) | `chaptersResolve.js`:175 (the second year of a pair reads `.b`) |
| STRENGTH | 2 (strong, weak) | `engine/almanac/yearReactions.js`:24 and :36 |
| LEAD_KIND | 12 for a day, 8 for a month or year | `engine/almanac/index.js`:47 `RARITY` (clash, punish, harm, bind, frame, repeat, star, void, return, turned, mark, quiet) |
| CARRY_STATE | 8 | `journeyData.js`:306 `CARRY_POLES` |
| STEM_ELEMENT | 50 | `journey/inkArt.jsx`:31 `stripArt(stem, el)`. Used as an axis id in `images_existing.json` |
| ELEMENT_POLARITY | 10 | `inkArt.jsx`:32 `energyHero(el, stem)` |
| COMPAT_ART | 11 | `inkArt.jsx`:80 `compatArt`: same 1, feeds 5, checks 5. 11 files on disk |
| HEXAGRAM_LINE | 6 | station `tpl_year` keys `hex.<n>.<1 to 6>`: 384 keys |
| TIE | 7 | `engine/compatMetrics.js`:79 `TIE_WORD` |

SHOWN, SEASON_JOB, MEET_KIND, TURN_KIND, WORLD_PART and GATE_SET are used as tags in `unit_key_classes` and are not in the table either.

### S2. Proofs that cite the wrong constant (the counts are right)

- SCHEMA_LIFE_DOMAIN 4: cites `VARY_DIMENSIONS`:76, which has 13 entries. The 4 is `VARY_CARDINALITY.lifeDomain` at `archetypeSchema.js`:107.
- BOND 6: cites `resolveBlueprint`:225. The constant is `BOND_KEY` at `depthResolve.js`:55.
- REMEDY 2: `APPROACH`:124 has 3 keys, one of them null.
- LEVEL_BAND 3: `FUNCTION_METRIC_SCALE`:18 has 4 keys. The 3 are its `bands`.
- STAR 19: `STARS`:27 holds 17. Add `DAY_PILLAR_STARS`:66 and the Void (`stars.js`:104).
- DAY_SIGN 8: proven by the icon list. The engine's own class is the lead kind (S1).
- PERIOD 3: `resolveAlmanac`:148 takes four kinds (day, hub, month, year). `RARITY` at `almanac/index.js`:47 has the three.
- SELF_REPORT_CHAPTER 5 and SELF_REPORT_DOMAIN 5: each cell is by ELEMENT too, 25 cells each.

### S3. Yes answers that rest on short words and have no reader

- `FAMILY.shadow_noun` (yes, weak): `SHADOW_NOUN` at `journeyData.js`:46 has no importer. My captures hold none of Bubble, Cage, Grind, Echo. Weight matched the domain measure of that name.
- `GOD.charge` (yes, weak): no code home and no reader in `src`. The ten words are common words.
- `FAMILY.family_key` (yes, weak): a key (self, wealth, officer), not text.
- `tpl_carry_lead` Overfueled and Underfueled (yes, seen on "Almanac day, a reading"): the reader is `ReadingDayMasterCard.jsx`:205, and neither line shows in my five charts on any page.

A label only answer needs a reader named in code before it counts as yes.

### S4. Eight patterns are marked no with nothing probed

`tpl_cast_line · pattern`, `tpl_cycle_line · pattern`, `tpl_dx_line · pattern`, `tpl_pill_title · pattern`, `tpl_relation_row · pattern`, `tpl_rx_ribbon · pattern`, `tpl_type · name`, `tpl_verdict_line · pattern`. Their basis reads "transcribed to code and not seen on any walked page" with `probed` 0. Three of them are drawn (B1). Mark such rows not probed and settle them from the code. Add the station and code difference of `tpl_hour_chip` to SUMMARY section 5.

### S5. Icons: where an icon lives, and three axis fields

- The journey sprite: `icons_existing.json · sources` says 0 base symbols. `journey/journeyDefs.js`:22 `BASE_DEFS` holds 23 (the pattern missed the escaped quotes). 8 ids have an empty `sources` list: ic-channel, ic-fuel, ico-share, ico-close, ic-codex, ic-save, ic-link, ico-spark. 15 more lack this source (the five el marks, the five tab icons, dom-rel, ico-arrow-r, ico-chev-l, ico-chev-r, ico-lock).
- Family `ar`: axis POLE, axis_count 2. POLE is 3 in the table. The fact is POLE × 3 with 2 drawn (keep has no arrow).
- The 24 inline drawings have no file and no name, and the 18 names in `inline_names_in_canon` are not joined to them. The five first run element signs vary by ELEMENT and the two taichi marks by POLARITY. All are filed with axis none.
- SUMMARY says the 38 collection icons sit in 11 axis families. They sit in 7 (ar 2, cm 7, dm 5, dom 8, fn 5, ic 3, sign 8).

The totals agree with my count: 38 + 34 + 3 + 8 = 83 ids, 107 with the inline drawings, 77 in use and 30 not.

### S6. Pictures

- Totals say 341 files. The 27 families sum to 339, and my count of raster files is 339 (91.8 MB). The 2 others are `icons.svg` and `favicon.svg`.
- `retired.json · images` lists 9 families, SUMMARY section 4 lists 4. The 9 include App icons, which `index.html`:15 and the manifest read. Take them out of the obsolete feed.
- Year sign painting, files needed 4: the Year page shows three years (before, this, after). No proof is named for the fourth (earth_monkey).

The sampled families agree: Day Master paintings 30, scroll strips 50, energy heroes 10, compatibility 11, star families 8, year signs 1 of 60, and the grid total 239 needed, 181 present.

### S7. Metric names

- Family `POLE` lists the outcomes core, missing, catalyst, friction, ally. That is ROLE (5). POLE in the table is grow, release, keep.
- DOMAIN_MEASURE: the third member is named how. The code field is `effort` (`JourneyStage.jsx`:611).

The sampled measures agree: FUNCTION_MEASURE 15 (5 × 3), DAY_MEASURE 5 and PAIR_MEASURE 7 (every one returned levels 1 to 5 over 96 charts), the ring 50 to 90 in steps of 2 (21 values), DOMAIN_MEASURE 3, LIFT 5.

### S8. Say what the walk did not open

SUMMARY section 7 names the charts. It does not say which taps the walk made. The domain tabs, the word pills and the "How is this worked out?" link were not opened, and pages 4 and 6 of the Day Master page were not read. Every no should carry that limit, or the walk should be run again with them opened.

## Notes

### N1. What I recounted and found right

- Station: 258 JSON files in 13 folders (5, 5, 50, 25, 5, 5, 10, 70, 10, 30, 0, 34, 9). 98 registry variables under 91 key names, 4,169 units, 1,706 labels, 136,800 words. 34 templated files, 3,235 units, 183 templates. 7,404 live units. Variant files, variants with text, units and labels agree for all 98 (bar the six of B2).
- Axes: all 59 counts are right, and every cited line I opened holds the constant named.
- Retired: 115 `__ore` sets, 11,459 units, by axis 2, 6, 10, 1, 21, 13, 24, 5, 25, 8. No set differs in files or units. The three new sets exist: `retired_2026-12-03_beta1_batch` in GOD (10 files), POSITION (70) and TEMPLATED (2). `retired_gloss` holds 75 lines.
- Sample of 12 registry variables and 8 templates: axis folder and counts agree. Drawn as the builder says: `CONDITION.reading` (41 of 41), `ELEMENT_GOD.fn_reading`, `ELEMENT_PAIR.carry_yin`, `FUNCTION_METRICS.bars`, `POSITION.domain_climb`, `POSITION.term_zh`, `STEM.stem_keywords`, `STEM.dm_claims`, `STEM_BAND.yourNature_desc`, `TG_PATTERN.domain_lines`, and the templates of tpl_almanac, tpl_chapters, tpl_depth, tpl_stars, tpl_year, tpl_ladder, tpl_compat, tpl_domains. Wrong: `GOD.decade_lines`, `tpl_codex_tests` (B1), `FAMILY.shadow_noun`, `GOD.charge` (S3).

### N2. The 22 written and not drawn: 4 disproved, 18 stand

Disproved: `CONDITION.defline`, `CONDITION.fold_verdict` (Balanced only), `GOD.decade_lines`, `STEM.dm_mechanism`.

Stand, no reader at all: `ELEMENT_GOD.structural_interaction`, `ELEMENT_GOD.k2_overview`, `FAMILY.family_line`, `FUNCTION_METRICS.element_note`, `GOD.family_brief`, `GOD.family_clause`, `GOD.family_element`, `ELEMENT.energy_tile_hook`, `ELEMENT.energy_tile_tag`, `GOD.face_kw`, `TG_PATTERN.line`. `STEM.pinyin_display`: its one reader, `share/ShareIdentityCard.jsx`:37, sits under `ShareCardOverlay`, which nothing imports.

Stand, the reader is a fallback or a screen with no door: `GOD.adj_catalyst` and `GOD.adj_friction` (fallback at `journeyData.js`:450, all 50 cells have their own chips), `GOD.pole_friction` (the model carries it, only the dev bar prints it), `GOD.face_teaser`, `POSITION.defline` and `POSITION.teaser` (the seats list, reached by the dev hook only. The energy page has two tiles and no third door, confirmed on the app).

Of the templated files marked nothing drawn I tested 12. Disproved: `tpl_hour_chip`. In doubt: `tpl_relation_row`. Stand: `tpl_cast_line` (the revelation and the share card no longer print it), `tpl_pill_title`, `tpl_core_energy_line`, `tpl_core_own_element`, `tpl_core_seal_explainer`, `tpl_verdict_line`, `tpl_section_teasers`, `tpl_dx_line`, `tpl_self_report`, `tpl_elemental_draw`. The 12 switch off only registry rows also stand on my captures.

### N3. Not covered by the inventory

- The words sheet of the Reading tab: Core, the condition, Grow, Release (`journeyData.js`:260 to 283) and Seat, Gate, Decade, Star (`JourneyStage.jsx`:146 to 151). Eight entries of code text, one of them by CONDITION.
- `GLOSS` (`depthResolve.js`:43, GOD × 10) and `STAGE_EN` (`engine/dayMetrics.js`:60, LIFE_STAGE × 12): vocabulary in code that reading lines print.
- The birth chart as an engine output (`calculateBaziChart`: four pillars, hidden stems, the god of each seat). The Birth chart page draws it and no metric family holds it.
- The routes `app-selfreport` and `app-manual` still open with the switch on. The Guidance hub has no door to them.

Every file of `src/content` is named in the inventory.

### N4. Limits of this check

Five charts. I did not open the Almanac's workings doors, the Codex entries, the upgrade sheet, the first run steps or the pair measure tile. A seed without `hour` gives 18:00, not an unknown hour: use `hour: null, hourUnknown: true, timeUnknown: true`. I read 2 screenshots.

## Corrections the map builder must apply

1. Move to read, yes: `GOD.decade_lines`, `tpl_depth · GOD · year_domain`, `CONDITION.defline`, `CONDITION.fold_verdict` (Balanced live, two variants unread), `STEM.dm_mechanism`, `POSITION.slot_zh`, `tpl_codex_tests` score, reason, root and allies, `tpl_ladder · function_plain`, `tpl_hour_chip`, `tpl_rx_ribbon · pattern`, `tpl_type · name`. Take all of them out of `variables_no_new_screen_reads`. Ask the director about `tpl_relation_row`.
2. Before any row goes to the obsolete section, walk again with tabs, expanders, word pills and all seven pages of the Day Master page opened, at Advisor tier, or settle the row from its reader in code.
3. Count text in any script. Set `variants_with_text` to 70, 70, 5, 9, 9, 5 for the six fields of B2.
4. Fix the inner dimensions of `ELEMENT_PAIR.carry` (8 states), `GOD.decade_lines` (DOMAIN 3 a god of 7, POLE 2, TENSE 2), `POSITION.domain_climb` (DOMAIN up to 3 a seat of 8, 5 beats), `STEM.ladder` (7 sub keys). Rename the tag of `carry_yin`.
5. Derive `keyed_by` from the key grammar, not from sizes. Fix the families of B4 and name a set for every `KEY×n`.
6. Add the sets of S1 to the table, and correct the proofs of S2.
7. Change to not read: `FAMILY.shadow_noun`, `GOD.charge`, `FAMILY.family_key`. Recheck `tpl_carry_lead`.
8. Mark the eight zero probe patterns as not probed and settle each from code.
9. Icons: add the journey sprite as a source for its 23 symbols, set the `ar` family to POLE × 3 with 2 drawn, give the inline drawings a file, a name and an axis.
10. Pictures: 339 raster files, take App icons out of the retired list, make `retired.json · images` and SUMMARY agree, prove or drop the fourth year sign.
11. Metrics: rename the family POLE to ROLE.
12. Record the words sheet, `GLOSS`, `STAGE_EN` and the birth chart output.
