# Check of B26 round 2 (S1, S2, S3), head 8b9cd52e on 182b0eec

Checker: an agent that built none of it. Checked 8 December in my own worktrees (scratchpad wtR2c, wtR2c0 at 182b0eec, wtR2cx for experiments), since removed. Ledger: `LEDGER.md`. My compare script: `words.mjs`.

## Verdict: PASS WITH NOTES

The words are right, nothing in the live app changed, no tool loses a word, and the lock holds for every md edit. One should fix: the lock covers only edits made in the md. A locked word edited by hand in the station JSON goes through with no message and `npm run check` stays green.

## Must fix

None.

## Should fix

1. **The lock has a back door through the JSON.** I changed `FAMILY/core.json` `candidates.fn_word` by hand ("your own energy" to "your own energy, checker").
   - `sync-md-to-station.mjs` exited 0 with no message. The twin, the by_variable page and the content file all took the new word.
   - `sync --check` exited 0, and so did the full `npm run check`.
   - The app still shows the code's words, so the content file now disagrees with the screen. Nothing says so until the R or J batch that switches the screen runs its own compare. `words.mjs` on that tree finds the 1 difference.
   - The copy check reads `source.also`, but it only judges words that the sync wrote from an md, and the lock now refuses every such word. So for these 32 variables the copy check never runs.
   - Mend: on every `npm run check`, judge each locked word against its code place. The S1 tables can be read exactly (FN_WORD, RELATIONS, GLOSS and the rest). The S2 and S3 expressions cannot, so name them as "cannot verify".
2. **The map records disagree on one flag.** S1 and S3 keep `NOT_IN_STATION` on records whose source is now the station, with a note saying the station holds the words. S2 drops the flag. Pick one rule for all 32.

## Notes

- **One locked edit holds back the whole md (the builder's weak point).** With a locked edit and an unlocked edit in GOD/bijian.md, neither synced. An unlocked edit in another md (tpl_domains) synced in the same run, and the run exited 1.
  - The held-back word stayed in the md and was not lost. It synced once I put the locked line back.
  - The sync's refusal says "nothing of this twin was written" but names only the locked word. The held-back word is named only by the twin tool step that runs after.
  - Acceptable: no word is lost and the file is named. Better: list the held-back words in the refusal.
  - A cosmetic flaw: a changed locked row is also reported as a "missing" line, and the twin tool reports it as "line 0".
- **`build-stars-content.mjs --adopt` still writes its fixed header.** On adopt, `sources` loses the earlier BRIEF path, and `construct`, `canonical_name` and `candidate_note` are reset to the tool's text. These are not reading words, and the `$provenance` rows keep the history. The chapters mend keeps an existing header; stars could do the same.
- **The plan's 33rd variable is not done.** `code.AlmanacYearB2.lock_whole_year` is still code-held. The year voice gate refused it (family "lock", slot {year}), and by the plan's own fallback it goes to tpl_almanac in S4. Its record says so.
- **Words still only in code that the map never counted** (the plan did not name them to move):
  - EnergyJourney's mark between two energies that are not the core ("{El} feeds {El2}"), and its core aria-label "{El} is your own energy".
  - The five RELATIONS tone tags (companion, expression and the others), which `consultantPayload.js:105` sends to the Mentor.
  - The GATE_SPAN age words ("birth to 15", "48 on") that fill `seat_meta`.
  - Outside the 32, the DomainsViews "parts" sentences and the stars Seeker lock line ("Every guest’s reading, and the guests your decades bring, open with Seeker.") have no map variable at all.
- **The "only S2 lacks a verifiable code place" point** (R2 summary) is real, but the lock makes it moot for md edits. See should fix 1.

## Evidence

1. **Words.**
   - `words.mjs` is my own script. It reads the code at 8b9cd52e: object literals sliced from the source, the exported tables imported, and each template's own expression sliced from its line and run with real values (chapters, gates, personas, years, counts, tiers). It compares the result with `unit()` filled with the same values.
   - Result: 339 checks over the 32 variables, and every one of the 270 units reached by at least one check, 0 differences.
   - The JSX and second copies are included: the JourneyStage v5Next claim, the DomainReadingCards seat head, both years locks, the JourneyStage back eyebrow.
   - A mutation test changed 3 station words in a scratch copy and was caught by 7 checks.
   - The content file: main's 7,610 units are all unchanged, 270 units are added in exactly 32 variables, each count equals the map's `units`, and `out_of_reach` is the same.
   - Every station JSON changed against 182b0eec is additions only (0 removed or changed paths): new `candidates` keys, `$provenance` rows, and `field_status.element_intro` on the 10 STEM files.
2. **Nothing missing.** The content counts equal the map's units for all 32 (sum 270), and no unit went unchecked. For the words left in code, see the notes.
3. **The tool mends.**
   - On wtR2cx, with synthetic handoffs (pass-through gate) I ran: chapters `--adopt`, `--polish --retire`, `--fix`; depth `--adopt` (twice on one day, with a "(2)" __ore row); stars `--adopt`; year `--adopt`; and the default and `--check` modes of all five tools.
   - My leaf-by-leaf compare found 0 reading words lost. Every replaced unit is in `__ore`, the S2 and S3 keys came through intact, and the only lost string was the stars `sources` path (see the notes).
   - The md sync with no edit wrote nothing.
4. **The lock.**
   - I edited one locked word per batch in its md: S1 GOD/bijian.md `gloss`, S2 tpl_depth.md `when.now`, S3 tpl_domains.md `claim.even`.
   - Each was refused with exit 1 and named depthResolve.js, depthResolve.js, and DomainsViews.jsx with its other files.
   - The station did not change, and the twin tool kept the typed md.
   - An unlocked edit synced.
   - The JSON back door is should fix 1.
   - All 270 words show read-only in 35 md files.
5. **The app.**
   - Under `Elementum_App/src`, only `content/reading-content.json` and `components/dev/dataVarMap.generated.json` changed. Both are generated, and no code file changed.
   - The live dist of 8b9cd52e is byte for byte 182b0eec's (334 files, `diff -rq` empty). No DevBar, data-devbar or dataVarMap in it.
   - The dev build (VITE_DEVTOOLS=1) is not byte for byte. Once the chunk hashes are put aside, the only differences are `assets/dataVarMap.generated-*.json`, the dev map data that holds the 32 changed records, and the `sw.js` precache revisions.
   - Gates on 8b9cd52e:
     - eslint: 0 errors, 91 warnings.
     - `npm run check`: exit 0, and git status was the same before and after.
     - The four map steps: wrote 0 / twins / wrote 0 / `--check` 0.
     - The content check: current, 7,880 units of 226 variables, 1.63 MB.
     - The build: exit 0, live and dev.
6. **Rebase.** The stack rebases onto origin/main a0159a27 cleanly (head 2d3711ad), and the result differs from 8b9cd52e only in 27 note files. On it, map `--check` 0, the content check is current and `sync --check` is 0.

## Re-check of the mends (head 24c63495 on origin/main dd8d1bcc)

**Verdict: PASS WITH NOTES.** Both should fixes are mended. No must fix. One note on the lock base.

- **Range-diff.** The seven commits checked above are unchanged (all `=`). The eighth commit, 24c63495, holds the mends. Between 182b0eec and dd8d1bcc, main changed only notes and BACKLOG.md.
- **Should fix 1, the JSON back door, is mended.** I edited three locked words by hand in the JSON: `FAMILY/core.json` fn_word (S1), `tpl_depth.json` when.now (S2) and `tpl_domains.json` claim.even (S3).
  - The sync exits 1, and the content file is not rebuilt: it is byte for byte the same as before.
  - `build-reading-content.mjs --check` exits 1, `sync --check` exits 1, and `npm run check` exits 1.
  - Each word is named with its variable and the code file that still shows it.
  - `lockBase.mjs --check` passes on the clean head: 270 words, a base on all 32 records.
- **The lock base, attacked.**
  - A garbage hash, one entry deleted, or the whole `lock_base` deleted: each is red on `lockBase --check`, the content check and map `--check`.
  - `lock_base` left on a record whose `source.also` names no code: the map fails ("a lock base with no lock").
  - `--write` will not write over a base that holds a different hash.
  - Note: two deliberate paths still get through.
    - Delete the record's `lock_base`, then run `lockBase.mjs --write <id>`. It records today's edited word as the base, and that word turns green.
    - Write by hand the sha256 of the new word into the base. That also passes.
    - Both take a deliberate change to variables.json that shows in the diff. A small mend: `--write` refuses when a station word differs from the content file's unit, since the content file is never rebuilt while there is drift.
- **Should fix 2 is mended.** NOT_IN_STATION is on none of the 32 records. It stays only on lock_whole_year, which is still held in code.
- **The stars `--adopt` header is mended.**
  - The header fields, every `sources` path and the key order are kept, and the provenance row names the handoff.
  - 0 reading words lost. Every replaced unit is in `__ore`, and star_where and years_lock are intact.
- **The "For the J batches" list** in work/24/R2/SUMMARY.md names every word I found only in code, plus one more ("Its full reading opens with Seeker.").
- **words.mjs:** 339 checks over the 32 variables, every one of the 270 units reached, 0 differences.
- **Gates on 24c63495.**
  - eslint: 0 errors, 91 warnings.
  - The four map steps: wrote 0 / twins exit 0 / wrote 0 / `--check` 0.
  - The content check: current, 7,880 units of 226 variables.
  - `npm run check`: exit 0, writing nothing.
  - The build: exit 0.
- **The app.** The live dist is byte for byte dd8d1bcc's (334 files, `diff -rq` empty), with no DevBar, data-devbar or dataVarMap. Under src, only the two generated files changed (reading-content.json and the dev map data).
- **Rebase.** The stack rebases cleanly onto the current origin/main b063479b.
