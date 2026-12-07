# B30 design: edit the md, sync to the station JSON (owner Q37)

The owner's ruling, verbatim: "Edit md, sync to JSON (Recommended)". The station JSON stays the machine form and the classified database. The content file is built from it. The md is where the owner reads and now edits.

## 1. Which md files are editable

The 259 station twins under `Reading/Database/templates/by_axis/md/` are the edit surface: one md for one station JSON, at the same path, so each word has one place to be edited.

The 402 pages of `by_variable/md/` stay read-only. Each says so in its first lines and links every archetype row (a pivot) or its station rows (a record of a TEMPLATED family) to the twin where that word is edited.

Why read-only is safer and simpler:
- One word, one edit place. If a pivot were editable too, the same word would have two md copies, and two edits of it (one in the twin, one in the pivot) would be a clash inside the md alone, before the JSON is even read.
- A pivot is not a whole view of a word's file: it leaves out `__ore`, TEMPLATED and the header, and 311 of the 402 pages are map records whose station rows are only part of the page. A sync from them would need a second parser and a second address scheme.
- The pages are written by two tools (the twin tool and, for the map records and the map block, the map tool through `stationViews.mjs`), so a hold on them would have to live in both. As a plain generated view, like every card and index, a page is written over by the next run, and its first lines say so and point to the twin where each word is edited.

## 2. How a word carries its address

The station file is the md's own path (`by_axis/md/STEM/jia.md` is `by_axis/json/STEM/jia.json`), named in the md's first lines. The key is the first column of the words table the md already has, now in the spelling of the content tool and the templates: `manifesto`, `gifts[0].phrase`, `stem_keywords[2]`, `units["ENERGY action · day.even.a"]`. A dotted path is not enough: many unit keys hold dots and spaces.

The table "Reading words (editable)" has two columns, Key and Words. One row is one word:
- A list of plain words gets one row an item (`stem_keywords[0]`, `stem_keywords[1]`), not one cell joined with " · ", so an item can be edited and the join can never be confused with a word that holds " · ".
- A row that is not a word (a null slot, a true or false setting, a number, a word with a space at its start or end, a tab or a carriage return: none of the last three exist today) stays in its place in the table, marked in its key cell: `` `k2_card.face` · read-only ``. Its value cell shows `(no words yet)` or the setting.
- The words cell is the word, escaped only where a table needs it: `\` is written `\\`, `|` is `\|`, a line break is `<br>`, and a literal `<br>` is `\<br>`. Reading it back undoes exactly that, so any word survives the round trip: Chinese, pipes, backticks, line breaks. Rendered on GitHub the cell shows the word as written (a line break shows as a break).

Read-only and written again from the JSON on every run: the title, the header table (axis, key, construct, status, budget, sources), the Ore section (`__ore`), the To write section (`__to_write`), the key column, every row marked read-only. `$provenance` is not shown. The banner at the top of each md says this in two sentences and links to the how-to.

## 3. What the tool keeps to see who changed what: the sync base

`by_axis/md/_sync_base.json` holds, for each twin, the hash of its read-only skeleton (the md with each editable word cell blanked) and the hash of each editable word as the twin tool last wrote it, in row order. One line a twin, about 100 KB in all. It is written only by the twin tool. When everything is in step it is a pure function of the station, and `--check` compares it.

For one editable row, md word M, JSON word J, base word B (as last written):
- M = J: in step, nothing to do.
- M differs, J = B: the owner edited the md. The sync writes M into the JSON.
- M differs, M = B: the JSON moved and the md is behind. Not an md edit: the twin run brings the md up.
- M, J and B all differ (or there is no base for the row): both were changed. The sync stops for that word, writes nothing for it, and shows the md word, the JSON word and how to settle it.

A read-only part changed by hand: the md's skeleton hash is not the base's (and not the skeleton the twin would write now). The sync refuses it and names the lines. A row added, removed or moved changes the skeleton too, so it is refused the same way: a word is never removed through the md.

## 4. The sync tool: `Elementum_App/tools/sync-md-to-station.mjs`

1. Reads every twin and the base. For every station file whose twin holds an md edit, sets the new word at its key in place (key order unchanged) and writes the file back in its own layout (its indent, 1 or 2 spaces, and the final newline: checked byte for byte on all 259 today).
2. The old word is kept, by the repo's convention: `candidates.__ore.retired_<date>_md_edit[<key>]`, a `$provenance` row `{ date, field, ruling, md, older_words_to }`, and one row in `datamap/obsolete.json` of status `retired_ore` for the set of each folder (`ore.<FOLDER>.retired_<date>_md_edit.in_candidates`), counted again on every sync that day. A key retired twice the same day keeps both old words (`<key> #2`).
3. Clashes and refused edits are listed with the file, the key or line, and the words on each side. Nothing is written for them. The other edits are written. The owner settles a clash with `--keep md <twin> <key>` (the md word into the JSON, the JSON word to `__ore`) or `--keep json <twin> <key>` (the JSON word back into the md, the md word printed).
4. Then it runs the four map steps when a station or the map changed (map tool, twin tool, map tool, map `--check`), else the twin tool alone, and then the content tool. If a twin still holds an unsynced word, the twin tool stops and the sync ends with exit 1.
5. `--dry` lists what it would write and writes nothing. `--check` writes nothing and fails (exit 1) when: an editable md word is not its JSON word (fix: run the sync), a twin is not what the twin tool writes from its JSON (fix: run the sync, or the twin tool for a JSON edit), or the base is not the base of the station (fix: run the twin tool). It goes into `npm run check` after the content check.

## 5. The twin tool's changes

- The banner of a twin says what is editable and how to sync. The banner of a by_variable page says it is a read-only view and where each word is edited. The heading "Ore (legacy corpus ...)" becomes "Ore (retired words, read-only)".
- Before it deletes and writes anything, it reads every twin against the base. A twin with an unsynced editable word, or a twin with a read-only part changed by hand, stops the whole run: it writes nothing, names each place with its first words, says to run the sync first (or, for a read-only part, what to do), and ends with exit 1. The same rule as the template tool for typed words.
- `--restore` is the one way past a hold when the typed text is not wanted: each held file is first copied whole to `Reading/Database/_archive/md_restored/<date>/<its path>`, so nothing is lost, and then written again from the JSON.
- With no base on disk (the first run after this change, or the base lost), a read-only part cannot be judged and a twin in the old layout has no words table, so neither holds. A words table whose word differs from the JSON still holds, since the tool cannot tell whose edit it is.

## 6. Out of scope, said plainly

- An empty slot (`null` under candidates, or a `__to_write` row) cannot be filled through the md: those rows are read-only. Filling one is a new word, which needs the map's slot and the content tool to agree first. A later item can open them with the same sync.
- by_variable pages are not editable (section 1).
- The sync never deletes a word, never edits `__ore` or `$provenance`, never touches a placeholder template or the content file by hand.
- No app change: the content file is rebuilt by its own tool, which today gives the same file.

## 7. Proofs (scratch copies of the worktree)

An md edit reaches the JSON, the content file and the by_variable page, the old word in `__ore`, a `$provenance` row and an obsolete row. An edit in both md and JSON stops with the clash shown. A twin run with an unsynced edit stops. An edit of a read-only part is refused by the sync and holds the twin, and `--restore` archives it and puts the part back. Chinese, a multi-line word, a list item (`gifts[0].phrase`), table pipes and backticks survive the round trip. A full round trip with no edits changes no byte of any station JSON. Then the four map steps, the content check, eslint, `npm run check`, the build, and the live dist byte for byte main's.
