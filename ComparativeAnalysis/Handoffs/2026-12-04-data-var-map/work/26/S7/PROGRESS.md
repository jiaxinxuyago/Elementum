# S7 progress ledger (B26, 00_ station files, part 2)

Worktree: scratchpad/wtS7, made from 1482a04d (round 3 stack head). node_modules linked.
Notes: work/26/S7/. Scripts go to work/26/S7/scripts/.

- [x] Worktree made, notes folder made.
- [ ] Reading: rules, BACKLOG focus, PLAN, AUDIT rows, DESIGN, 20/SUMMARY, templates README, 24/R2 and 25/S6 summaries.
- [x] Reading done (8 Dec, about 23:00 UTC).
- Design (one key a variable, members spelled as axes.json spells them, each typed spelling a form, as S6):
  - STRUCTURE/structures.json: name{member:{zh,en}} 22 units (chartDepth.js STRUCTURE_NAME).
  - GATE/gates.json: gate{member:{name, chapter, chapter_short, chapter_word, life, age_span, age_span_dash, age_span_worded, age_span_head}} 36 units (map said 16: every spelling the code types is a form).
  - POLE/poles.json: pill{member:{word,button}} 6 units. energy_row{member: phrase, row:{over,under}} 5 units.
  - DOMAIN/domains.json: name{member} 8, own{member} 8.
  - STRUCTURE_STATUS/structure_status.json: label{member} 3.
  - SHOWN/shown.json: need_label{state:{word,figure}, rank:{first,second,third,need,support}, absent:{chart,known_gates}, frame} 14 units.
  - BOND/bonds.json: label{member:{verb,line,trio}} 13 units. sign_zh{member} 6 units.
- Problem found: need_label (rank words, absent lines, the frame) and energy_row (over, underneath) hold words the map counts that
  are keyed by no member of the axis. The template tool gives such a line the state out_of_reach ("no reader reaches it"), which
  is false for them. Plan: one small rule in tools/datamap/templates.mjs and load.mjs: a record names its "members_beside_axis"
  (word: why). A line whose key starts with that word sits on that member, reachable. Prove it writes 0 on the stack first.
- Not counted by the map, for the J batches (do not move): depthResolve.js:54 GATE_LIFE (draft words), DomainsViews.jsx:24 KEY,
  positions.js:13 GATE_ZH, BlueprintFigures.jsx:24 CAP, BlueprintFigures.jsx:26 TIE_WORD.
- [x] Tool rule added in wtS7 (not committed yet): templates.mjs (members_beside_axis: a line whose key starts with a word the
  record names sits on that member, in reach) and load.mjs (the field's shape, and units above the product allowed with it).
  Map tool on the stack with the rule: wrote 0, unchanged 1419 (a no-op for every other variable).
- Next: scripts/spec.mjs (read the words from code by syntax tree, codeRead.mjs copied from S6), write-station.mjs, switch-records.mjs.
- [x] scripts/spec.mjs reads 121 units from the code by syntax tree (spec.out.json). write-station.mjs wrote 7 new station files.
  switch-records.mjs switched the 10 records (source.also 45 places, NOT_IN_STATION off, members_beside_axis on need_label and energy_row).
- [x] lockBase --write: 121 words of 10 variables. Map steps: map exit 0, twins exit 0 (7 new md twins), map again wrote 0, --check exit 0.
  Content file: 8,524 units of 272 variables (stack 8,403 of 262), --check current, lock check 914 words as moved.
- [x] Two local commits in wtS7 (tools rule, then the station words). Not pushed.
- Next: scripts/proof.mjs (unit() against the code by a route of its own), tools proof on a scratch copy, gates, build and dist compare, SUMMARY.
- (rebuilt) Found by the proof: a punishment of three branches can join four gates ("Hour, Month, Day and Year punish each other"): the
  station frame is right ({middle} takes one or two gates), the notes now say three or four gates. The rank word "need" (a fourth
  first-rank need) can never be met: the season table asks for at most 3. It is in the station, and the map names it out of reach
  (written_unreachable_cells). The tool rule honours that list for a member beside the axis.
- [x] scripts/build.sh (from the tools commit to the built batch) and scripts/steps.sh (the deterministic steps, for after a rebase).
- [x] scripts/proof.mjs PASS on the built tree (proof.out.txt): 121 of 121 units equal the code. 122 table checks, 76,064 checks on
  lines the code built: pillOf run, 2,250 energy rows rendered by React from the exact JSX, resolveBlueprint on 6,000 invented charts
  (10,345 need labels, 13,455 bond labels, 136 three-branch punishments, 14 over four gates), 1,500 season figures and 3,454 tie
  signs rendered by React. Base 1482a04d: 8,403 units of 262 variables unchanged. Now 8,524 of 272.
- [x] Two local commits in wtS7: tools rule (amended), then the station words. Hashes in git log. Not pushed.
- Next: planted break, tools proof on a scratch copy (every mode of twin tool, map tool, content tool, sync, lock), eslint, npm run check, build, dist compare, SUMMARY.
- [x] Tools proof scripts/tools-proof/prove-tools.sh (out prove-tools.out.txt) on scratch worktrees of caa32a16 (tools) and b0cd8bc6 (S7):
  0 the tool rule alone writes 0 on the stack. A every mode of twin tool, map tool, content tool, sync, lockBase leaves the 7 files
  byte for byte. B locked md edits (gate name, a rank word beside the axis) refused. C JSON hand edit (trio line) refused by the
  content tool and the checks. D lock off need_label and OWN: md edits synced, only the edited words change (rank.first, absent.chart,
  own.Wealth), old words to __ore, content follows. E clash, --keep md, --keep json. F recount: no warning, two retired sets claimed.
  G guards: a beside word that is an axis member fails the map, an empty list fails the map, no list gives 14 units with no member
  and the content check fails.
- Running in the background: npm run check in wtS7 (logs/npm-check.log), prove-generators.sh (30 generator modes).
- Not counted by the map, for the J batches: depthResolve.js:54 GATE_LIFE (draft words), DomainsViews.jsx:24 KEY (childhood, working prime,
  home years, late life), positions.js:13 GATE_ZH, BlueprintFigures.jsx:24 CAP, BlueprintFigures.jsx:26 TIE_WORD, the regex
  /Early|Rising|Home|Late/ at GuidanceHub.jsx:40, ChaptersViews.jsx:145 and :208 (reads the chapter word out of a chapter name).
- Next: planted break, datamap README line for members_beside_axis, eslint count, build and dist compare, SUMMARY.
- [x] First gates on b0cd8bc6 (before the mend below): npm run check exit 0 (eslint 0 errors, 91 warnings), 31 generator runs leave the 7 files the
  same, planted break fails the proof (139 problems), live dist = main's 434b3ee6 byte for byte (334 files, diff empty).
- The round 3 check (work/25check/CHECK.md, read after it was written) binds: every code place of a word under source.also. scripts/scan-places.mjs
  searches every src line. Found and mended (rebuilt from the tools commit caa32a16, deterministic):
  - pillOf: the role words are typed on 48 lines of 10 files, not 4. All listed now (spec.mjs finds them by syntax tree).
  - GATES: depthResolve.js:54 GATE_LIFE holds two of the life words and two of its own: a tenth form life_draft (40 units). The
    regular expression /Early|Rising|Home|Late/ at GuidanceHub.jsx:40, ChaptersViews.jsx:145 and :208 listed.
  - DOMAIN_TAXONOMY: EnergyJourney.jsx:137 ALL listed (the list a page prints from).
  - Now 125 units, 87 code places, lock base 125 words. Content 8,528 units of 272 variables.
- [x] New head 1ab5853a (tools caa32a16, words 29473758, README 1ab5853a). proof.mjs PASS (125 of 125, 129 table checks, 76,064 run checks),
  scan-places.mjs exit 0 (35 lines outside source.also, each with its reason, 0 not expected), hand-kept.mjs PASS (exactly 10 records, 75 files).
- Running in the background on 1ab5853a: prove-tools.sh and prove-generators.sh again, npm run check, dist compare.
- Then: planted break again, SUMMARY.md.
- [x] Final gates on 1ab5853a: prove-tools.sh and prove-generators.sh rerun (same results), npm run check exit 0 (eslint 0 errors, 91 warnings),
  live dist = main's 434b3ee6 byte for byte, planted break fails the proof (139 problems), steps.sh all exit 0, worktree clean.
- [x] SUMMARY.md written. Round 3 is not on main yet (origin/main 434b3ee6, notes only): no rebase done. Not pushed.
