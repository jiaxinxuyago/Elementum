# Reading/Database/templates

## How to edit the words in the md files

Owner ruling Q37 (7 December 2026): "Edit md, sync to JSON". You edit the md, a tool writes your change into the station JSON and builds the content file again.

1. Open the md twin of the file you want: `by_axis/md/<FOLDER>/<file>.md`. There is one for each station JSON in `by_axis/json`, at the same path. The pages of `by_variable/md` are read-only views: each row links to the twin where its word is edited.
2. Change words only in the Words column of the table "Reading words (editable)". The Key column is the address of the word in the JSON: leave it as it is. Keep each row on one line: a line break inside a word is written `<br>`, a `|` inside a word is written `\|`, a `\` is written `\\`. A row marked `· read-only` is not a word yet (an empty slot or a setting) and is not synced.
   A row marked `· to write` is a line the map waits for (owner Q32): its Words cell is empty and its key is where the line will go. Type the line into the empty cell and sync: the line goes into the JSON at that key, the row leaves the to-write list, the map counts it as written, and the content file picks it up. A row marked to write that is `· read-only` has no place in the station yet: its cell says why, and the place waits for a ruling.
3. Save the file. Then, in the folder `Elementum_App`, run `node tools/sync-md-to-station.mjs`. Add `--dry` first to see what it would write, without writing.
4. What happens to the old word: it is kept, never deleted. It goes under `candidates.__ore.retired_<date>_md_edit` in the same JSON, by its key. A `$provenance` row in the JSON says what moved where, and `Reading/Database/datamap/obsolete.json` gets a row for the set. The old word shows in the Ore section of the md.
5. The sync then runs the four map steps and the content tool, so the md, the JSON, the by_variable pages and `Elementum_App/src/content/reading-content.json` agree.
6. If the same word was also changed in the JSON since the md was last written, the sync writes nothing for that word and shows both. Choose: `node tools/sync-md-to-station.mjs --keep md <twin> <key>` keeps your md word (the JSON word goes to `__ore`), `--keep json <twin> <key>` puts the JSON word back into the md. The twin is named as the sync names it, for example `STEM/jia.md`.
7. If you changed a part that is not editable (the header, a key, a read-only row, Ore, To write, or a row added or removed), the sync names the line and writes nothing from that twin. Put the line back. Or run `node tools/build-template-twins.mjs --restore`: it keeps a copy of the twin under `Reading/Database/_archive/md_restored/<date>/` and writes it again from the JSON.
8. A page of `by_variable/md` is never synced. If you change one, the twin tool and the map tool leave it as it is, name the line and the twin where its words are edited, and stop. Make the change in that twin and sync, then run `node tools/build-template-twins.mjs --restore` (a copy of the page is kept under `Reading/Database/_archive/md_restored/`).
9. `npm run check` fails while an md word and its JSON word differ, and names the fix: run the sync. The twin tool never writes over a word you typed and did not sync: it stops and says to run the sync first.

The tools: `Elementum_App/tools/sync-md-to-station.mjs` (the sync and its `--check`), `Elementum_App/tools/build-template-twins.mjs` (writes the md views), `Elementum_App/tools/datamap/stationMd.mjs` (how a twin is written and read back). `by_axis/md/_sync_base.json` is the tool's record of each word as last written, so it can tell your edit from a JSON edit. Never edit it.

## What is here

| Path | What it holds |
|---|---|
| `by_axis/json/` | The station: the JSON files that hold the reading words, by axis folder. The machine form and the classified database. See `Reading/Database/README.md`. |
| `by_axis/md/` | The md twin of each station JSON, where the words are read and edited, and a copy of each axis card and of `00_AXES.md` (read-only). |
| `by_variable/` | One page a variable, read-only: a pivot of one station key across its archetypes, or a record of the map. |
| `corpus_review.html` | A reading page of the ten Day Master files. Generated. |
