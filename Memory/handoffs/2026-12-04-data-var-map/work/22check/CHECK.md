# B30 check: edit the md, sync to the station JSON (owner Q37)

Checked: 13461e7c, 0940d9d3, 36afe2e0 on 59773b90 (origin/main today), in a worktree of my own, on scratch copies only. View formed from the code first, then the builder's work/22 notes read.

## Verdict: FAIL

The sync itself is careful and right in the main paths. Three paths lose words the owner typed with no message. The brief names that as the danger above all, so the item cannot pass until they are closed.

## Must fix

M1. A stale sync base silently overwrites a word the owner typed.
The sync writes the station JSON but never the sync base. Only the twin tool writes the base, and it writes nothing when any twin or view is held. A held run is normal: a clash anywhere, or a hand-edited by_variable page. After such a run the base still holds the old word, so an owner who types the old word back (a revert) is read as "md behind" and the next run writes over it.
Repro: md edit jia gifts[0].phrase "Quick to start" to "Quick to begin", plus a clash on TG_PATTERN/shishen_zhi_sha name_zh. Sync: jia written, twin tool held. The owner types "Quick to start" back into jia.md. `--dry` lists 0 words to write. `--keep md TG_PATTERN/shishen_zhi_sha.md name_zh` then settles the clash, exits 0, and jia.md line 30 reads "Quick to begin" again. Nothing printed, `--check` green. The same root makes a JSON put back by hand (git checkout of jia.json) get the md word again on the next sync (said, not silent).
Fix: the sync writes the base entry of each twin it wrote (or the twin tool writes the base and every twin not held, and holds only the held ones).

M2. A by_variable/md page is judged only when its seal line is the last line.
- A note appended after the seal (`printf '\nMy note: keep this.\n' >> by_variable/md/gifts.md`): `--check` green, the twin tool exits 0, the note is gone, git status clean.
- A word changed on the page and the seal line removed: same, the change is gone with no message.
The director's rule: a hand edit on a by_variable page is never lost silently. Fix: every page the tool writes carries a seal, so a page with no valid seal, or with text after it, is a page changed by hand and is held.

M3. Files a tool did not write are deleted or overwritten silently in the trees the owner now edits.
`build-template-twins.mjs` removes by_axis/md, by_variable/json and by_variable/md whole and writes them again. Tested, each lost with exit 0 and `--check` green:
- a new file `by_axis/md/STEM/jia_draft.md` (the owner's draft): deleted by the next sync.
- a note appended to `by_axis/md/STEM/README.md`, `by_axis/md/STEM/00_ORE_FILES.md`, `by_variable/00_INDEX.md`: overwritten.
- a hand edit of `by_variable/json/gifts.json` (a by_variable page): overwritten.
The removal was on main too, but by_axis/md is now the edit surface, so it is a live loss path. Fix: hold, or move to `_archive/md_restored/`, any file in these trees that is not what a tool last wrote.

## Should fix

S1. A clash the `--keep` flags cannot settle. When the JSON removed a key and the md edited its word (state "no word"), `--keep md` and `--keep json` both do nothing and the sync repeats the same advice. Only `--restore` gets out. Tested on jia `pinyin_display`. Say so in the message, or let `--keep md` put the word back at its key.

S2. Item 8, a word whose app copy lives in code. The sync prints one generic sentence on every run, edits or not, and never names the synced words that have a copy in code. Its claim that `npm run check` "names each copy that now differs from the station and the tool that writes it" is not true:
- the check is a chain of `&&`, so it stops at the first failure: after a jia gifts + inscription sync it fails on `dmPools.js is stale` and never reaches the inscription copy in archetypeSource.js.
- `export-reading-templates --check` names the station key (`OWED STEM/jia.json :: archetype_name`) and no tool.
- STEM.archetype_name has copies in WelcomeScreen.jsx WELCOME_PLATES and UpgradeModal.jsx ARCHETYPE_NAMES (audit.json: checked_by_check false). Nothing names them.
Fix: the sync names each synced word whose variable is class B in work/18/audit.json, with the file of each copy, and says `npm run check` stays red until the director writes it.

S3. README (Reading/Database/templates/README.md) is short and mostly true. Untrue or missing: step 6 for the case in S1, step 8 for the cases in M2, and nothing says that after an edit of a word copied in code `npm run check` stays red until the director writes the copy.

S4. Settings shown as editable words. `gifts[n].door`, `gifts[n].face`, `gifts[n].echo_of` (a pointer) and TG_PATTERN `trigger_gods[i][j]` (read by engine/depth/pairings.js) are editable rows. The README tells the owner a setting is read-only. Mark these rows read-only, or say in the README which rows are settings.

## Notes

N1. `--keep json` prints the md word and keeps no copy. `--restore` keeps one. Keep the dropped md word in `_archive/md_restored/` too.
N2. An md editor that reformats the table (`| --- | --- |`) makes the whole twin refused. Safe, but an editor such as Typora would trip it on each save.
N3. No 00_ folder station has an editable word today (6 twins, every row a read-only to-write row). Item 1 for a 00_ station could only be checked as a refusal (passed).
N4. A word with a line break shows in by_variable/md/inscription.md with a space (the view's escaping). The twin shows `<br>`, the JSON and content file `\n`.
N5. Twin header `# 甲 — The Oak` keeps an em dash from main's generator.

## What passed (evidence: commands run in the worktree)

1. Edits in four twins, one sync: name_zh 食神制杀 to 食神制煞 (Chinese), jia inscription with a `<br>` (multi-line), jia gifts[0].phrase (list item), tpl_almanac `units["GOD bijian · favours.day.Family.heavy"]` with `\|` and backticks. Each reached its JSON key, the content file, the by_variable pages (gifts.md, name_zh.md, tpl_almanac.GOD.favours.md) and the Ore section of its twin. Old words under `candidates.__ore.retired_2026-12-07_md_edit[<key>]`, a `$provenance` row each, three `retired_ore` rows in obsolete.json. git diff of each station JSON shows only the changed lines, indent and key order kept.
2. A full sync with no edits: exit 0, git status empty.
3. Clash on gifts[0].phrase (md and JSON both changed) with a clean edit of gifts[1].phrase in the same twin: the clean edit written, nothing written for the clash, both words shown. `--keep md`: md word in, JSON word in `__ore`, check green. `--keep json`: JSON word back in the md, check green.
4. Twin tool with three unsynced twins: exit 1, names each word, writes nothing. The map tool does not write twins. `--restore` kept `_archive/md_restored/2026-12-07/by_axis/md/STEM/jia.md` with the typed word, then wrote the twin. A by_variable page with a changed word line: twin tool exit 1 and nothing written, map tool exit 1 and the page left, sync `--check` exit 1 (map `--check` stays green, the page is not compared there).
5. Eight read-only edits (header, a key renamed, a row removed, a row added, the separator line, an unescaped pipe, an Ore row, a To write row) with a word edit in one of them: all refused, lines named, no byte of by_axis/md or any JSON changed.
6. Fill: `units["animal.戊申.clash.year"]` typed and synced. In the station at its key, row out of `__to_write`, `$provenance` "written_by: the owner, in the md twin", `per_next_sign_written: 1` after `per_next_sign`, sign due 戊申 92 to 91 units, "In all 184 units" to 183, the template's empty slots 25 to 24, content file 7610 to 7611 units, map `--check` and md check green. A member row (`lived.world.丙午.asks`): `written` 10 to 11 and `member_due_next_written: 1`. A second run counts nothing twice. 209 rows marked to write, 328 read-only, all with the reason. A line typed into a read-only to-write row (day_measures `drive`) is refused and kept in the md.
7. `npm run check` with one unsynced md word: exit 1 at the md check, names the twin, line, key and both words, and says to run the sync.
10. Gates at 36afe2e0: the four map steps exit 0 and write 0, content check current, md check green, `npm run check` exit 0 and writes nothing (git status empty), eslint 0 errors and 91 warnings, `npm run build` exit 0, live dist (no VITE_DEVTOOLS) `diff -r` identical to the 59773b90 build, no DevBar, data-devbar or dataVarMap in it. origin/main is 59773b90, the base of the three commits: they sit on it with nothing to rebase.

Prose of the README, banners and messages: no em dash, semicolon, italic, hedge or banned word in text B30 adds.

## Re-check of the mends (8 December, 9a5e3c3e on cd2c9919)

Worktree of my own at 9a5e3c3e. `git range-diff 59773b90..36afe2e0 cd2c9919..17638959`: parts 1 to 3 are `=` (unchanged). Part 4 holds the mends.

### Verdict: FAIL

Every reproduction from the first check now keeps the word or the file and says so. Two new paths still lose a typed change with no message, and both start from a record file the owner deletes or edits. The rulings say that when in doubt a tool stops and names the file. Here it writes over.

### Must fix

R1. With `_written_files.json` deleted or one of its rows removed, a generated page that was changed by hand is written over with no message.
- Record deleted, a note appended to by_variable/md/gifts.md: `--check` exit 0 and says "every generated file is as a tool wrote it". The twin tool exits 0, the note is gone, git status is clean.
- The gifts.md row removed from the record, the same note: `--check` lists gifts.md as "not written by a tool (a note: no tool writes or removes it)". Then the twin tool exits 0 and writes over it.
Cause: `handChange` in tools/datamap/written.mjs treats a file the record does not name as "the tools' own". The same path also catches an owner's draft placed where a tool will later write a file (a new variable page). README steps 8 and 9 are not true in these cases.
Fix: when a file the tool would write is on disk, differs from the text the tool writes, and has no record row (or the record is missing), hold it and name it.

R2. With `_sync_base.json` deleted, the twin tool writes over a twin's read-only part changed by hand.
Repro: delete the base, change jia.md's header to "The Great Oak", append a note to yi.md. `--check` flags both twins. The sync refuses because the base is missing and tells the owner to run the twin tool. The twin tool then exits 0 and both edits are gone, with no message.
Cause: `compareTwin` judges read-only parts only when a base exists, and the twin tool does not check the twin md files against `_written_files.json`, even though their hashes are in it.
Fix: with no base, judge each twin against its row in `_written_files.json` and hold any twin that differs (a hand-edited version field in the base has the same effect as a missing base).

### Should fix

R3. The md check decides that a code copy holds a word if the word appears anywhere in the code file (`holds` in tools/datamap/codeCopies.mjs). When jia's archetype_name is set to "The Vine" (the name of 乙), the md check lists no copy, because the word is in all three files already. The sync names the three files correctly. `export-reading-templates --check` catches archetypeSource.js later in the chain, but WelcomeScreen.jsx and UpgradeModal.jsx are named by nothing. That makes README step 10 ("lists every copy") untrue in this case.

### Notes

- A twin the owner renames (jia.md to jia_mine.md, with an edit inside) is kept and named as "not written by a tool", and jia.md is written again. The edit is kept but not synced, and `--check` treats the renamed file only as a note. It would help to say that the file holds a twin's table.
- After `--keep md` on a removed key, the key comes back at the end of candidates, after `__ore`.
- A twin tool run writes 182 to 184 pivot pages twice (without, then with, the map block). The bytes end the same.
- `--restore` prints two of its kept paths with the full repo prefix and four without.

### Each first-check item, rerun

- M1: the same repro (jia gifts[0].phrase synced, a clash on shishen_zhi_sha name_zh holds the twin tool, the old word typed back). `--dry` now lists the revert. `--keep md` writes it ("Quick begin" goes to `__ore` as "gifts[0].phrase #2"), jia.md and jia.json both read "Quick to start". PASS.
- M2: a note after the end of by_variable/md/gifts.md, a hand edit in by_variable/json/gifts.json. Both held by the twin tool, the map tool and the sync, all exit 1, and a tar of Reading and src before and after shows no byte changed. `--restore` kept all six copies in `_archive/md_restored/2026-12-08/` and wrote the files again. PASS.
- M3: notes appended to by_axis/md/STEM/README.md, 00_ORE_FILES.md, by_variable/00_INDEX.md and corpus_review.html are held the same way. Owner drafts (by_axis/md/STEM/jia_draft.md, by_variable/my_notes.md) are left alone and named. PASS, except R1.
- S1: a key the JSON removed. `--keep md` puts it back with the md word. `--keep json` keeps the JSON, and the md word goes to `__ore` as "md: archetype_name" with a `$provenance` row (`md_word_to`). PASS.
- S2: the sync names each word that has a copy in code, with its files: archetype_name in archetypeSource.js, WelcomeScreen.jsx and UpgradeModal.jsx, inscription, and gifts[0].phrase in dmPools.js with its tool. `npm run check` now runs the md check second (after eslint) and lists all five copies. PASS, except R3.
- S3: the README is updated, with 11 steps. It is true except for steps 8, 9 and 10 in the R1 to R3 cases. It has no em dash and no semicolon.
- S4: door, face, echo_of, trigger_gods and pinyin_display show read-only. 7,819 words are editable. PASS.

### New attempts

- An edit made while a twin was held (a by_variable page changed by hand): jia gifts[0].phrase A to B synced, then B to C plus gifts[1] synced, then the page put back. Both old words are in `__ore` ("gifts[0].phrase", "gifts[0].phrase #2"), there are three `$provenance` rows, and the twin shows C. PASS.
- A deleted generated file (by_variable/md/gifts.md, renamed away): `--check` lists it as missing, and the sync writes it again. PASS.
- `_written_files.json` with one hash corrupted and the file untouched: the file is held. That is a false alarm, but safe. PASS. The record deleted or a row removed: see R1.
- 1,027 words edited at once across 21 station files (every editable row of STEM, GOD and tpl_almanac): one sync, exit 0, 15 s. Each word is in its JSON and in the content file. There are 1,027 `__ore` entries and 1,027 `$provenance` rows, and the sync names 1,027 code copies.

### Gates at 9a5e3c3e

- The four map steps exit 0 and the map tool writes 0. The content check is current and the md check is green.
- `npm run check` exits 0 and writes nothing. eslint shows 0 errors and 91 warnings.
- A full sync with no edits changes no byte.
- `npm run build` exits 0. The live dist (no VITE_DEVTOOLS) is byte-identical (`diff -r`) to the cd2c9919 build, and has no DevBar, data-devbar or dataVarMap.
- origin/main is now 2e461f8b, which adds only notes under work/22. `git merge-tree` with 9a5e3c3e is clean.

## Third check (8 December, a0f85a68 on 4a4d818b)

I checked in a fresh worktree of my own at a0f85a68. `git range-diff cd2c9919..9a5e3c3e 4a4d818b..fe3385ac` shows parts 1 to 4 unchanged (`=`). Part 5 holds the mends.

### Verdict: PASS WITH NOTES

No path I found loses a typed word or file. R1, R2 and R3 are closed. Every earlier reproduction and every fresh attack either keeps the change and names it, or settles it with a copy kept.

### R1, R2, R3 rerun

- **R1, the record deleted, with a note at the end of by_variable/md/gifts.md.** The md check exits 1 and names the missing record. The twin tool exits 1 and names gifts.md ("the record of written files is missing ... it may be a person's"). The map tool holds the page too, along with 181 pivots it cannot judge without the record (false alarms, but safe). The note survives. `--restore` keeps a copy and writes the record again.
- **R1, rows for gifts.md and by_axis/md/STEM/README.md removed from the record, with notes in both.** The md check lists both as "sit where a tool writes, with no row". The sync and the twin tool hold both. Both notes survive.
- **R2, the sync base deleted, with jia.md's header changed, a note added to yi.md and a word edited.** The sync refuses both read-only parts and shows the word as a clash. The twin tool holds both twins and exits 1. All three edits survive. `--keep md` then writes the word.
- **R3, jia archetype_name set to "The Vine", gifts[0].phrase set to "Takes the lesson", and inscription changed.** Each of these words also exists elsewhere in the cited files. The md check now lists all five copies as "does not hold": archetypeSource.js names the old value ("it holds \"The Oak\""), UpgradeModal.jsx and WelcomeScreen.jsx are judged at their entries, and dmPools.js goes through `build-dm-pools --check`.
- **False passes.** I edited all 4,304 words that have a copy in code at once. That gave 4,333 cited places, and every one came back "does not hold" (1,443) or "cannot verify" (2,890). None was judged "holds".

### Fresh attacks

- **Both record files deleted at once,** with a header edit, a word edit, a view note, an index note and a card note pending. Every tool exits 1. A tar taken before and after shows no byte of Reading or src changed, except that the map tool writes `_written_files.json` again from its own rows. Recovery works: `--keep md` writes the word, and `--restore` keeps 8 copies in `_archive/md_restored/2026-12-08/`. After that the md check and the map check are green.
- **Corrupt record files.** I made `_written_files.json` invalid JSON (read as missing) and corrupted jia's row in `_sync_base.json` (skeleton hash and one word hash). jia's header and word edits and gifts.md's note are all held and named. Nothing is lost.
- **A draft at a path a later run writes.** The owner wrote drafts at by_variable/md/zz_new.md and by_variable/json/zz_new.json, then a JSON change added the key `zz_new` to jia.json. The twin tool holds both drafts ("not in the record ... it may be a person's") and both survive.
- **An md edit while another commit changed the station JSON.** I made a real commit in the worktree, then edited the md. The md edit of another word (gifts[1]) is written. The same word changed on both sides (gifts[2]) is a clash, and `--keep md` settles it. The JSON-only change (gifts[3]) reaches the md. The check is green.
- **Earlier repros rerun.** For M1, the typed revert is synced. The `--keep json` md word goes to `__ore` as "md: name_zh". A row marked to write is filled: it reaches the content file, and "In all 184 units" drops to 183. The five read-only edits are refused, and the reformatted separator `| --- |` is now read as the same row. A full sync with no edits changes no byte.

### The builder's open point: "cannot verify" prints and does not fail

I accept it. Every place it cannot verify is still caught by the export check:
- In the mass edit, all 21 variables with "cannot verify" places (fn_reading, carry, adj_chips, edge, POSITION.domains, CONDITION.reading and others) also have rows that `export-reading-templates --check` reports as OWED.
- For a single word: one fn_reading line of 土_七杀 synced gives md check exit 0 with "cannot verify" for k2.js. Then export --check exits 1 with "OWED ELEMENT_GOD/土_七杀.json :: fn_reading", so `npm run check` stays red.
Should fix: the "cannot verify" line should say which check still covers the copy. If the audit ever lists a variable with an unverifiable copy that no other check covers, the md check should fail for it.

### Should fix

- **A wrong message after a key settled with no base.** With the sync base missing, `--keep md` writes the word, which adds an Ore row to the JSON. The sync and the twin tool then say the owner changed a read-only part ("missing: | `retired_..md_edit.gifts[1].phrase` |") and tell them to put the line back. The change came from the JSON, not the owner. Nothing is lost, and `--restore` is the way out, but the advice is wrong. A missing record also holds every page the JSON change touches (corpus_review.html, the by_variable inscription pages) until `--restore` is run.
- **A missing capital letter** in the copy line: `"The Vine". it holds "The Oak"`.

### Notes

- `--restore` writes everything held in one go. It keeps a whole copy of each file first, and the README says so.
- With no record, the map tool holds 181 to 184 pivots it cannot judge (false alarms). One `--restore` clears them.

### Gates at a0f85a68

- The four map steps exit 0 and write 0. The content check is current and the md check is green.
- `npm run check` exits 0 and writes nothing. eslint shows 0 errors and 91 warnings.
- `npm run build` exits 0. The live dist (no VITE_DEVTOOLS) is byte-identical (`diff -r`) to the 4a4d818b build, and has no DevBar, data-devbar or dataVarMap.
- origin/main is now 19131ce4, which only adds notes under work/22 and work/23. `git merge-tree` with a0f85a68 is clean.
