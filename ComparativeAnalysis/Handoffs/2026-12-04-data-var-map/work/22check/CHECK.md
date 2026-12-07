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
