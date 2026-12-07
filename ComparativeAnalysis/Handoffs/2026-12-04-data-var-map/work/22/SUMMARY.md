# B30 summary: edit the md, sync to the station JSON (owner Q37)

Worktree `scratchpad/wt22`, two local commits on `6ca6e307`: `985a01c5` (tools, READMEs, the check) and `6a57ea3d` (the md views written again). Not pushed.

## Done

- The 259 md twins under `templates/by_axis/md/` are the edit surface. Their table "Reading words (editable)" holds one word a row, the key column the word's address in the JSON (`manifesto`, `gifts[0].phrase`, `units["GOD bijian · favours.day.Family.heavy"]`). A row that is not a word (no words yet, a setting) is marked read-only. The banner of each twin says what is editable and how to sync. The 402 pages of `by_variable/md/` stay read-only views: their banner says so and each archetype row (or each block of station rows) links to its twin.
- `Elementum_App/tools/sync-md-to-station.mjs`: writes an md edit into the station JSON in the file's own layout, keeps the old word in `candidates.__ore.retired_<date>_md_edit`, a `$provenance` row and an `obsolete.json` row of status `retired_ore`. A word changed in the md and in the JSON stops with both shown, nothing written for it, settled by `--keep md|json <twin> <key>`. A read-only part changed by hand is refused, with the lines named. Then it runs the four map steps and the content tool. `--dry` and `--check`.
- The twin tool stops, writing nothing, when a twin holds a word not synced or a read-only part changed by hand. `--restore` keeps a copy in `Reading/Database/_archive/md_restored/<date>/` and writes the twin again.
- `npm run check` runs `sync-md-to-station.mjs --check`: it fails when an md word is not its JSON word (fix named: run the sync), a twin is not what the twin tool writes, or the sync base is behind.
- How-to for the owner: `Reading/Database/templates/README.md`, linked from every twin and every view. `Reading/Database/README.md` updated.

## Evidence

- `proofs.log` (from `scripts/proofs.sh`): 50 of 50 pass. An md edit reaches the JSON, the content file, the by_variable views, `__ore`, `$provenance` and `obsolete.json`. Chinese, a line break, a backslash, a list item, table pipes, backticks and a twin saved with CRLF survive. Clash stops, `--keep md` and `--keep json` settle it. The twin with an unsynced edit stops and writes nothing. Six kinds of read-only edits are refused and held, `--restore` keeps copies. An md edit and a JSON edit of two other words of one twin both stand. A sync with no edits changes no byte. `scripts/roundtrip.mjs`: every word of all 259 files read back and written in gives each file byte for byte.
- Gates: the four map steps write 0, content check current, md check passes, eslint 0 errors and 91 warnings, `npm run check` exit 0, `npm run build` exit 0, live dist byte for byte main's.

## Weak or not done

- An empty slot (`null` in candidates, a `__to_write` row) cannot be filled through the md: read-only for now.
- An owner edit of a word the app still copies into code makes `npm run check` fail on `export-reading-templates --check` or a `build-*-content --check` until B26: the sync says so. Writing those copies changes the live site.
- A hand edit of a by_variable page is written over by the next run, as before. Its banner says so.
- `__ore` kept at the top level of 109 files is not shown in their twins (as before). A synced old word always goes to `candidates.__ore`, which the twin shows.
