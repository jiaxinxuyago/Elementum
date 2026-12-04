# The data variable map: the brief every builder and checker reads first

Date 2026-12-04. Owner of the task: the Beta 1 design pass session (the director). You are a builder or a checker working for the director. Read this whole file before anything else. Your own task is in the message that sent you here.

## 1. What the owner asked for

Elementum is a BaZi astrology app (React + Vite, in `Elementum_App/`). Its reading content is templated: text written once per archetype variant and looked up at reading time. The Beta 1 design is now locked, and the owner wants every data field of the UI mapped to the variable base, so the scale of the templated content can be planned. The owner's words, in part:

> "Find out all the data fields from our UI and match each fields to a data variable that we need. There are mainly 3-4 types of data vars, now the database only covers one, the text reading data. Overall, it should have text-based reading data (written content including both teaser and the actual reading page), metrics, icons and illustration images."
> "Each data field should find its archetype axis family so that it helps us to determine how many archetype class we need to have and each archetype will home how many variants in it, for example, 5 energies, 10 gods, ten god positioning, stems x bands, etc."
> "Eventually each data field should be a struct of variables that contains: UI Data Field Name (where the variable will be presented), Variable Names (the actual variable), Axis family its belongs to, Variable total counts in that axis family. The data will be presented as [UI Field] - [Var] - [Axis] X [Counts]"
> "This is a critical step that will determine the scale, quality, and efficiency of our massive templatized content for our entire app, please do this diligently"

The six deliverables the owner listed:
1. A full data var map of all the data the app UI shows, with its axis family catalogue.
2. A fully functional dev bar panel on the dev link: the Schema tab shows, for every single page, each UI field, its variable name, and its axis tag x count. A reading catalogue or an art page shows only its singleton persistent data (the dominance wheel and the like).
3. All the axis and variable folders of the database updated to the new UI layout's variables. Every file in the database folder squared away.
4. One large obsolete section that houses the retired fields, the ones the current app does not use, for reference.
5. New data fields recorded on each template: a new file per variable in the by-variable view, a new section (or spreadsheet column) in the by-axis view, in the best format for each.
6. The archetype classes, their axes and their counts for the new variables the UI introduced, found by reasoning and BaZi knowledge.

The owner also ruled: JSON is the source. The document and the spreadsheet are generated from it. Every phase is buddy-checked by a different agent before the next starts.

## 2. What exists today

- `Reading/Documents/REA_03_Reading_Generation_Schema.md`: the current map (text variables only). §1 axis taxonomy, §3 to §6 variables, §9 a UI slot index for the layout BEFORE the Beta 1 design (stale). `Reading/Documents/REA_01_Archetype_System.md` owns the axis taxonomy. `REA_02` is the concept dictionary, `REA_05` the generation architecture (the "station"), `REA_19` the function measures, `REA_20` the year reading.
- `Reading/Database/REA_03_generation_schema.xlsx`: the spreadsheet twin, built by `Elementum_App/tools/build-field-map-xlsx.mjs` from the markdown.
- `Reading/Database/templates/by_axis/json/<AXIS>/`: THE STATION, the source of truth for written text. 13 axis folders, 259 files: CONDITION 5, ELEMENT 5, ELEMENT_GOD 50, ELEMENT_PAIR 25, FAMILY 5, FUNCTION_METRICS 5, GOD 10, POSITION 70, STEM 10, STEM_BAND 30, STEM_BAND_PATTERN 1, TEMPLATED 34, TG_PATTERN 9. `_ORDER.json` holds the taxonomy order. Each file holds `candidates` (live fields) and `__ore` (retired content, kept).
- `Reading/Database/templates/by_axis/md/` and `templates/by_variable/{json,md}/` (91 variables): GENERATED views, made by `Elementum_App/tools/build-template-twins.mjs`. Never hand-edit them.
- `Elementum_App/tools/export-reading-templates.mjs --check`: proves station and `src/content` agree. NEVER run it with `--harvest`.
- `Elementum_App/src/contract/archetypeSchema.js` (axis dimensions and counts in code), `src/content/archetypeSource.js` (the variable registry the dev bar reads), `src/content/archetypeCoverage.js`.
- `Elementum_App/src/components/dev/DevBar.jsx`: the dev bar. Its Schema tab lists REA_03 variables by surface through a screen-to-surface table written for the older screens.
- The audit of 2026-12-03 in `ComparativeAnalysis/Handoffs/2026-12-03-content-coverage/`: `COVERAGE.md` (72 reading fields traced to station text and axis, Appendix A and B), `METHODS.md` (18 measure families, each with its rule and code path), `ASSETS.md` (every picture family and icon source), `coverage.json`, and `scripts/` (page-model walkers: `reach.mjs`, `cover-energy.mjs`, `measure-lines.mjs`, `checker-map.mjs`, `inventory.py`, `assets.py`). Start from these. Do not redo what they already measured, but verify before you rely on a number: the app changed since (function icons, ink dots, the icon collection in `src/icons/readingIcons.js`, the compatibility door, the add-a-person steps).
- `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md`: the running record of every owner ruling. Long. Grep it, do not read it whole.

## 3. The app, and how to walk it

- Start a dev server: `cd /home/user/elementum/Elementum_App && npx vite --port <YOUR PORT> --strictPort` (your port is in your task message). Kill it when done: `pkill -f "vite --port <YOUR PORT>"`.
- Playwright: `import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs'` and `chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] })`. Viewport 390x844.
- The new design is behind a switch, ON by default on the dev server (`<html class="dp2">`, `DP2` from `src/designPass.js`). Before the first page load set `localStorage 'elm.dev.device' = 'off'` (removes the phone frame). `localStorage 'elm.dev.design' = 'before'` turns the new design OFF: that is what elementum.life shows. THE MAP DESCRIBES THE NEW DESIGN ONLY (switch on). What only the switch-off screens draw is obsolete.
- Dev hooks on `window`: `__seedBirth({year, month, day, hour})`, `__setTier('free'|'seeker'|'advisor')`, `__goto(route)` (routes include `app-reading`, `app-day`, `app-compat`, and more: read `src/App.jsx`), `__journeyGo(name, arg)` with names `catalogue`, `run`, `sheet`, `element`, `elsec`, `domain`, `domains`, `chapters`, `stars`, `blueprint`, and `__seedCompat({year, month, day, hour})`.
- Reference chart: 1995-04-29 18:00 (a Yang Metal Day Master, "the Blade", Overfueled). Others in use: 1990-09-17 05:00, a balanced chart 1995-05-13 16:00, and one with no hour (seed without `hour`).
- Readings are read page by page in a card reader: the Next button is `button[aria-label="Next card"]`. Page counts vary by tier and chart.
- Working walkers that already reach every page, to learn from (do not edit them, copy what you need): in the scratchpad `S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad`: `icr/` (the icon census of the running build, `inuse.json`), `map6/` and `map5*.mjs` (captures of every journey), `ls-walk.mjs` (Almanac page by page), `cap-cmp.mjs` (compatibility), `fni/census*.mjs`, `ink/census.mjs`, `pwpatch.mjs` (needed as `node --import $S/pwpatch.mjs` for the repo's own sweep tools).

## 4. The map's shape (the director's decisions)

The source is JSON in `Reading/Database/datamap/`. Split into files so each can be diffed:

- `axes.json`: the axis family catalogue. Each axis: `id` (UPPER_SNAKE, compound axes joined with `·` in display and `_` in ids, following the station's folder names where one exists), `name`, `count`, `members` (the full list, in taxonomy order, or a rule when the list is long), `of` (the primitive axes a compound is made of), `basis` (one or two sentences: the BaZi reason this is a class of archetypes and why the count is what it is), `count_source` (the code constant or file that proves the count), `status` (`live`, `planned`, `obsolete`), `flags` (see 4b).
- `variables.json`: every variable. Each: `id` (snake_case, the station key where one exists), `type`, `axis`, `count` (variants in that axis family), `units` (count times lines per variant, where a variant holds more than one line), `source` (station path and key, or engine function, or icon id pattern, or asset path pattern), `written` (how many variants exist today), `status` (`live`, `partial`, `planned`, `obsolete`), `notes`.
- `pages.json`: every page of the new design. Each page: `id` (dotted, see below), `name`, `kind` (`catalogue`, `art`, `reading`, `flow`, `utility`), `reach` (how a script gets there), `tiers`, and `fields`: each field with `field` (the UI field name, in plain words a designer would use), `vars` (variable ids), `axis`, `count`, `type`, `tier` (who sees it), `flags` (see 4b), `note`. A catalogue or art page lists only its singleton persistent data.
- `obsolete.json`: retired variables and fields: the variable, its axis and count, where its content still lives (station `__ore` path, or code), when and why it was retired, and what replaced it.

Variable types (the `type` field), fixed:
- `text.teaser`: written text shown on a tile, a sheet or a catalogue to draw the reader in.
- `text.reading`: written text of a reading page.
- `text.vocab`: a short written label that varies by an axis (a name, a keyword, a condition term).
- `text.template`: a sentence pattern written once, whose slots fill from other variables.
- `metric`: a value computed by the engine at reading time and drawn as a mark (a level, a position on a thread, a count, a percent). The rule stays in code (owner ruling MMR-1). The map records what it varies by and how many outcomes it has.
- `icon`: a line or brush icon chosen by an axis.
- `image`: a painting or painted sign chosen by an axis.
- `derived`: computed from the chart and never written (a date, a name of a pillar, a percent in prose).
- `ui.label`: an interface string that does not vary by any archetype (count 1). Recorded so every string on a page is accounted for, kept apart from the archetype variables.

The display form everywhere (dev bar, document, spreadsheet): `[UI Field] - [Var] - [AXIS] × [Count]`.

Page ids are dotted and name a page TEMPLATE, not a numbered page (a reading whose page count varies by chart is one template per kind of page). Scheme: `firstrun.<step>`, `revelation.<part>`, `reading.catalogue`, `reading.sheet`, `reading.energy` (the two tiles), `reading.energy.own.<part>`, `reading.energy.fn.<part>`, `reading.dm.<part>`, `guidance.hub`, `guidance.domains`, `guidance.domain.<part>`, `guidance.chapters.<part>`, `guidance.stars.<part>`, `guidance.blueprint.<part>`, `guidance.mentor`, `codex.entry`, `almanac.hub`, `almanac.day`, `almanac.day.sits.<part>`, `almanac.day.cond.<part>`, `almanac.month...`, `almanac.year...`, `compat.door`, `compat.add.<step>`, `compat.reveal`, `compat.fit.<part>`, `compat.meas.<part>`, `profile`, `profile.chart`, `upgrade.sheet`, and whatever else the build shows.

## 4b. Flags for the owner (owner's instruction, 2026-12-04)

The owner, verbatim: "The result should specifically notify me any new axis needs to be created, any data field that needs to be flag since it homes to a special family. These needs to be specially flagged."

So every axis and every field carries a `flags` list, and the flagged items are gathered in one place in every output (the top section of the document, a sheet of their own in the spreadsheet, a filter in the dev bar, and the final report):
- `NEW_AXIS`: an axis family that does not exist in the station or in REA_01 today and must be created. Give its members, count, BaZi basis and the fields that need it.
- `SPECIAL_FAMILY`: a field whose home is not one of the plain archetype families. For example: it is keyed by a calendar sign and not by the chart (a year or day sign), by two charts at once (a pair), by a computed outcome (a measure's level), by a set whose count can grow (one painting a year), by a compound no existing folder holds, or its true axis is a judgement call. Say why in one line.
- `COUNT_UNPROVEN`: a count that could not be proven from the code.
- `AXIS_CHANGED`: a variable whose axis in the old map differs from what the code now does.

## 5. The axis law (the director's starting catalogue, to be proven against the code)

An axis family is a class of archetypes: the smallest set of chart facts that a field's content truly differs by. Its count is the number of variants that must exist. Rules:
1. Take every count from the engine's own lists and constants. Never assume a count. Record where it comes from.
2. Choose the coarsest grain at which a BaZi reader would say the content truly differs. A field varies by an axis only where the corpus already varies by it, the owner ruled it, or the UI visibly changes with it.
3. Reuse an existing axis before inventing one. A new axis needs its BaZi basis written down.
4. A compound axis is named by its parts in a fixed order and its count is the product, less any cells the engine cannot reach (say how many and why).

Primitives the director expects (verify each): ELEMENT 5 (五行). POLARITY 2 (陰陽). STEM 10 (天干, the Day Master archetypes: ELEMENT x POLARITY). BRANCH 12 (地支, the zodiac animals). JIAZI 60 (stem-branch signs of a year or a day). GOD 10 (十神). FAMILY 5 (the ten-god families, which the app calls the five functions: Body, Mind, Expression, Action, Order, and which are the same class as an energy's RELATION to the Day Master: own, feeds you, shapes you, you feed, you shape). CONDITION 3 (Overfueled, Balanced, Underfueled, the band). POLE 3 (grow, release, keep). VOLUME 5 (absent to dominant). LEVEL 5 (a measure's five steps). POSITION 7 (the palaces). DOMAIN 8 (the parts of life). CHAPTER 4 (Early, Rising, Home, Late). LIFT 5 (weighs on you to lifts you). The measure families: FUNCTION_MEASURE 15 (three a function), DAY_MEASURE 5, PAIR_MEASURE 7, DOMAIN_MEASURE 3. The day's relation signs 8. Plus the period and sign classes of the Almanac, the year reading (its zodiac, stars and hexagram signs), Life Chapters, Stars and the Blueprint, which you find in the code.
Compounds already in the station: STEM_BAND 30, STEM_BAND_PATTERN 150, ELEMENT_GOD 50, ELEMENT_PAIR 25, POSITION (70 files: find what the two parts are), TG_PATTERN.

## 6. Hard rules

- Run NO git command that writes (no add, commit, push, checkout, reset, stash, rebase). Read-only git (status, diff, log, show) is fine. The director commits.
- Never run wrangler or any deploy. Never edit `Elementum_App/tools/backup-customer-data.mjs`. Never run `export-reading-templates.mjs --harvest`.
- Never delete reading content. Retired content stays in the station's `__ore`. Do not edit any reading words.
- Other sessions are writing reading content into the station right now (`Reading/Database/templates/by_axis/json/`, `src/content/`). Do not rewrite or reformat existing station files. If your task adds to a station file, add only new keys, by script, touching nothing else, and say which files in your report.
- Anything a reader could see stays behind the design switch or the dev tools. elementum.life must not change.
- Prose you write (documents, comments, interface strings): plain words, no em dash, no semicolon, no italic, no hedges, no fate or courtroom words (fate, destiny, lucky, fortune, verdict).
- Budget: do the heavy lifting by script, print totals only, never paste large data into your replies, grep before reading, read line ranges not whole large files. Write your results to files. Your final reply is a short report (the length is in your task message).
- Keep a progress ledger in your work folder (`PROGRESS.md`, one line a step) so the work can be resumed if the container restarts.
- Work folder for intermediate outputs: `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/<your phase>/`. Keep any single file under 2 MB (compact JSON, no pretty-printing for large files).

## 7. The buddy check (owner's instruction)

Every phase is checked by a different agent before the next phase starts. A checker does not trust the builder's report. It re-derives a sample from the running app and the code, recounts every count from its source, and looks for what is missing, not only for what is wrong. It writes `work/<phase>/QA.md`: PASS or FAIL at the top, then each finding with its evidence and a severity (blocker, should fix, note). A checker changes nothing except its own QA file.
