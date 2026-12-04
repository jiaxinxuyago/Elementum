PASS

# Phase 2 re-check: the corrections, tested on the files

Date 2026-12-04. Checker of Phase 2. The builder's report was not used. Every line below was tested on `work/2/datamap/`, `trace.json`, `FLAGS.md` and `FOUND_ON_THE_WAY.md` by `qa/recheck.py` and `qa/diffmap.py`, against the map that was checked the first time (git 4d65fa7, copied to the scratchpad). Nothing was changed but this file and `work/2/qa/`. No server was run: no signal gave cause for doubt.

No wrong variable, axis, count, tier or status is left in the files, and the signal of every page equals the tested one. Two small things are left to fix (R1 and R2 at the end). Neither is a reason to hold the phase.

## Totals, recounted

133 axes (101 new: 11 to write, 76 to home, 14 part only). 358 variables, 14 keys, 26 with `to_write`, 46 with `units_reason`. 135 pages, 1,042 fields, 1,600 bindings. 265 obsolete rows, 8 of them `held_empty`. 3,359 trace rows over 3,359 raw fields. All as the builder says. `validate.py` passes. `qa/complete.py` rerun: no raw field without a place, no base variable, proposed variable, registry id or key vanished.

## 1. The items of QA.md

- B1. Done. `Conversation: your messages` is `from: free`. `Conversation: the Mentor's answers` is `from: advisor`, `locked_for: ["free", "seeker"]`.
- B2. Done. The five fields read seeker, advisor, advisor, seeker, seeker.
- S1. Done. `signal.test` equals `qa/signals_fix.json` on 135 of 135 pages, and that file is byte for byte the one that was tested (rebuilt from `qa/build_signals_fix.py` and compared). No two pages share one test. `route` is null on the 26 Guidance journey pages. The reader id is on the 13 year reader pages. The builder is right that the year catalogue has none: my count of 14 was one too many.
- S2. Done. `tpl_chapters · ENERGY · decade`: forms 9, alternates 2, 130 units, TENSE. `tpl_chapters · TEMPLATED · land`: forms 3, alternates 2, 60 units, TENSE.
- S3. Done (ruling 55). The five compounds carry `NEW_AXIS` and their folder. Four are `to_home`. `GOD_DOMAIN_PERIOD_SIDE` is `to_write`, and that is right: the planned month line `tpl_almanac · GOD · month_line` (CBR-2 A, 60 units) is keyed by it.
- S4. Done (ruling 56). `basis` and `count_source` of `PERIOD_SIDE` state the code's rule. The found list has the row for the own element of a Balanced chart.
- S5. Done. `source.also` names the two `HAN` tables. The found list has the row.
- S6. Done (ruling 54). No field names a tier in `locked_for` that its page does not list (136 fields changed). The Codex note says three entries are Free's and five are Seeker's. The lock of a reading sits on its opening page (`guidance.blueprint.open` · `Structure reading`).
- S7. Done. Both `when` texts say Advisor.
- S8. Done (ruling 59). No field has a type that is the type of none of its variables. The four question lines of add-a-person are in `fixed.labels` with `{name}`, and their 8 trace rows moved from field to fixed.
- S9. Done. `validate.py` now tests each of the ten gaps (units by `units_reason`, compound products, field tiers, field and binding types, shared signal tests, fixed trace rows, `NEW_AXIS` by the disk and REA_01, `SPECIAL_FAMILY` on computed axes, page order, `lives_in`). `qa/own_validate.py` rerun: what is left is what the rulings allow (46 unit counts with a reason, `STRUCTURE_STATE` and `PERIOD_LEAD` counted by the engine, the Codex pair of ruling 54, the Mentor context with no selector).
- N1. Done (ruling 57). See section 3.
- N2. Done (ruling 58). The eight rows are `held_empty` and hold no text.
- N9. Done. The note of `FUNCTION_METRICS.bars` names the four parts.
- N11. Done. Judgement call 46 in `FLAGS.md` section 6.
- N12. Done (ruling 60). `BAND` and `PAIRING_RULE` left the list of axes and sit under `aliases`.
- The `twin` key. Done on `tpl_hour_chip · pattern`.

## 2. Rulings 54 to 61 and the five notes of the director

- 54 applied. 55 applied. 56 applied. 57 applied. 58 applied. 59 applied. 60 applied.
- 61 applied. Every signal has `test`. `app.tabbar` has `overlay: true` and stays `utility`. `codex.hub` and `codex.entry` stay two templates.
- Note 1 (flags and type on each binding). Applied. All 1,600 bindings were tested, not a sample: each carries the type of its variable (for text, the kind as used on the page) and the flags of its variable less `AXIS_CHANGED`, which hold the flags of its axis. The field's `flags` are the union and its `type` is the type of its first binding. Two bindings carry one flag more than their variable, on purpose: `compat.door` · `tpl_type · circle` keeps `NOT_IN_STATION` (decisions.json `field_flags_keep`, dispute 3 A4: on that page the line is a literal in `CompatB1.jsx`:206). 30 bindings drawn at random were also read by eye: all 30 right.
- Note 2 (AXIS_CHANGED off the fields). Applied. No field and no binding carries it.
- Note 3 (a derived fact has no axis). Applied. `NONE` × 0 stays in the source and `shown_as` reads "no axis".
- Note 4 (`tpl_almanac · STAR · day`). Applied through ruling 57: `to_write` 5, and the note names 空亡, 文昌 and 红鸾 with the reason for each.
- Note 5 (`CONDITION.run_line`). Applied. It is dormant and on the found list.

## 3. The 26 `to_write` variables

Twelve were set against the station and the code, and all twelve hold:
`tpl_codex_tests · root` and `· allies` (2: `CODEX_TESTS` holds pass and fail). `tpl_depth · TEMPLATED · rescue` (4: officer, output, seal, wealth). `tpl_almanac · STAR · day` (5 keys). `tpl_almanac · TEMPLATED · head.lead` (36: a quiet period has no second half). `tpl_almanac · TEMPLATED · mark` (4: the decade mark never leads). `tpl_chapters · ENERGY · favours` (70: `RULING` gives Love to no god). `tpl_domains · domain_unruled` (5 keys). `tpl_stars · STAR · arriving` (18 by 3 forms, 54 keys). `tpl_year · lived.title.react` (11 keys). `code.CodexScreen.ref` (7: the Void entry returns null, `CodexScreen.jsx`:113). `code.AlmanacViews.CODEX_NOTE` (4 keys). `code.yearReactions.REACTION_ID` (13 classical names and `feeds_heavy`).

None is missing. Every text variable whose units are under count × forms × alternates and that has no `to_write` was read: in 18 of the 19 every member is written and it is a form or a shared sign that is sparse, and each has a `units_reason`. The other one, `tpl_depth · TEMPLATED · year_bond` (6 of 24), is dormant, so nobody writes for it.

## 4. Nothing regressed

`qa/diffmap.py` lists every change between the two maps. All are on the lists but these, and each of these is true:
1. `forms` on five code variables, a side effect of the new units rule: `code.dailyGuidance.RELATIONS` 7 to 8 (label, tone, three to do, three to avoid: 40 strings), `code.depthResolve.need_label` 1 to 4, `code.dayMetrics.labels` 1 to 2, `code.compatMetrics.labels` 1 to 2, `code.almanac.BOND_KIND` 1 to 2. Counts and units did not move.
2. `compat.door` · `Person tile: eyebrow`: type text.template to derived (its three bindings are derived facts). `guidance.domain.open` · `Measures: Weight cue` and `almanac.year.zodiac.months` · `Decade heading: year of the decade`: derived to metric (S8).
3. `compat.fit.open` and `compat.meas.open` · `Eyebrow: the two of you and the two elements`: the two bindings changed places, so the field's type is the type of its first binding.
4. `app.error`: tiers set to all three, as the builder says.
5. New keys only: `shown_as` on 348 variables, `units_reason` on 46, `alias_sets` on two axes, `lives_in_exists` on `image.persona_painting`.

No variable, page or obsolete row was added or removed. No axis, count, units, written, status, source path or page list of any variable changed beyond S2, S5, the `twin` key and the five flags of ruling 55 (9 variables and 12 fields gained `NEW_AXIS`). Four fields left the map (the question lines of ruling 59), which gives 1,042 fields and 1,600 bindings.

## 5. FLAGS.md and FOUND_ON_THE_WAY.md

- Section 1 has 11 classes. The new one, `GOD_DOMAIN_PERIOD_SIDE` × 60, is true: two of its three variables are whole (`GOD.decade_lines`, `tpl_almanac · GOD · favours`, 120 units each) and the month line is planned, 60 units.
- Section 2 names the five compounds of ruling 55 with the folder that holds each, and its table has the four that are `to_home`. True.
- The `to_write` table prints `[AXIS] × [Count] (n to write)` for the 26. True for the 12 sampled.
- The found list has 46 rows. The two new ones are true at their lines: `domainsResolve.js`:77 against `engine/almanac/index.js`:225, and the three tables of the element characters.

## Left to fix, small

R1. `code.almanac.RARITY`: `units` and `written` are 27. The table holds 25 phrases that are not empty (11 for a day, 7 for a month, 7 for a year, `engine/almanac/index.js`:47). Set both to 25, or give the reason for 27. It was in the first map too and I missed it. The count (LEAD_KIND × 12, 11 to write) is right.

R2. `tpl_domains · domain_waiting` and `· domain_waiting_headline`: the `to_write_note` says "Left out: one part of life". Ruling 57 asks for the name. It is Love (`DOMAINS_CONTENT.waiting` holds the other seven).

Scripts added in `work/2/qa/`: `recheck.py`, `diffmap.py`.
