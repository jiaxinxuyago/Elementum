# B16: every axis folder and every template exists, at least as a placeholder

The owner, 2026-12-04, verbatim: "Now, please check and confirm all the database folders and template files follows this new AXES map structure. No content inside the files have to be updated and written, that is massive generation work, but we need to make sure each folder and template exists, at least as placeholder files so that the engine and reading code has a place to pull data from".

## The audit (the director, by script, against the map's source at 22:10 UTC)

| What | Count | State |
|---|---|---|
| Live axes of the map | 122 | |
| With a station folder that holds data files | 18 axes in 12 folders | 6 compounds share the folder of a coarser class (GOD, CONDITION, TG_PATTERN, ELEMENT_GOD, ELEMENT_PAIR, POSITION) |
| With a folder that holds a card and no data file | 96 | Every new axis. A card says what the class is. It gives code no place to pull data from |
| With no folder and no card | 8 | POSITION × 7 (the seven seats), and the sets that are forms: TENSE, HEXAGRAM_LINE, WORLD_PART, PART, TIER, ALTERNATE, and NONE |
| With a count and a rule but no list of members | 23 | For example STEM·MONTH × 120, STRUCTURE_STATE × 87, GOD·POSITION·DOMAIN × 160. A template cannot list a slot for each member until the members are listed |
| Variables | 359 | Every one has a by-variable record |
| Variables whose content sits in station files | 205 | 7 of them name a file or key that is not there: 6 planned ones with no place at all, and REMEDY.term |
| Planned variables (ruled, not written) | 11 | None has an empty place waiting for its lines |
| Variables whose text sits in code | 104 | No station file. They move after the release (Q4) and have no place to move to yet |
| Worked out by the engine, icons, pictures | 50 | Not text. Their record says where each comes from |

So the structure does not yet follow the map: the folders exist as labels, and 96 of them are empty of templates.

## What "done" means

1. Every live axis that is a class of archetypes has a folder. (A form, an alternate and NONE are not classes: they get a line in the index, not a folder.)
2. Every axis lists its members, in the map's source. The 23 rule-only axes are enumerated by script from the engine's lists and the station's keys, with the cells that cannot occur cut, and the count must equal the count the map already holds.
3. Every variable has ONE template file in the folder of its axis: a JSON file with one slot for every member of the axis, every form and every alternate.
   - A slot is empty where nothing is written.
   - Where the content is written and lives elsewhere (a `TEMPLATED` file, a member file of a coarser folder, code, the engine, the icon set, picture files), the template is a pointer: it names exactly where each slot's content lives today, and holds no copy of the words.
   - Each template says plainly that it is a placeholder, when it was made, and what a writer or a tool does with it.
4. Nothing existing changes: no station JSON file is edited, moved or reformatted, and no reading words are copied or changed.
5. The templates are generated from the map's source by the same tool as the cards, so they cannot drift, and `--check` proves them.
6. Every tool that walks the station still passes: the twin tool (twice, the second run changes nothing), `export-reading-templates.mjs --check`, `npm run check`.
7. The index (`00_AXES.md` after the rename) says, for every axis: folder, members listed, templates present, how many slots are written, pointed at, and empty.

Not in this item: writing any content, and changing where the app's code reads from (the owner ruled Q3 and Q4: after the release). The templates name the file and key each reader will pull from when that day comes.
