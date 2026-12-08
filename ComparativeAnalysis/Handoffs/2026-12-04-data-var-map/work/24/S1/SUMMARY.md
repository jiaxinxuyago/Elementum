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
