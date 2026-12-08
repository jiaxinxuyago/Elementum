# B26 S1 summary: member axes FAMILY, ELEMENT, GOD keys, STEM element_intro

Builder of B26 batch S1, 8 December 2026. Worktree `scratchpad/wtS1` from origin/main fbedeb41. One local commit, not pushed: f849ca68. Ledger: `PROGRESS.md`. Scripts: `scripts/`.

## What is done

Twelve variables, 185 units, 75 station keys in 30 station files (5 FAMILY, 5 ELEMENT, 10 GOD, 10 STEM). The words were copied by `scripts/write-station.mjs` from the app code (`scripts/codeWords.mjs` imports the tables, or reads a table that is not exported from its source, never retyped). Each new key has a `$provenance` row naming the code table it came from.

| Variable | Station key | Units |
|---|---|---|
| code.journeyData.REL_HEAD_FALLBACK | FAMILY · rel_head_fallback | 5 |
| code.dailyGuidance.RELATIONS | FAMILY · day_relation (label, narrative, doThis[3], avoid[3]) | 40 |
| code.k2.K2_FUNCTIONS | FAMILY · function_label | 5 |
| code.EnergyJourney.RelationMark | FAMILY · relation_mark | 5 |
| code.chaptersResolve.FN_WORD | FAMILY · fn_word | 5 |
| code.depthResolve.FAMILY_NOUN | FAMILY · family_noun | 5 |
| code.journeyData.EL_HZ | ELEMENT · han | 5 |
| code.archetypeSchema.ELEMENTS | ELEMENT · name | 5 |
| code.dailyGuidance.ELEMENT_HOURS | ELEMENT · best_hours ([{time, line}] x3) | 30 |
| code.depthResolve.GLOSS | GOD · gloss | 10 |
| code.facesContent.PERSONA_READING | GOD · persona_reading (ledeTail, r[2], pull, x) | 50 |
| code.archetypeSource.STEM_CARD_DATA.elementIntro | STEM · element_intro (punch, expand) | 20 |

- The map records (`variables.json`, only these twelve): source is the station, the code copies the app still reads are listed under `source.also` with file, line and name (as `STEM.archetype_name` does). Ids unchanged.
- The md twins, the placeholder templates, the by_variable pages, the map outputs and `reading-content.json` were written by the tools.
- STEM element_intro equals `__ore.elementIntro` on all ten stems. The ore stays.

## Proof

- `proof-s1.out.txt` (`scripts/proof-s1.mjs`): 185 of 185 units read back with `unit()` equal the code words, every member and form, and the file holds no other unit of them. 194 of 194 variables of main's file deep-equal (7,610 units), `out_of_reach` equal. 8 of 8 fill-ins resolve to the words the code builds (the narrative with real elements, the relation mark, the head fallback).
- `gates.log`: eslint 0 errors (91 warnings, the baseline), `npm run check` exit 0, the four map steps (the third writes 0, `--check` exit 0), the recount: all 12 agree, 0 unclaimed, 0 stale citations. Content file 7,795 units of 206 variables, `--check` current. Live build byte for byte main's (`diff -r` empty: nothing imports the content file on main yet), no DevBar, data-devbar or dataVarMap.

## Choices to know

- RELATIONS: the narrative is a function in code. The station holds it rendered with the fill-ins `{dm}` and `{today}`, as `tools/voice-audit.mjs` renders it. The `tone` tag (companion, expression and so on) stays in code: the map counts 8 forms and tone is not one.
- RelationMark: the caption is built in JSX. The five members are the core caption "your own energy" and the four sentences with `{El}` for the element name, evaluated from the line of JSX itself. A mark between two energies that are not the core is not a FAMILY member and keeps its words in JSX.
- NOT_IN_STATION stays on the twelve, with a new note: the station holds the words and no code reads them yet. The 200 page bindings in `pages.json` carry the flag, and pages.json is not mine to edit. The R batches take it off when the screen reads the loader.
- ELEMENTS: the five names stay keys of the contract and the engine (Q35). The station holds the words.

## Not done, or weak

- Not rebased on L0: origin/main had not moved at the freeze. When L0 lands, rebase and rerun (the steps are in `PROGRESS.md`), and the dist compare becomes "all but the reading-content chunk".
- A gap for the director: `tools/datamap/codeCopies.mjs` names a code copy only for variables the B25 audit classes A or B. These twelve are C in `work/18/audit.json`, so an owner edit in one of their md twins passes `npm run check` while the app still shows the code word, until the R batch. The audit record (or the check) needs them as B.

## Round 2: the copy check covers the switched variables (coordinator, 8 December)

Commit 28fd4763 (on 11f5c7fb, rebased on origin/main 76fda922, notes only since fbedeb41). Not pushed.

- `tools/datamap/codeCopies.mjs` takes the code copies of a variable from its record in `variables.json` (`source.also`, a station source) and from the B25 audit (class A and B rows), one place judged once. Format of an entry of `source.also`: `<path under src>:<line> <TABLE>[[].<field>] (a note)`. S2 to S8 need only fill it.
- The exact-place rule of B30 stays and goes further: below the entry and its field the word's own steps under the variable's key are followed (`day_relation.doThis[1]` is item 2 of the field doThis), else "cannot verify". A member file's entry is found by the axis member and its other spellings (FAMILY root is also mind, resource, seal, feeds). A list of plain strings (ELEMENTS) takes the string as the entry. A template literal with fill-ins no longer derails the entry search.
- The two S1 records name their places in full: `K2_FUNCTIONS[].label`, `STEM_CARD_DATA[].identity.elementIntro`. The sync's message says "the audit or the map".

Proof:
- `copy-proof.out.txt`: two S1 words edited in their md twins (FAMILY/root.md fn_word, FAMILY/voice.md day_relation.doThis[1]) and synced. `npm run check` exits 1 and names `chaptersResolve.js (FN_WORD)` and `dailyGuidance.js (RELATIONS)`, each with the word it still holds. Control: the same edit with B30's module passes (exit 0), the gap. The edit was then reverted.
- `copies-regress.out.txt` (`scripts/copies-regress.mjs`, every word of every variable with a code copy, its own word and a changed word, B30's module against the new): exact judgements of a changed word rose from 405 to 3,408, "cannot verify" fell from 3,146 to 333. 0 judgements lost, 0 copies said to differ while they hold the word.
- Gates: eslint 0 errors (91 warnings), `npm run check` exit 0, the four map steps (the third writes 0), the content check current, the live build byte for byte main's.

Still "cannot verify" among the S1 words (named by the check, not counted as written): the RELATIONS narrative (a function in code), RelationMark (built in JSX), ELEMENT_HOURS (a pair in code, a record in the station), and `STEM_ELEM` for the element names (keyed by stem).

## Later (R2 mends, 8 December)

NOT_IN_STATION is off the twelve records now. One rule for all 32 switched records, from the round 2 check: the words are in the station, and `source.also` with the lock and its `lock_base` says the app still reads code. See work/24/R2/SUMMARY.md.
