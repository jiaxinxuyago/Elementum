FAIL

# Phase 1B, second check after the builder's fixes

Date 2026-12-04. Same checker. Nothing changed except this file and my scratch files in `qa2/`. No git writes. No server left running (this round used my captures of the first check, 1,371 stops with tabs, expanders and word pills opened, and the code).

The four blockers of the first check are fixed. The fail is narrow: five rows carry a wrong live or obsolete status and nine live templates carry a tag that explains one of their two key levels. Each is listed with its correction. No new walk is needed to apply them, so the director can have Phase 2 apply the two lists without a third check.

## The four first blockers

| Blocker | Result | How I tested |
|---|---|---|
| B1, live content marked not read | Fixed | All 14 rows read yes and none is in `retired.json · variables_no_new_screen_reads`. `qa2/disprove_all2.py` over the 95 rows now not marked yes: none is drawn in my captures (one known chance match, `tpl_cycle_line · image_lines`) |
| B2, variants with text | Fixed | My recount of files and non empty variants agrees for all 98 variables. The six fields read 70, 70, 5, 9, 9, 5 |
| B3, inner sets | Fixed | carry 8 (7 a variant), carry_yin 4 (3), decade_lines DOMAIN 7 (3) × POLE 2 × TENSE 2, domain_climb DOMAIN 8 (3) with 5 parts, domain_readings 8 (3), domain_lines 5 (3), ladder 7 parts. All agree with my union over the files |
| B4, tags of the 103 unit families | Fixed, with small leftovers (S2) | `qa2/keytags_check.py`: every key token of all 103 families against the member lists of the sets. Units agree (384, 554, 533, 287, 1,225). mark is MARK×5, tense and a, b are forms and alternates |

## Blockers

### B5. Five rows carry a wrong live or obsolete status

| Row | Rebuilt file says | Fact | Correct status |
|---|---|---|---|
| `POSITION.domains` (70 seats, 160 labels) | no, "a key, not printed as text of its own", kept in the keys list | Printed on the Birth chart: `reading/ReadingPillarChartCard.jsx`:20 draws `pos.domains`. In my captures 40 of 40 seat rows are followed by exactly the station list of that seat | yes |
| `GOD.definition_line` (10) | yes, 1 of 10 seen on a domain page | Its two readers are off the new design: `journey/DomainsViews.jsx`:190 sits in `DomainPage`, rendered only when `DOMAINS_V2` is true (`JourneyStage.jsx`:120 sets it false), and `journeyData.js`:765 feeds the older seats list (`JourneyStage.jsx`:1581). The one match is the run "the standard you hold yourself to", which a decade line of the Twin also holds. No other definition line shows in my captures | only with the switch off, `old_design_only`, in the obsolete feed (as the first report had it) |
| `STEM.door_note` (10 × 5 labels) | yes, by labels | No file reads the field. `journeyData.js`:1052 to 1056 reads `gifts` and `shadows` of the pool only. The 50 labels are element names, which match everywhere | a key or note, not content |
| `tpl_type · five` (2) | reader_exists_not_drawn | No file reads `TYPE_LINE.five`. `journeyData.js`:1031 to 1045 reads name, pattern, mode, needs and circle | no, `written_no_page`, in the obsolete feed |
| `GOD.domains` (30 labels) | no, a key, kept out of the feed | It is vocabulary (Savings, Steady love, Self-reliance). Its one reader is `journeyData.js`:768 for the older seats list (`JourneyStage.jsx`:1585). None of its multi word labels shows in my captures | only with the switch off, `old_design_only`, in the obsolete feed |

### B6. Nine live templates are tagged by one key level and counted by two

`templates[].keyed_by` of the 80 templates that are not unit families names the first key level only. Where a second level exists the count is the product, and a map built from the tag would show the wrong axis and count. All nine read yes.

| Template | Strings | Tag in the file | Station keys |
|---|---|---|---|
| `tpl_ladder · in_you` | 25 | FAMILY×5 | FAMILY 5 × VOLUME 5 |
| `tpl_ladder · notice` | 15 | FAMILY×5 | FAMILY 5 × LEVEL_BAND 3 (low, mid, high) |
| `tpl_ladder · try` | 15 | FAMILY×5 | FAMILY 5 × POLE 3 (grow, release, keep) |
| `tpl_ladder · try_bridged` | 10 | FAMILY×5 | FAMILY 5 × 2 bridges (low_release, high_grow) |
| `tpl_ladder · nature_pair` | 20 | ELEMENT×5 | ELEMENT 5 × ELEMENT 5 less the 5 same pairs |
| `tpl_ladder · condition` | 9 | CONDITION×3 | CONDITION 3 × 3 parts (heading, body, try) |
| `tpl_now_line · fn_clause` | 12 | CONDITION×3 | CONDITION 3 × FAMILY 4 (no body) |
| `tpl_domains · domain_gaps` | 21 | DOMAIN×7 | DOMAIN 7 × GATE 3 (month, day, hour) |
| `tpl_compat · pairs` | 45 | "15 named keys" | ELEMENT_PAIR_UNORDERED 15 × 3 parts |

The same fault on rows bound for the obsolete section: `tpl_self_report · chapter_element` and `domain_element` (5 × ELEMENT 5), `tpl_elemental_draw · decks`, `tpl_verdict_line · clauses`.

## Should fix (Phase 2 can apply these)

- **S1. Named sets written as "N named keys".** `tpl_compat · teaser` is PAIR_RELATION×5. `tpl_type · mode` and `tpl_cycle_line · relation_labels` are FAMILY×5 by alias (own, feeds, tames, you_feed, you_tame). `tpl_type · needs` is VOLUME 5 and two more (same, balanced). `tpl_cycle_line · family_teams` still says FAMILY_KEY×5, an id the table no longer has.
- **S2. Leftovers in the unit family tags.** `tpl_stars · STAR · arriving` and `tpl_chapters · ENERGY · favours` are tagged PERIOD for the token decade. PERIOD is day, month, year. The table already has STAR_ARRIVAL_PERIOD (decade, year). `tpl_almanac · TEMPLATED · head` is LEAD_KIND×7 and two of its seven (energy, land) are not lead kinds. `tpl_stars · TEMPLATED · star_void` is STAR_KIND×3 and the third value is own. BREAKER 16, BREAKER_DETAIL 12 and LUNAR_SIDE 2 are used as tags and are not among the 78 sets.
- **S3. One status for keys.** The 12 keys read no, which the file defines as "no reader, or no text", and each has a reader. `tpl_cycle_line · feeds` and `tames` are the same kind of key table and read yes. Give all of them a status of their own (key).
- **S4. POLE aliases.** helping and heavy, and grow, release, even, are tagged POLE and are not in its member list (the builder's open question 3). FAMILY's members are listed mind, expression, order, action, body. Ruling 3 gives body, mind, expression, action, order.
- **S5. The 11 code tables outside the station have no status.** By ruling 12 only those the new design draws are variables. None is drawn. `RELATIONS` and `PERSONA_READING` are read by the Mentor payload only (`dashboard/consultantPayload.js`), `PERSONA_DOMAINS`, `ENERGY_CONTENT`, `RIBBON_INTRO` and `DM_READING_FALLBACK` have no importer.
- **S6. Ruling 11 names decade_lines as written with no page.** The walk shows it drawn (Domain page, By decade, Advisor). The rebuilt file is right and the ruling's list needs that one name taken out.

## The four places the builder differs from the first check

1. **`GOD.adj_catalyst` and `adj_friction` as reader_exists_not_drawn.** The builder is right. `journeyData.js`:450 reads them where a cell has no chips, a switch on path. All 50 cells hold chips for both poles (my count), so the fallback cannot fire today. Keeping them out of the obsolete feed is the safe call. Record them as superseded by `ELEMENT_GOD.adj_chips`.
2. **The 12 keys and lists read no and stay out of the feed.** Right for 10. Wrong for `POSITION.domains` (printed, B5) and `GOD.domains` (old design vocabulary, B5). The status name is S3.
3. **The fourth year sign dropped, grid 238.** The builder is right. `almanac/AlmanacYearB2.jsx`:91 offers three years (before, now, after) and the hub draws this year. 239 less 1 is 238, 181 present, 57 missing.
4. **Only ref deep walked at all three tiers.** No real hole for a row's status. A lower tier sees less than Advisor plus lock lines and the year's tease lines, which do not vary by chart. Bal, no hour and x1 were deep walked at Advisor. My own walks of 1990-09-17 at Seeker and 1988-11-03 at Free, with tabs and expanders opened, drew no row the rebuilt file marks not read, and they drew `tpl_year · tease`. What a narrow sample does leave open is how many variants of a row were seen, and the rows whose reach depends on the chart: `tpl_depth · TEMPLATED · rescue` (12), `bridge` (2), `season_need` (1) and `tpl_year · title.meet` (4). All four are kept out of the obsolete feed, which is right until Phase 2 runs the engine over many charts.

## The obsolete feed

- 62 rows: written_no_page 49, old_design_only 10, parked_by_ruling 3. None is drawn in my captures. The seat fields carry written_no_page (ruling 1), the Self-Report parked_by_ruling, the Elemental Draw old_design_only.
- Missing from it: `GOD.definition_line`, `GOD.domains`, `tpl_type · five` (B5).
- 115 `__ore` sets and 11,459 units, as before. STEM_BAND_PATTERN is listed as obsolete (ruling 13). App icons are out. Pictures: 7 families, the same in the file and in SUMMARY.

## Ruling D and the named sets

Right: CONDITION 3 and REMEDY 2 are two sets, and the registry rows carry CONDITION, REMEDY or both (term, zh, defline span the 5 files). FAMILY 5 with aliases for every key set. GOD_POSITION 70 on the 17 rows of the folder POSITION. TG_PAIRING 9 on the 8 rows of the folder TG_PATTERN, and the contract's five are CHART_PATTERN. ELEMENT runs wood, fire, earth, metal, water. DOMAIN 8. TIER 3. ELEMENT_PAIR_UNORDERED 15. FUNCTION_METRICS is keyed by FAMILY. 78 sets, 3 of them form or alternate sets. The eight proofs I faulted cite the right constant and line.

Also right: icons (23 base symbols in the journey sprite, no id without a source, ar is POLE 3 with 2 drawn, inline drawings filed with file, line and axis, 7 collection families). Metrics (ROLE, effort, BIRTH_CHART added: 19 families, 62 measures). Pictures (339 raster and 2 svg). SUMMARY section 7 says what the walk opens. The words sheet, GLOSS and STAGE_EN are recorded.

## What I sampled this round

Rows the builder did not have on my first list, each checked for read status against my captures and the code, and for axis and count against the station:

Registry (21): `POSITION.domains`, `GOD.domains`, `GOD.ruling_domains`, `GOD.definition_line`, `STEM.door_note`, `FAMILY.relation_noun`, `ELEMENT_PAIR.mechanism`, `ELEMENT_PAIR.function`, `ELEMENT_PAIR.head`, `ELEMENT_PAIR.story`, `ELEMENT_GOD.edge`, `STEM.gifts`, `STEM.inscription`, `STEM.dm_overview`, `CONDITION.appr_tail`, `CONDITION.run_headline`, `CONDITION.cond_tail`, `POSITION.term`, `TG_PATTERN.fused_line`, `TG_PATTERN.name_en`, `TG_PATTERN.target_domains`. Wrong: the first, the fourth, the fifth and `GOD.domains`. The rest agree.

Templates and unit families (22): `tpl_almanac` GOD · favours, TEMPLATED · land, ENERGY · year. `tpl_chapters` ENERGY · chapter_domain. `tpl_stars` STAR · reading. `tpl_year` react, animal, tease, meet. `tpl_depth` STRUCTURE families, GOD · missing, GOD · seen, TEMPLATED · rescue. `tpl_domains` domain_unruled, domain_gaps. `tpl_compat` teaser, pairs. `tpl_now_line` volume_clause, fn_clause. `tpl_ladder` notice, try, in_you. `tpl_type` five. Wrong status: `tpl_type · five`. Wrong tag: the rows of B6.

By script, every row: text counts and inner sets of all 98 variables, tags of all 103 unit families, string counts against tags of all 80 other templates, all 95 rows not marked yes against my captures, and the 11 yes rows that rest on one or two matched strings.

## Corrections to apply

1. `POSITION.domains`: yes. Out of the keys list.
2. `GOD.definition_line`: only with the switch off, `old_design_only`, into the obsolete feed.
3. `GOD.domains`: only with the switch off, `old_design_only`, into the obsolete feed.
4. `tpl_type · five`: no, `written_no_page`, into the obsolete feed.
5. `STEM.door_note`: key, not content.
6. Give the nine templates of B6 both key levels, and the four of S1 their set ids.
7. A yes that rests on one matched string needs a reader on a switch on page before it stands.
8. S2 to S6.
