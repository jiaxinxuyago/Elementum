# Check of B32, head f3ed3566 on 705df19e

Checker: an agent that built none of it. Checked 9 December 2026 in four worktrees of my own in the scratchpad, since removed: wtB32c (the head, builds, gates, guard tests), wtB32c0 (705df19e, the base builds), wtB32cx (experiments), wtB32cr (the rebase). Ledger: `LEDGER.md`. Scripts: `scripts/`. Outputs: `out/`.

I formed my view from the code and the tools first and read the builder's notes in `work/27/` after.

## Result: PASS WITH NOTES

- No reading word changed or was added. The content file is byte for byte main's. The live dist is byte for byte main's.
- All 328 keys are there, hold null, sit at the address of their row, and none collides. The three totals agree at 537, counted by me.
- A row filled from the md lands at its key, leaves the list, is counted, and stays out of the content file while its variable is planned. Made live, its words enter at the right address and nothing else changes. Made planned again, the file is main's to the byte.
- The content tool leaves out exactly the 11 planned variables. An unknown status is refused by the loader.
- No tool mode loses a key, empty or filled. The B30 guards hold on null keys.
- No must fix. Three should fix, all small.

## Must fix

None.

## Should fix

### 1. A word put into a null key by hand in the JSON leaves the counts wrong, and every check stays green

I set `candidates.edge_latent` of `ELEMENT_GOD/土_七杀.json` to a word by hand, not through the md.

- `sync --check` is red at first (the md has an empty cell, the JSON a word). Good.
- One run of the sync turns everything green: `sync --check`, map `--check` and content `--check` all exit 0.
- After it the row is still in `__to_write`, the record still says written 0 of 50, and the three totals still say 537 while 536 lines are left to write. Only the recount warns ("behind"), and a recount warning never fails a check.
- The md twin does tell the owner: the word shows as a row, and a read-only row says the key already holds a value.
- B30 treats a JSON edit as a fair edit, so this is a road someone can take. Mend: when the key of a row marked to write holds a word, the sync finishes the act (the row leaves, the count rises, a provenance row says it was written in the JSON), or `sync --check` fails and names the row.

### 2. A live variable set to planned by mistake is no longer stopped by the map

Before B32 the map failed on "planned and written". B32 had to lift that rule. I set `code.CompatB1.TIE` (live, 10 units in the content file) to planned.

- A slip in the word is safe: "plannd", "Planned" and no status at all fail the loader ("variable status"), and every tool stops.
- The valid word planned passes the map. Content `--check` is red and names each of the 10 units as "in the file, not in the station", so `npm run check` is red. That is the guard today.
- Its message says to run the content tool. That run drops the 10 units and says only "10 written lines of planned variables left out".
- Mend: the content tool refuses to write, and names the variable, when a variable that is in the content file today would leave it because its status is planned. Or it asks for a flag to do so.

### 3. Say in the README what making a planned variable live takes

The two READMEs say a planned variable's words reach the app "when the status of the variable in the map becomes live". My flips show it is more than one word:

- `written` must equal `units` for live. With some lines written the status is partial. Live with 1 of 50 written fails the loader.
- The variable needs a page. `MEASURES.day_ask` and `MEASURES.pair_ask` have none, and the loader refuses both ("a live or partial variable has no page and no surface").
- On a new axis whose last planned variable it is, the tier of the axis in `axes.json` must change to to_home in the same edit ("tier differs from what the variables give"). Seven axes are in that case. The twin tool then moves the cards of those axes out of `1_TO_WRITE`. The station files stay where they are.
- The builder's SUMMARY says this. `Reading/Database/datamap/README.md` and `templates/README.md` do not.

## Notes

- **"Nothing else" in the station files.** Besides the 328 null keys and the 328 `key` fields on their rows, each key family has a provenance row (64 rows, batch B32). They are notes, not reading words, and each says no word was written.
- **A planned variable fully written stays planned.** The sync changes only `written` in `variables.json`.
- **A key taken out by hand, or a row's key pointed at a key that holds a word:** the row turns read-only and says why. No word is written over.
- **The md twin's paragraph** under "To write" still says "The others wait for a place in the station", and no row waits now. The builder notes it.
- **`MEASURES.function_line`:** its 75 drafts stay under `retired_gloss`, keyed in another order than the new keys. The builder notes it.

## Evidence

### 1. No word changed or added

- Station JSON against 705df19e, leaf by leaf (`scripts/station_diff.mjs`): 62 files. 328 null leaves added under `candidates`. 328 `key` fields added to rows of `__to_write`. 64 provenance rows. Four empty `candidates` objects filled. 0 leaves changed, no other leaf removed or added.
- `reading-content.json`: byte for byte 705df19e's.
- Builds (`out/builds.txt`): live and dev of both trees, all four exit 0. Live: 334 files, `diff -rq` empty, no DevBar, data-devbar or dataVarMap. Dev, chunk hashes put aside: only the dev map data and `sw.js` differ. In the dev map data 11 records differ, the 11 planned ones.
- Under `Elementum_App/src` only the dev map copy changed.

### 2. The keys and the totals

- Rows marked to write (`scripts/rows.mjs`): 537 in 63 station files, on the base and on the head. On the head 328 name a key and every key holds null. 209 are the year rows, as before.
- The 328 belong to 11 planned variables: 50, 75, 5, 30, 3, 9, 7, 21, 60, 34, 34.
- Three totals, counted by me: station rows 537, empty slots of the text templates 537, to_write in the templates' numbers of the map 537. They agree variable by variable. 537 rows "to write" in the md twins.
- Collisions: none of the 11 key families was in `candidates` on the base. No two rows name one key. Each family is claimed by one record. The recount gives no warning.
- Addresses: with all 328 filled, the templates give 328 pointers on 328 distinct cells, each on the member, part or alternate its row names. With the nine variables that have a page made live, 316 words are in the content file, each at the address its row names, 0 wrong, 0 with no member.
- Patterns: a registry key in each ELEMENT_GOD and FUNCTION_METRICS file, a key in each card file of `00_NEW_AXES`, and three keys of `tpl_almanac.json` beside `units`, which the almanac tool copies whole.

### 3. Filling from the md (`out/sync_one.txt`, `sync_ten.txt`, `sync_all.txt`)

- One row (ELEMENT_GOD): the word at its key, the row gone, a provenance row "the owner, in the md twin", the three totals 536, the record planned with written 1 of 50, the content file byte for byte. The sync says the word stays out of the content file.
- One row of each of the ten other patterns, one sync: the same for each. Totals 526.
- Flip with one line each: live is refused (1 of 50). Partial: 9 units added at their addresses, the base's 8,710 unchanged. Back: byte for byte.
- All 328 in one sync: 328 at their keys, 328 rows gone, 328 provenance rows, totals 209, every record planned with written equal to units, the content file byte for byte ("328 written lines of planned variables left out"). Map, content, md and lock checks all exit 0.
- Flip with all written: `ELEMENT_GOD.edge_latent` alone to live adds its 50 units. The nine with a page, with the seven tiers set: 316 added, 12 left out (the two with no page), the base's units unchanged. Back to planned with `axes.json` put back: byte for byte main's.
- Refused (`out/guards.txt`): a row added by hand for a sign not due, a line typed into a row marked not_due, into a row marked unreachable, and into the read-only list.

### 4. The content tool's rule

- On the head the file is main's to the byte, so the dormant and partial variables in it are unchanged.
- It leaves out by the status planned only. The loader refuses any status it does not know. See should fix 2 for the valid word on the wrong variable.

### 5. Tools and guards

- `out/tools_null.txt` and `out/tools_filled.txt`: 25 runs each, on the null keys and on all 328 filled. almanac `--adopt` (the real handoff), default and `--check`, chapters, depth, stars and year `--adopt`, default and `--check` of the five, dm-pools, push-copy, the export check, the twin tool, the map tool, the content tool, the md sync with no edit, the lock check. All exit 0, 0 strings lost, the 328 keys as before in every run.
- Guards on null keys (`out/guards.txt`):
  - null is not read as an edit: the sync with nothing typed writes nothing.
  - An emptied cell is never synced over a word: "a word is never removed through the md". Also for a line just written from a row marked to write.
  - A clash (the row typed in the md and the key set in the JSON) stops and keeps both.
  - The sync base deleted with a row typed: shown as a clash, nothing written, the md line kept. With nothing typed: the base is rebuilt.
  - A draft typed in a placeholder template is kept and stays out of the content file.
  - Only spaces typed: nothing written.

### 6. Gates and rebase

- Gates on f3ed3566 (`out/gates.txt`), the tree status empty at every step: eslint 0 errors and 91 warnings. The four map steps: wrote 0, twins exit 0, wrote 0, `--check` 0. Content check current (8,710 units of 282 variables). md check 0 (284 twins). Lock check 1,100 words. `npm run check` exit 0. Both builds exit 0.
- origin/main is 9822f395 (notes only past 705df19e). The four commits rebase cleanly (head 78bdd259 in my scratch worktree) and differ from f3ed3566 in notes only. On it the map, content, md and lock checks exit 0.
