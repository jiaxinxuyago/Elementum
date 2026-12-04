# The page builder's task (2P1 to 2P4)

You bind every UI field of your area to its variable, type, axis and count. Your area and your number are in the message that sent you here.

## Read first, in this order
1. `00_BRIEF.md` (the owner's ask, the app, the hard rules).
2. `01_AXIS_RULINGS.md`, all of it, sections A to G. The rulings are binding.
3. `02_PHASE2.md`: the final shape of `pages.json` (section 1), the rules of the join (section 2), the split and the census keys (section 3).
4. `work/1a/QA2.md`, the section "Notes for Phase 2 (read first)": twelve notes on where the census is known to be wrong, with the true sources. Then `work/1a/SUMMARY.md` sections 4, 9 and 11.
5. `work/1b/SUMMARY.md` (the variable base: its sets, its ids, what is live and what is obsolete).

## Your inputs
- `work/1a/pages.json` and `work/1a/fields_raw.json`: filter to your area by the first parts of the page id. Load by script. Never paste them into your context: print one page at a time, compactly (ord, kind, cls, field, sel tail, two samples, station, code).
- The base: `work/2/base/variables.json` and `axes.json` if they exist when you start or appear while you work (builder 2A is writing them now). Until then `work/1b/variables_existing.json`, `metrics_existing.json`, `icons_existing.json`, `images_existing.json`, `axes_existing.json`. Use the ids they use. Never rename a base variable.
- The code: `Elementum_App/src/`. The station: `Reading/Database/templates/by_axis/json/`.

## How to work
Page by page, in the order of `work/1a/pages.json`:
1. Print the page's raw fields. Open the page's component (`file` in pages.json) and read how the page is drawn, top to bottom. Follow each read to its resolver and its content table. This is the heart of the task: the census tells you WHAT is on screen, the code tells you WHERE each item comes from and WHAT it varies by.
2. Write the page's record in the final shape: `fields` (every item that varies with the chart, the date, the pair or the tier's content) and `fixed` (labels, fixed icons, fixed pictures, fixed marks).
3. For each field decide, from the code:
   - the variable or variables it draws (`vars`, each with axis and count). A slot the census split by source (`part_of`) is one field with several vars. A sentence joined from two units lists both.
   - the type as used here, the lowest tier that sees it (`from`) and who sees a lock (`locked_for`), `singleton`, one stable `sel`.
   - a name a designer would say: "Headline", "Three keywords", "Energy ink dot", "Function bar: level mark", "Lock line". Unique on the page.
4. Record in your trace where every raw field of the page went (page + ord to field name, `fixed`, or folded into which field).
5. A variable the base does not hold goes to your `vars_needed` file in the final shape of a variable (02_PHASE2.md section 1), with the code proof of its axis and count: code text (`code.<file>.<export>`, NOT_IN_STATION), derived facts (`derived.<name>`: reuse one id for one kind of fact, and before you coin one look at the other builders' `vars_needed_*.json` files in `work/2/` and reuse theirs), a metric, icon or picture family the inventory missed.
6. If the code shows the base has a wrong axis, count or status for a variable, write the case to your `disputes` file with the proof and bind the field as the code reads.
7. Flags (brief 4b, rulings C) on every field that draws a flagged variable or axis, with a one-line `note` saying why.

## Judgement on axes
- The axis of a field is what its content truly differs by, at the coarsest grain the code and the corpus use. Take counts from the base's sets. A field that shows a name out of a set (an element's name, a function's name, a domain's name) is `text.vocab` on that set.
- Catalogue and art pages: mark as `singleton` the reader's own persistent data drawn once (the dominance wheel, the Day Master's seal and name, the condition, each energy's ink dot and role). List the other fields as well.
- A lock line, an upgrade hook or a count of locked items that changes with tier only is a label in `fixed`, with the tier in the string's note if needed. A lock line with a chart or year slot in it is a field (`text.template`).
- Planned content (02_PHASE2.md rule 10): when a slot on your page will show a ruled, unwritten variable, bind the field to the planned variable id the base gives it, or propose one in `vars_needed` with `status: planned`.

## Outputs, all in `work/2/`
`pages_<n>.json`, `vars_needed_<n>.json`, `trace_<n>.json`, `disputes_<n>.md`, `PROGRESS_<n>.md` (one line a page as you finish it, so the work can resume after a restart), and `check_<n>.py`, which you run until it passes: every raw field of your area is in the trace, every field has a name, vars, axis, count and type, no field name repeats on a page, no generated name is left (a name that holds "(16px)" or a tag-and-size key), every var id is in the base or in a `vars_needed` file.

## Rules
- No git command that writes. Write nothing outside `work/2/` and your scratchpad folder. Do not edit the app, the station or any document. Never deploy, never run `export-reading-templates.mjs --harvest`.
- You may start a dev server on your own port to look at a page (the brief, section 3). Stop it when done.
- Plain words in everything you write: no em dash, no semicolon, no italic, no hedges, none of the words fate, destiny, lucky, fortune, verdict.
- Keep your context for reading code. Do the bookkeeping by script.
- If you are stopped and resumed, read your PROGRESS file and carry on from the last page done.
- Final reply, under 200 words: pages and fields written, variables needed (by type), disputes, flags met, anything you could not settle.
