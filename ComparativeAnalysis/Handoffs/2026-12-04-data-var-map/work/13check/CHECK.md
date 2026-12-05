PASS WITH NOTES

# B11 buddy check: local commit 3b1b855 (parent b59139d)

Checked on 2026-12-05 in my own worktrees (`$S/wtP` at 3b1b855, `$S/wtP0` at b59139d, node_modules linked), both removed at the end. `$S/wtN`, `$S/wtM` and `/home/user/elementum` were not touched (apart from this file). My scripts are in `$S/ck13/` (rows.mjs, flags.mjs, tpl.mjs, links.mjs) with their logs. None of the builder's check scripts were reused.

No must-fix. The data is right: the 76 rows, the flags, the numbers and the move all check out against the source. What remains is wording in generated and hand-written text, one recorded deviation from the approved proposal, and REA_01's own metadata.

## What holds (evidence)

1. **REA_01 rows.** One START and one END mark for `rea01_named`, between the taxonomy table and "The ten archetypes". There are 5 groups in proposal order (16, 21, 30, 4, 5) and 76 rows. Every row's axis, order, count, name, parts and "where its content lives" is the same as the proposal's row, character for character. Each also agrees with `axes.json` (count, name, kind, `named_in`, not new, live) and with `variables.json` (the number of variables, and "where" re-derived by my own code from each variable's `source`). All 76 card links resolve. For the 72, the folder holds one template per variable. The 4 point to their station folder. `named_in` is on exactly these 76.
2. **Flags** (my own diff of the three source files against b59139d, every key):
   - 76 axes lost `NEW_AXIS`, all of them the base's `to_home` tier. On each one, only `flags`, `flag_note.NEW_AXIS` and `new_axis_tier` changed, with `named_in` in the tier's place and key order otherwise the same.
   - 147 variables lost the flag, each keyed by one of the 76. No variable on the 76 keeps it.
   - 461 bindings lost the flag, all on one of the 76. No binding of the 76 keeps it.
   - 364 fields lost the flag. On each, no binding still carries a remaining new axis.
   - 14 fields keep the flag with a shorter note. Each note now lists exactly the remaining new axes of its bindings (DAY_MEASURE, GOD_DOMAIN_PERIOD_SIDE, DAY_MEASURE_BAND, FAMILY_ENERGY_STATE, WORLD_YEAR, JIAZI, PAIR_MEASURE), and each removed segment was one of the 76.
   - No other key changed on any axis, variable, field, binding or page. `keys`, `fixed`, `aliases` and `folded_pages` are the same, and `obsolete.json` and `_recount.json` are untouched. The rest of the 25 new axes are unchanged. Their notes that say "part of X" now name named classes, which is fine.
   - `apply_b11.mjs --dry` on the commit: all 0.
3. **Numbers.** Counted from the source: `NEW_AXIS` covers 25 axes, 41 variables, 81 fields and 91 bindings (base: 101, 188, 445, 552), tiers 11, 0, 14. These match:
   - REA_03: the headline, the M1 opening, the M2 Totals row and "Flags, counted".
   - `00_AXES.md`: the state table sums to 133 (EXISTS 14, NAMED 76, 11, 0, 14, 7, 11), and section 2 has 76 rows, all NAMED.
   - Workbook: Totals C13 = 25, C15 = 0, C160 to C163 = 25, 41, 81, 91. The Flags sheet has 1,401 rows (base 2,085). The 684 fewer rows are exactly 76 + 147 + 461.
   - Dev bar copy: `totals.flags.NEW_AXIS` is 25, 41, 81, 91 with tiers 11, 0, 14. Only `flags` (76 axes, 147 variables) and `tier` (76) changed in it.
4. **Folders.**
   - `00_NEW_AXES/2_TO_HOME/` is gone in both json and md.
   - `00_NAMED/` holds 72 class folders and a README: 72 cards and 141 templates, and nothing else. The md side holds 73 cards.
   - All 141 moved templates differ from the base only in `axis.folder`, `seal` and `seal_parts` (3 lines each). None of them mentions the tier, the flag or `2_TO_HOME`.
   - The 6 templates of the 4 classes held in station folders are byte for byte the base's.
   - At git's default threshold, all 141 templates are renames. The 26 add/delete pairs are cards only.
   - Links: 0 broken in by_axis/json, by_variable/md, REA_01, REA_03, REA_03A or the two READMEs. The 718 broken links in by_axis/md are the same 718 as on the base.
5. **`00_NAMED` is skipped by every station walker.**
   - Twin tool: it copies the README and skips templates and subfolders, the same as for `00_NEW_AXES`.
   - Recount: it skips `00_` folders.
   - voice-audit: its output is identical on base and change.
   - export --check: exit 0.
   - qa-schema-static, qa-domains-gate and qa-seat-gate: they skip `.template.json` and pass in `npm run check`.
   - Prompt harness: `audit/pages.mjs --surface function` and `--surface stars` give identical output trees on base and change. `selftest.mjs runs/2026-09-21-comparison.json` and `validate-template.mjs out/T1.sonnet.json` give identical output on both (the latter exits 1 on both, for its sample's own reasons).
   - qa-data-var-map-engine: identical on both apart from run time.
   - No other tool under `Elementum_App/tools` or `ComparativeAnalysis/Prompts` lists the folders of `by_axis/json`. The dated Python one-offs under `Evaluations/beta1-content-audit-2026-11-30` were not run. They meet `00_NAMED` exactly as they already met `00_NEW_AXES`.
6. **Nothing that must not change did.**
   - No station JSON changed: every changed path under by_axis/json is a `*.template.json`, a README or a `00_` file.
   - Under `src`, only `components/dev/dataVarMap.generated.json` changed.
   - by_variable changed only in flag rows and notes.
   - The §4b table (header and 50 rows) and all of Part B of REA_03 are byte for byte the base's.
7. **A writer's words survive the move.** On the base I filled three templates of the 76: two slot values, plus a third file with a slot value and a hand-typed extra key. Then I ran the base sequence, checked out the commit's tools, REA_01 and READMEs, ran `apply_b11.mjs` and then the ordered sequence:
   - Both plain values were carried into the new files under `00_NAMED/`. The old files were kept and named, so the map exits 1 until a person removes them.
   - The file with the extra key was held and left as it was, with no new file written for it.
   - After I removed the old files and the extra key, as the printed cure says: map exit 0, twin, map "wrote 0", `--check` exit 0. All three values stand at the new place.
   - The git path (a 3-way merge of a filled base file with the commit's moved file, `git merge-file`) merges clean, with the value kept, for all three.
   - There are no filled values in any template on b59139d today, so the real landing meets none of this.
8. **Gates on the commit, all passed.**
   - Ordered sequence: map exit 0 ("wrote 0"), twin exit 0 with no file changed, map exit 0 ("wrote 0"), twin again with no change, `--check` exit 0.
   - `export-reading-templates.mjs --check`: exit 0.
   - `npx eslint .`: 91 warnings and 0 errors. The 5 changed tool files lint clean.
   - `npm run check`: exit 0, "No warning of the recount".
   - `npm run build -- --outDir $S/p-dist`: exit 0.
   - REA_03 is 397,293 bytes.
9. **Prose rules.** In all added Markdown and tool strings I found no em dash, no semicolon in prose, no italic, no fate, destiny, lucky, fortune or verdict, and no hedge word. The only hits ("You might notice") are an existing variable name that moved with its card.

## Findings

1. **Should fix. REA_03 M1 part 2 contradicts itself.** Where: `docs.mjs` flagsBlock part 2, written into REA_03 under "### 2. New axes that are written and need only a name and a home". Evidence: the part opens "None is left. ..." and then carries on with "One compound is new by ruling 55: its content is written and drawn ... `GOD·DOMAIN·PERIOD_SIDE × 60` is held in the folder `GOD` (it is in part 1, since a planned line is keyed by it)". That axis is `to_write`, so "its content is written and drawn" is false, and it sits under a part that has just said none is left. The paragraph comes from `held = newAxes.filter((a) => a.station_folder)`, which no longer finds any to-home compound. There is also a double blank line after "None is left". Cure: when no `to_home` axis is held, drop the paragraph or move the one line to part 1.
2. **Should fix. The `00_NEW_AXES/README.md` count is wrong.** Evidence: "The 72 classes the owner named in REA_01 on 2026-12-05 are no longer new." The owner named 76. 72 is the number of cards in `00_NAMED`. Where: `stationViews.mjs` newAxesReadme, which uses `named = isNamed && !stationHome`. Cure: "The 76 classes ... 72 have their cards in `00_NAMED/`, 4 in the README of the station folder that holds them."
3. **Should fix. The deviation from the approved text is not recorded.** The proposal's "What happens when the owner says yes", step 4, says the cards "sit beside the others, marked as named in REA_01". The build puts 72 of them in a new `by_axis/json/00_NAMED/<AXIS>/`. The reason given in SUMMARY.md is sound: a plain `by_axis/json/<AXIS>/` would read as a station folder to the twin tool, the recount, the export and REA_01's own rule. But this is a choice between two homes for a class, which is exactly what `datamap/JUDGEMENT_CALLS.md` records ("so the owner can overturn any of them"), and no row was added (the file still says 49). Step 2 of the proposal also says "no code changes", while the build changes five generator tools. The task's own wording says "no app code", and no app code changed, but the owner read "no code". Cure: add judgement call 50 (taken: `00_NAMED`; not taken: `by_axis/json/<AXIS>/`; reason) and say both points in the landing note to the owner.
4. **Should fix. REA_01's own frame was not updated for a change to its normative section.**
   - The Document Metadata still reads "Version 2.2 · 2026-09-21" and "owner-finalized 2026-07-30", though a table now sits inside "The taxonomy (NORMATIVE ...)". The builder left this knowingly.
   - The dated addendum still says "The taxonomy above is left as it was finalized: the owner rules which of these classes join it.", and the new sentence that follows says the owner named 76 in it. Its first lines also say the map "found classes of archetypes this document does not name".
   - Cure: bump the version (2.3 · 2026-12-05, 76 classes named under the taxonomy) and reword the addendum sentence in the past tense ("was left ... until 2026-12-05, when the owner named 76 ...").
5. **Should fix (low). Awkward zero counts in reader-facing totals.**
   - REA_03 headline: "25 in three tiers. 11 have content still to write, 0 are written and need only a name and a home, 14 are parts".
   - M1 opening: "0 are written and need only a name and a home".
   - `00_AXES.md` section 2: "0 still wait for a name".
   - Only two tiers hold an axis. Cure: drop the empty tier from the sentence when its count is 0, as was already done for the tier table of `00_NEW_AXES/README.md`.
6. **Note. The REA_01 intro is a little off.** "These classes have no station folder of their own, unless the row says the content sits inside one." The 4 held classes also have no folder of their own: their content sits inside a coarser one. A truer form: "... no station folder of their own. Four have their content inside a coarser station folder, and the row says which."
7. **Note. The rulings cited are hard to find.** "(rulings Q8 and Q26)" in REA_01, REA_03 M1, `datamap/README.md` and the `00_NAMED` README. These are owner answers in `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md`, not rulings in `01_AXIS_RULINGS.md`. A reader of REA_01 has no path to them. The README already cites "owner ruling Q1" the same way, so this follows existing style.
8. **Note. The authority now runs the other way.** The REA_01 rows are generated from `axes.json` inside the section that says "when they disagree, THIS table wins". A change to a name or count in `axes.json` now silently rewrites a normative row of REA_01. The intro says so ("so they stay true to the map"). This is for the owner to know. Each run also changes the hash line of two REA_01 blocks, which is the merge conflict the builder met with `wtM`.
9. **Note. "Named in REA_01" is shown only on the cards and in `00_AXES.md`.** REA_03 M3, the workbook (Axes, By axis) and the dev bar show the 76 as plain axes with no flag and no tier. The dev bar (app code, which this task may not change) still shows an empty fold "New axes: written, in need of a name and a home (0)". It needs a later pass.
10. **Note. Small staleness.**
    - `Reading/Database/README.md` says "`2_TO_HOME` (empty since 2026-12-05)". The folder no longer exists.
    - REA_03's flag definition row (`NEW_AXIS` ... "It must be created.") does not say that naming in REA_01 also takes the flag off. The `_generated.json` note does.
11. **Note. Landing on a main with filled templates stops for a person.** This is by design and has no effect today. If a writer had filled a slot in one of the 72's templates before this lands, the map tool carries the value to `00_NAMED/` but keeps the old file and exits 1, by the rule "never because the same words stand in another file". A person then removes the old file before the ordered sequence can pass. Removing files by hand leaves empty `2_TO_HOME/<AXIS>/` folders, which git ignores. b59139d holds no filled value, so the landing today is clean.

## What I did not get to

- I did not re-test the merge with the other builder's change (`$S/wtM`) or the stated cure for its 9 conflicting lines.
- I did not open the built app or the dev bar in a browser. The build exit code is the only evidence for it.
- I ran eslint on b59139d only as the 5 changed files, which lint clean. I did not re-run eslint on the whole base, so the claim that the base has the same 91 warnings is the builder's.
- I did not run the dated Python one-off scripts under `ComparativeAnalysis/Evaluations/`.
