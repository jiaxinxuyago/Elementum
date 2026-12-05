FAIL. M1, S1 to S6 and the ruling Q20 are mended and hold up when tested by hand. M2 is mostly mended: 30 ways of typing words into a template were tried, and the plain cases are held with no loss. But three narrow paths still lose typed words, or tell a person to do something that loses them. Each cure is small.

# Re-check of eef34d6 (round 3) on top of 1ddca01, against 2c761e3

Checked 2026-12-05. I read `scratchpad/wtG` (HEAD `eef34d6`, clean) and edited nothing in it. Every test that writes ran on my own copies (`scratchpad/wtK` at `eef34d6`, `scratchpad/wtK0` at `2c761e3`). Both are removed. Nothing was committed, pushed, fetched, rebased, stashed or deployed. I kept the order rule on every run: the twin tool ran only after the map tool had ended with exit 0. My scripts and logs are in `scratchpad/rk/`: `mut.mjs` (the hand changes), `case.sh` (one case), `m2/*.log` (one log a case), `s5.sh` and `s5.log`, `count2.mjs`, `pervar.mjs`, `ptrs.mjs`, `s1b.mjs`, `watch.cjs`. The scratchpad may be cleared, so the key output is quoted below.

## The verdict, finding by finding

| Finding | Result |
|---|---|
| M1 (the tools that list a station folder) | Mended for every living tool. The dated scripts are named in the README as left alone (note N1) |
| M2 (typed words are never erased) | Not done. 27 of 30 cases hold. 3 must-fix below |
| S1 (no reader words) | Mended |
| S2 (picture pointers) | Mended: 162 of 162 name a file on disk |
| S3 (cells with no line) | Mended: 30 cells, true against the code |
| S4 (header and slots agree) | Mended |
| S5 (behind the station) | Mended, tested from the side of a content session |
| S6 (parked values are said) | Mended |
| Q20 (the sign due) | Built as ruled: 戊申 on 6, the lived 丙午 on 6, 184 slots |
| Nothing existing changed | Holds |
| The numbers | Hold, counted by me |
| Other tools, gates, app, words | Hold |

## Must fix

### MF1. Words typed into a row of `values_with_no_slot` are erased without a word

Where: `Elementum_App/tools/datamap/templates.mjs`. In `readDisk` (step 2), a row with no value is dropped (`if (isValue(x.value)) loose.push(x)`). In `withValues`, two rows with the same slot and value become one (`once`), and the second row's `why` is dropped. `sealOf` leaves the whole of `values_with_no_slot` out of the seal, so the file is never compared.

I added three rows to `MEASURES.day_line.template.json`: `{"slot":"rk1","value":"","why":"RK whynote a note a person typed beside an empty value"}` and two copies of `{"slot":"rk2","value":"RK same value",...}`, one with the `why` "RK first why" and one with "RK second why typed by a person".

```
$ node tools/build-data-var-map.mjs --check
✗ ... 1 generated file out of step with the source:
    .../MEASURES.day_line.template.json: the layout of the file differs
  For that file, run: node tools/build-data-var-map.mjs                      exit 1
$ node tools/build-data-var-map.mjs
  wrote 3 ... ! 1 placeholder template holds a value with no slot (...)      exit 0
$ grep -c 'RK whynote\|RK second why' MEASURES.day_line.template.json
0
```

This is the exact fault M2 rules out. The check tells the person to run the tool, the run erases the words, and nothing is printed about them. The case is narrow, but the ruling covers "anything else on disk the tool would not write". Cure: hold the file when a row of `values_with_no_slot` holds words the tool would not write back: a row with no value, or a row that repeats the slot and value of another row with a different `why`.

### MF2. "What to do" says a changed line can be deleted whole, and that loses the value on it

Where: `WHAT_TO_DO` in `templates.mjs`, printed for every held file by the map tool, by `--check` and by the twin tool: "... A line of the tool that was changed by hand can be deleted whole: the tool writes it again." For a slot line that holds a writer's value, the tool writes it back empty.

```
slot line: {"slot":"drive=Drive_low · a",...,"value":"RK linevalue the line a writer wrote","note":"RK linevalue a note"}
$ node tools/build-data-var-map.mjs     →  held: slot "drive=Drive_low · a", note: RK linevalue a note
the person deletes the whole changed line, as the message allows
$ node tools/build-data-var-map.mjs     →  wrote 3, exit 0, no line about it
$ grep -c 'RK linevalue' ...            →  0
```

The worst trigger is common. A script or editor that writes JSON with `\u` escapes gets the file held, which is right (Python's `json.dump` does this by default, and the slot names hold `·`). But the message names a cause that is not true:

```
the layout of the file: E_BAND","display":"DAY_MEASURE·BAND",...  (A key is written twice in one place, or the keys are in another order than the tool writes them. Reading the file would drop one of them.)
```

Every line with a `·` is then a "changed line", the slot lines with values among them. A person who follows the message line by line ends by deleting their values. Cure: limit the sentence to a line that holds no value, and have the layout test treat two JSON strings that read the same as equal (or name escapes as the cause). A file that starts with a byte-order mark is held as "Unexpected token" with no "what" line. That loses nothing, but needs the same plain cause.

### MF3. A stray template with words outside a value: no place, no words, and the cure deletes them

Where: `strayTemplates` and `STRAY_CURE` in `stationViews.mjs`. When the variable of a template is renamed or dropped in the map, the old file is left as it is (right). If the person typed outside a value, the line printed is:

```
.../MEASURES.day_line.template.json: "a line changed by hand outside a value"
What to do: Move each value into "value" of an empty slot in the template of its variable, then delete the file.
```

(case `renamevarwords`: header words typed, then the variable id renamed in `variables.json` and `pages.json`). The ruling asks for the place and the first words, and neither is given. The cure, followed, deletes the typed words. For a dropped variable (case `dropvar`) the cure cannot be followed at all, because the variable has no template to move a value into. Cure: print the places and words as `holdLines` does, and say where words or values go when the variable has no template.

## Should fix

### SF1. `--adopt-unsealed` erases typed words without a word

`node tools/build-data-var-map.mjs --adopt-unsealed` takes any file with no seal as the tool's own. I removed the `seal` line and added `"writer_notes": "RK adopt words a person typed"`. A plain run holds the file (exit 1, words named). With the flag: `wrote 1`, exit 0, and the words are gone. The flag is named in no README, only in a code comment. The builders keep it for "a template from before round 3 comes back (an old branch merged in)". That is exactly when hand words could be in such a file. Remove it now that its one use is done, or let it hold as a plain run does.

## What holds, with evidence

### M1

- The checker's command, `node validate-template.mjs out/handoff/2026-10-01-geng-golden-v07/fable-v07/P4.geng.json --quiet`: exit 1 at both commits, and the output is byte for byte the same (`FAIL P4.geng.json ← manifesto :: L1 is not two or three ...`). No crash.
- By behaviour: a preload (`rk/watch.cjs`) logs every read of a `*.template.json` and names the code that made it. I ran it under the whole of `npm run check` (exit 0), the twin tool, the seven content tools, `export-reading-templates`, `voice-audit`, `qa-domains-gate --au`, `qa-seat-gate`, `validate-template.mjs`, `lib.mjs zoneCorpus()` and `audit/pages.mjs`. Every read came from `datamap/templates.mjs` or `stationViews.mjs`, called by `build-data-var-map.mjs`, `qa-data-var-map.mjs` or the twin tool. No other tool reads a template.
- By search: every `readdirSync`, `listdir`, `glob` and `iterdir` in the tracked code outside the handoff folders. The living tools all skip templates. `voice-audit`, `qa-domains-gate`, `qa-seat-gate` and `zoneCorpus()` print the same at both commits.

### M2: the 27 cases that hold

Each case below ran from a clean copy. I made the hand change, then ran the map tool and `--check`. For the twin tool I reset again, ran the map tool (exit 0), made the change, and ran the twin tool. In every held case the map tool, `--check` and the twin tool each ended with exit 1 and named the file, the place and the first words. The file's sha256 was the same before and after each tool, and the words were still on disk.

| Held (exit 1, file untouched) | Kept and said (exit 0, warning) |
|---|---|
| a key beside `value` (`note`), a `text` key, `"state":"written"` with `line`, words added to a pointer (`at.copy`), words typed into a pointer's key, words over a header line, a new top-level key, a new key inside `how_to_use`, a second copy of a slot with its own value, a `values_with_no_slot` row with an extra key, a broken JSON line (trailing comma), keys sorted by an editor, a moved template with header words (held, and the stray is named), a copy of a template in another folder with a value of its own, a dropped variable whose template holds a value, a renamed variable whose template holds a value, a member renamed while the file also holds words beside a slot | a value in an empty slot, a value given as an object, a value typed into a pointer slot, a slot renamed by hand with a value, a member renamed in `axes.json`, the alternates cut from 2 to 1, `per_next_sign` changed to 己酉, the station gaining the line of a filled slot of 戊申, a template moved to another folder by hand (the value went back with the file to its place), a file reformatted with 4 spaces, the seal changed by hand, a station key removed under a filled template |

In the "kept" column the run printed one line for each value it moved (`! a value left its slot: <file>, slot "...": "<words>". ...`), and `--check` and the recount warned while a value had no slot (`Placeholder templates that hold a value with no slot: 1 ... Open the file and look at the end ...`). No message on a held file says "run the tool" unless it first says to move the words.

### S5, from the side of a content session

In `TEMPLATED/tpl_stars.json` I removed `STAR guasu · reading.day.coming`, renamed `reading.day.now` to `reading.day.present` and added `reading.day.later`. Then I ran `node tools/build-stars-content.mjs` and no twin tool.

```
npm run check   → NPM EXIT 0, worktree unchanged by it
  ! 1 placeholder template is behind the station: a station key was added, removed or renamed since it was written (tpl_stars.STAR.reading.template.json). A warning, not a failure.
    To bring it in step, from Elementum_App: node tools/build-data-var-map.mjs, and when it ends with exit 0, node tools/build-template-twins.mjs, then node tools/build-data-var-map.mjs again.
  (the recount says the same and counts it as 1 warning)
the cure        → map exit 0, twin exit 0, map wrote 0, --check exit 0, "Every placeholder template points at the keys the station holds today. No warning of the recount."
```

A first try that added a new gate (`reading.year.lived`) failed `npm run check` on `STAR·GATE × 68: the code gives 69`. That test was there at the base and is right: the session added a member.

### S4

I deleted `TEMPLATED tpl_depth · seen.close` from `tpl_depth.json` and ran `build-depth-content.mjs`. `--check` gave exit 0 with the "behind" warning. The recount showed `1 written, 1 unit / 0 lines (ahead)`. After the cure, the template says "1 line the map counts as written is not in the station". Its one slot is `empty` with the `why` "The map counts this line as written, and the station does not hold it", and `how_to_use.writer` says to put the line back in the station or correct the map. The header and the slot agree.

### S6, S1, S2, S3

- S6: see the "kept" column above.
- S1: `grep -rlF 'Close, not exact'` and `'is your {Function}'` over the templates: 0. Every prose string of the 359 templates was checked against the six-word runs of the station's values (483,749) and of `src` (591,827). The 112 hits are paths, keys and names of variables the map held before this work. Every one I looked up is in `variables.json` at `2c761e3` ("You are in your {chapter}", "a bond that dates a change", "What adds to you and what spends you"). No reader line. No slot holds a value.
- S2: 162 picture pointers, 0 patterns, 0 missing files, no file named twice. I checked the families by eye: `chapter_early`, `chapter_rising`, `chapter_home` and `chapter_late` for year, month, day and hour, `jia-d1..3` and `jia-stage`, `strip_jia_wood`, `hero_wood_yang`, `dom_career`.
- S3: 30 rows "No line by design": RARITY 11, compatMetrics 5, CODEX_NOTE 4, BOND_KIND 4, dayMetrics 4, CodexScreen 1, REACTION_ID 1. I read RARITY against `engine/almanac/index.js` lines 47 to 54: month and year hold no star, return, turned or mark, and quiet is `''` at all three. Those are the 11. `qa-data-var-map.mjs` proves the 30 against the code on every check.

### Q20 and the numbers, counted from the files (`rk/count2.mjs`, `rk/pervar.mjs`)

```
templates 359, slots 11,166 (rows 10,880, unreachable rows stand for 794 cells by "cells")
pointer 8,707, computed 756, empty 909, unreachable 794, filled 0
the slot_count headers summed: the same five numbers
```

- The 725: the empty slots of every variable not written again for each sign equal `units − written` of the map, variable by variable, for all of them. The sum is 725, with no difference.
- The 184: 戊申 on `tpl_year · animal` 25, `closing` 3, `feel` 17, `makeup` 17, `mantra` 17, `seasons` 13, and the lived 丙午 on the same six in their lived form. Each variable's empty slots equal its `units`.
  - Every slot of the due sign is the name of a pointer slot of the last written sign with the sign swapped: `closing.丁未.grow` gives `closing.戊申.grow`, and `lived.feel.乙巳.body.core_over` gives `lived.feel.丙午.body.core_over`. Those pointers lead to station keys that hold text.
  - Where the last sign has 19 slots and the due sign 17 (`feel`, `makeup`, `mantra`, 2 fewer on `seasons`), the 2 left out are the slots marked out of reach (`feel.丁未.mind.even`, `order.even`).
  - The station holds no `丙午` lived key and no `戊申` key today.
- Pointers: 7,610 station pointers, each to a key that holds text, none named twice. 935 code, engine and icon pointers: 928 name a file, and every one is on disk.

### Nothing existing changed (2c761e3 to eef34d6)

`git diff --no-renames ... -- Reading/Database/templates/by_axis/json`, `*.json` less `*.template.json`: empty. Under `Elementum_App/src`, `public`, `workers` and `package.json` the only change is `M src/components/dev/dataVarMap.generated.json`. The files added and deleted are the tools, the index and the cards of the rename, as at round 2.

### Other tools and gates (on wtK)

- The map tool: exit 0, wrote 0 of 1,416. The twin tool twice: the hash of every file under `Reading/Database/templates` was the same before, after the first run and after the second. The map tool again: wrote 0. `--check`: exit 0, 914 files agree, no warning. `export-reading-templates.mjs --check`: exit 0.
- `build-almanac-`, `-year-`, `-chapters-`, `-stars-`, `-depth-` and `-domains-content.mjs`, and `build-dm-pools.mjs`, each run plain: exit 0, `git status` empty after each.
- `voice-audit.mjs`, `qa-domains-gate.mjs --au`, `qa-seat-gate.mjs`: the output is byte for byte the same at both commits. `zoneCorpus()`: the same hash at both.
- `npm run check`: exit 0, 0 errors, 90 eslint warnings, `git status` empty after it.
- REA_03: 411,234 bytes (limit 450 KB). §4b: 61 lines (50 rows), the same sha256 (`37fc6c37d9716c8d`) as at `2c761e3`.
- Production build (`npm run build -- --outDir`): exit 0, 335 files, 0 `*.template.json`, 0 JSON files, 0 `dataVarMap` files, no `what_this_is`, `seal_note` or `values_with_no_slot` in any file. The worktree was unchanged by it.

### Words for a person

I scanned the lines round 3 adds to the tools, the READMEs, the cards, `00_AXES.md`, `00_INDEX.md` and REA_03 (1,073 lines), and the 2,702 distinct prose strings of the templates. I found no em dash, no semicolon in prose, no italic and none of fate, destiny, lucky, fortune or verdict. There is one hedge word: "You might notice", a name the map held before this work, as in the first check.

## Notes

- N1. Dated scripts that list a station folder still read templates as station files. `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/rescore3/tools/station.py` fails with `KeyError: 'candidates'` at `eef34d6` and prints 2076 at the base. The same holds for its copy in `rescore/batch/`, the two `page-check-approx.mjs`, `day-master/tweaks_build.py`, `day-master/samples_scratch/gate.py` and `archive/build-review-pack.mjs`. `datamap/README.md` says the dated scripts under `Evaluations/` were left as written and names `station.py`. `archive/` is not named.
- N2. A moved template with typed words: both the moved file and its place stay empty-handed. The file is held, and no file is written at its place, until the person mends it. The stray cure then points at "the template of its variable", which does not exist yet. Nothing is lost.
- N3. The S4 slot is `empty` and its note says "Nothing is to be written here". A writer told elsewhere to fill empty slots may fill it, and the value would be parked when the line is put back. Nothing is lost.
- N4. Disclosed by the builders and confirmed by me: a station pointer in a hand-changed file that names a gone key fails rather than warns, a deletion by hand is written again, and a picture removed from disk is said as "a station key was added, removed or renamed". The year animal also has 25 slots of the due sign where the sign reaches 13 to 21.
- N5. "RARITY and RARITY_EXACT holds no line for this cell" (holds, for two names).

## What I did not get to

- The `VITE_DEVTOOLS=1` build.
- The workbook, cell by cell. `--check` compares it.
- A full `npm run check` after each of the 30 cases. I ran the map tool, `--check`, the recount and the twin tool after each. I ran the full `npm run check` three times: clean, under the read watcher, and in the S5 case. `npm run check` runs `--check`, so a held file fails it.
- Running the dated scripts of N1 other than `station.py`.
