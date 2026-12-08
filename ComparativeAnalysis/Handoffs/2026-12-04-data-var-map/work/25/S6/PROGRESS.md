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
