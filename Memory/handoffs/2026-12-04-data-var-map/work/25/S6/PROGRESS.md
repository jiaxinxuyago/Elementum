# S6 progress ledger

- Worktree: /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtS6, detached at origin/main 3937b929 (8 Dec). node_modules linked.
- Step 0: reading the brief, rules, plan, audit, round 2 summaries.
- Step 1 (read): no variable on main has its source in a 00_ folder yet. recount.mjs readStation skips 00_ folders and parsePlace takes only `<FOLDER>/<file>.json` with FOLDER [A-Z_]+. So S6 must teach the map tools a station file beside a card (shape `card`): recount.mjs (readStation, parsePlace, claims, linesOfVariable, the count, unclaimed keys), templates.mjs (slot id). The content tool follows template pointers by path, so it needs no change.
- Design (keys, one key a variable):
  codex.json: entries{member:{title,hanzi,def,body[2]}}, ref{member: line | {forms}}, almanac_note{member}
  stars.json: gloss{id}, name{id:{en,zh}}
  life_stages.json: name_en{hanzi}
  day_measures.json / pair_measures.json: facts{member:{frame}}, labels{member:{label, ends[2]?}}
  thread_stands.json: where{member}; lifts.json: word{member}; ties.json: tie{member:{word,verb}}; levels.json: stand{n:{trait,style}}
- Step 2 (done): recount.mjs and templates.mjs taught the card shape (map run on main's source: wrote 0, a no-op). scripts/codeRead.mjs (acorn syntax tree), scripts/spec.mjs (the words of the 14 variables from code), scripts/write-station.mjs wrote the 9 station files (7 new, day/pair measures merged, __to_write kept).
- Next: switch the 14 records in variables.json (scripts/switch-records.py), then twins, map steps, content, lock base.
- Step 3 (done, local commit in wtS6): 14 records switched (scripts/switch-records.mjs), pair labels 11 units (each thread has its own ends), lock base 244 words, map steps wrote 0, --check 0, recount no warning, content 8,124 units of 240 variables (main 7,880 of 226), --check current.
- Next: proof script (scripts/proof.mjs), tool modes on scratch copies, gates, dist compare, SUMMARY.
- Step 4 (done): scripts/proof.mjs PASS (scripts/proof.out.txt): 244 of 244 units equal the code (155 tables, 34 day frames over 254 sentences, 35 pair frames over 1,905 sentences, 10 Codex forms over 7,680 ref() runs, 60 stand renders), main's 226 variables unchanged, app source = main but the content file and dev map copy.
- Step 5 (done): tools proof scripts/tools-proof/prove-tools.sh (out .txt) on 48bfb8d0: A every mode leaves the 9 files byte for byte; B locked md edits refused; C JSON hand edit refused by content tool and checks; D lock off two vars, md edits synced, only the edited words change, __to_write kept; E clash, --keep md, --keep json; F recount reads card __ore (new in 48bfb8d0). Live dist = main (logs/dist-diff.txt empty).
- Step 6 (done): rebased on 06e8d10a (notes only), head 27f5be7a. Gates on head: four map steps, content --check, lock check, npm run check exit 0 (eslint 0 errors, 91 warnings), build exit 0, live dist = main. Proof rerun PASS. SUMMARY.md written.
