FAIL

# Phase 1B, third check

Date 2026-12-04. Same checker. Nothing changed except this file and scratch files in `qa3/`. No server, no git writes. Checked by script against the station and by reading the code.

The fail is two fields. Both are one line fixes with no new walk, so Phase 2 can apply them without another check. Everything else asked for is done.

## Blockers (still in the files)

1. **`GOD.decade_lines` still carries POLE×2 for helping and heavy.** `variables_existing.json`, row `GOD.decade_lines`: `inner` holds the set POLE with the members heavy and helping, and `inner_axes` reads DOMAIN×7, POLE×2. Ruling 20 makes these two PERIOD_SIDE and names this variable. The unit family `tpl_almanac · GOD · favours` was changed to PERIOD_SIDE×2. The registry row was not. Correct: DOMAIN×7 (3 a god) · PERIOD_SIDE×2, forms TENSE×2. It is the only row where POLE holds a member outside grow, release, keep and their aliases.
2. **`STEM_CARD_DATA · identity.elementIntro` is filed as written_no_page and it is sent to the Mentor.** `dashboard/consultantPayload.js`:148 puts `identity.elementIntro` into `authoredVoice`. The station holds it only as `__ore.elementIntro` (STEM/*.json). The row's proof says the payload "reads identity alone, which is station text", which is not so for this field. By ruling 16 it is `mentor_context`, live, NOT_IN_STATION (STEM × 10, a punch and an expand line each). The other legacy fields of the table (subtitle, chips, yourNature.phrase, blocks, manual) are read by `EnergyManualScreen.jsx` only and stay written_no_page.

## 1. The eight corrections of the second check

| # | Correction | Result |
|---|---|---|
| 1 | `POSITION.domains` yes, out of the keys | Done |
| 2 | `GOD.definition_line` old_design_only, in the feed | Done |
| 3 | `GOD.domains` old_design_only, in the feed | Done |
| 4 | `tpl_type · five` no, written_no_page, in the feed | Done |
| 5 | `STEM.door_note` a key | Done. `keys` holds 13 rows, 87 variables and 181 templates stay |
| 6 | B6 and S1: both key levels, set ids | Done for all nine and the four of S1. See 2 |
| 7 | A yes on one or two strings needs a reader | Done. 19 rows carry `reader_on_a_switch_on_page` |
| 8 | S2 to S6 | S2 done. S3 done (ruling 15). S4 done but for blocker 1. S5 done but for blocker 2. S6 done (ruling 14) |

## 2. Counts

- Unit families: my recount of units agrees for all 103 (2,983). written + absent = possible closes for all 103. For the 83 families with one key shape I rebuilt the product from the distinct tokens of the station keys: 0 differ.
- Other templates: 78, every one has a `count_check`, and my string count from the station agrees for all 78. Sample read line by line (22): the nine of B6 (in_you 25 = FAMILY 5 × VOLUME 5. notice 15. try 15. try_bridged 10. nature_pair 20 = 25 less 5. condition 3 with 3 forms. fn_clause 12 = CONDITION 3 × FAMILY 4. domain_gaps 21 = DOMAIN 7 × GATE 3. pairs 15 with 3 forms), teaser, mode, needs, relation_labels, family_teams, the two Self-Report tables, decks, verdict clauses, codex reason, volume_clause, domain_unruled, function_plain. All agree.

## 3. Where the builder decided differently

- **`tpl_hour_chip` no.** Right on the code: `ReadingPillarChartCard.jsx`:116 is a JSX literal and the station pattern is written from the literal at `tools/export-reading-templates.mjs`:373. No code reads the pattern. `tpl_share_coreline` no is right too, and more so: `JourneyStage.jsx`:1888 sits in the branch taken when `SC_LIVE` is false (`liveFlags.js`:45 sets it true), so that sentence is drawn nowhere. Note for the director below (N1).
- **`CONDITION.cond_tail` no.** Right. `condTail` is set at `journeyData.js`:546 and named in no other file. The Balanced tail I saw drawn is the `helps` line of `CONDITION.reading` (`journeyData.js`:223), which holds the same words.
- **Ruling 18, 19 thin yes rows.** I opened the reader of 14: fold_verdict (`journeyData.js`:272), run_short (:1065 and :1006), appr_tail (:269), adj_chips (:449), STAR · day (`almanacResolve.js`:98), echo (:92), mark (:95), pillar (:96), year_bond (:88), relation_labels (`journeyData.js`:971), domain_unruled (`domainsResolve.js`:124), its headline (:187), need_phrase (`LadderViews.jsx`:27, `MergedViews.jsx`:104), title.domain and title.land (`yearResolve.js`:53, :55). All hold. `tpl_now_line · core` is drawn (my captures, Day Master reading page 5), but the line cited, `MergedViews.jsx`:409, is in the sheet branch that `cover` switches off. The reader is `RunSequence.jsx`:74.

## 4. The keys

All 13 rows (11 station fields and the two tables of tpl_cycle_line) are never printed as their own text: no file prints `dm_element`, `family_key`, `slot_kind`, `kind`, `door_note` or `trigger_gods`. `gods` and `targets` are tested, not drawn (`depthResolve.js`:305, `domainsResolve.js`:114). `GOD.ruling_domains` reaches a page only through `MergedViews.jsx`:411, which the sheet's `cover` switches off. FEEDS and TAMES pick an element (`EnergyJourney.jsx`:154, :155).

## 5. The 11 code tables

Right for 10. RELATIONS: `getDailyGuidance` is called by `consultantPayload.js`:102 and by two legacy screens that render only when the Almanac is off (`TodayScreen.jsx`:39, `DayPage.jsx`:30). None of its 31 lines is in my captures. PERSONA_READING: `consultantPayload.js`:155 only. PERSONA_DOMAINS, ENERGY_CONTENT, RIBBON_INTRO, DM_READING_FALLBACK: no importer. TG_CARD_DATA: `EnergyManualScreen.jsx` and `resolveEnergyReading`, which nothing calls. FACE_CARD ruleT and ruleB, ENERGY_TILE pol: no page reader. TG_PATTERNS: station text. STEM_CARD_DATA: blocker 2.

## 6. The sets

82, each with a count and a proof. PERIOD_SIDE 2 (helping, heavy) carries NEW_AXIS and SPECIAL_FAMILY. REA_01_Archetype_System.md holds neither the word helping nor a period side. Its proofs hold (`domainsResolve.js`:72, `almanacResolve.js`:102). BREAKER 16, BREAKER_DETAIL 12 and LUNAR_SIDE 2 are in. POLE is grow, release, keep with aliases. FAMILY runs body, mind, expression, action, order.

## 7. The obsolete feed

77 rows: written_no_page 62, old_design_only 12, parked_by_ruling 3. Every row not read yes is placed (69 in the feed with the 8 code tables beside them, 7 kept out with a reader, 13 empty or push). None of the 69 is drawn in my captures. Nothing retired is missing. One field in it is live: blocker 2.

## Notes for Phase 2

- **N1. The JSX sentences with a station twin.** `code_built_text · sentences_written_in_jsx` flags three sentences NOT_IN_STATION with `station_file` empty, and their patterns sit in the obsolete feed as written_no_page. Two of the three are drawn and the station does hold them (tpl_hour_chip, tpl_relation_row), in older wording. Record the twin on each, and let the director rule whether the station file is the variable of that field or is retired. The third (the share card line) is drawn nowhere, so the entry counts 2, not 3.
- **N2. Six sets used as tags are not among the 82:** STRENGTH_TEST_OUTCOME, TEST_RESULT, ROLE_STATE, BRIDGE, PRESENCE, NEED_STATE. The nine compound ids (FAMILY_VOLUME and the rest) are not there either.
- **N3. The Self-Report reaches the Mentor.** `consultantPayload.js`:162 sends `composeSelfReport` for a reader who has one. Ruling 11 parks tpl_self_report and ruling 16 makes Mentor context live. The director picks.
- **N4.** `ENERGY_TILE.pol` is station text (`ELEMENT.energy_tile_tag`), not text with no station key.
- **N5.** Fix the reader line of `tpl_now_line · core` (section 3).
