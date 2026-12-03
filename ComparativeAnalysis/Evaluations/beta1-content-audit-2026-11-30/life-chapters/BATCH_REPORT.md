# Life Chapters · rewrite batch · report (2026-12-03)

Written under `BATCH_BRIEF.md`. Nothing is landed: no station, code, gate or generated file was touched, and nothing is committed.

## 1 · What is here

| File | What it holds |
|---|---|
| `batch.json` | The landing set: **313 units** on existing keys, each `{id, ruling, key, file, old, new, note}`. `old` was read from the live station by script on 2026-12-03. |
| `batch-new-keys.json` | **70 new-key lines** that need resolver code, each with the change it needs in `note`. Not part of the landing set. |
| `batch-tools/` | The writer's sources (`src-*.json`, `new-*.json`), `build.mjs` (builds both files and the gate overlays), `run-gates.sh`, `page-check.mjs` (the per-page check), `law-check.mjs` (checks the section gate does not make) and `last-run.txt` (the output of the last full run). |

Of the 313 units, 16 are year landings and 36 are year lines. Both kinds also show on Your Almanac's Year page, and each of those 52 units says so in its note.

**Where the year landings live.** The brief places them in `TEMPLATED/tpl_almanac.json`. In the live station the keys named `TEMPLATED tpl_almanac · land.year.*` are stored in `tpl_chapters.json`, and Your Almanac reads them from there (`almanacResolve.js` line 88, through `ENERGY_CHAPTER_UNITS`). `tpl_almanac.json` holds no `land.year.*` key. So every `file` in the batch is `tpl_chapters.json`.

## 2 · Gate results

| Check | Result |
|---|---|
| Section gate, landing set laid over the live station | **PASS, 484 units clean** |
| Section gate, landing set and new keys | **PASS, 554 units clean** |
| Almanac gate, the 36 year landings as they stand after the batch | **PASS, 36 of 36** |
| Almanac gate, the same with the 30 new landing keys | 65 of 66. The one failure is the owner's sample line, kept as written (see 5.1) |
| Per-page check, 109 composed pages | **101 clean, 8 with a third use**, all eight on the word "pace" and all from sample lines (see 5.2). Before the batch: 0 clean |
| `law-check.mjs` | every line clean |

The live station failed the Almanac gate before this batch on four landings (`bind.hour`, `clash.month`, `punish.month`, `punish.year`; `punish.year` is tweak LC-T16 of 2026-12-01). The batch rewrites all four.

**How the per-page check was run.** The pages were built from live content with `ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters` (109 pages and the unreached page; the audit had 111, and I did not trace why the builder now keeps two fewer). The batch text was then laid over each section by script, with the element names recovered from the live text. So the pages are real compositions and the overlay is exact, but the pages were not rebuilt through the app with the batch landed. The check refuses a third use on one page of a listed frame, of a three-word unit opener, or of a carry word (hands, hour, walk, alone, quiet, pace, evening, "someone close"). The new keys are not on these pages, because no resolver reads them yet.

## 3 · Units per ruling

A unit that serves two rulings is written once and counted under each, so the column does not add up to 313.

| Ruling | Named | Written | Notes |
|---|---|---|---|
| **P-1** (LC-B3) | 15 | 15 | No lived or now Home Chapter line holds "partner". Coming lines and Love lines keep it. |
| **P-2** landings (LC-B2) | 9 | 9 | Each names a pressure and the reader's stance. Shared with Your Almanac. |
| **P-2** welcome lines (LC-B4) | about 16 (18 keys listed) | 18, plus 7 more of the same kind | The 7 extra are welcome lines with a stated return that the finding did not list (for example `action · decade.grow.now`, `mind · decade.grow.coming.b`). |
| **P-4** (LC-B7) | about 120 | 167 | 66 domain lines lose "this chapter"; all 40 coming decade lines lose "This decade"; 36 of the 38 year lines are rewritten, 22 of them with a new opener. See 4. |
| **LC-1** (LC-B5) | 9 | 9 | Reader as subject, energy named. The tenth line is the model and is untouched. |
| **LC-2** (LC-B6) | 20 base, plus `.b` | 20 base in the landing set; 32 `.b` in new keys | 20 ground `.b` and 12 landing `.b` (frame and punish), as option A sizes it. |
| **LC-3** (LC-B8) | 3 openers, 10 new | 3 in the landing set; 10 in new keys | The third "small" line was `action · chapter.year.release.lived` ("As a small child"). |
| **LC-4** (LC-B9) | 10 | 10, plus 29 more | The gate rule the ruling adds would fail 29 further live units, so they are reworded too. See 4. |
| **LC-5** (LC-B10) | 1 year line, about 12 Body lines | 16 | See 5.3 for the phrase. |
| **LC-6** (LC-B11) | about 27 | 65 | The finding counted the worst cases. Every release carry was read against its family. |
| **P-3** (LC-B1) | 10 and 18 | 28, all new keys | |
| **MINOR** | 73 | 67 fixed in this pass | The other 6 are in 6. |
| Gate fix | none | 2 | `land.year.bind.hour` and `land.year.punish.month` are named by no ruling. They fail the Almanac gate today, so the gate could not pass clean without them. |

32 of the lines are the owner's samples, used word for word (27 in the landing set, 5 in the new keys). A script confirms all 32 match `samples.json`.

## 4 · How each rule was met

- **"this chapter"** is gone from every domain line. It stays in the manual lines, one to a page.
- **Year openers.** "Whole year" stays only in the three sample lines that carry it (`action · year.need`, `body · year.core_under`, `mind · year.grow`). "Second year running" stays in Body and Mind only. The other lines open in different ways ("All year", "Through the year", "Month after month this year", "again this year", "into a second year").
- **Decades.** "This decade" is now only in current-decade lines. All 40 coming lines say "that decade". Only the two sample lines open on "In that decade"; the rest carry the phrase inside the sentence, because the same opener on four coming decades would itself be a repeated frame.
- **"meet {el} as"** is in 4 of 120 decade lines. The wider form (any verb, then {el}, then "as") is in 26 of 120, which is under one in four.
- **"than your chart can use"** stays in three lines: the two manual lines and `order · year.heavy`, all approved wording.
- **Carry families.** Body gives way to a person. Expression listens to a person. Order sets its own pace or time, or refuses a claim. Mind makes or mends a named thing (a shelf, a letter, a tap, a hem, a loaf). Action finishes one thing or says no. "Hands" is in no Mind release line now; "hour" and "walk" are each in at most 4 of the 35 release lines of any function.
- **LC-4, the gate rule to add:** refuse `on {el}` unless the word before it is draw or lean (in any form), and refuse `under {el}`, `bring {el}` (also "brought you {el}"), `shaped by {el}` and `the whole of the {el}`. "Draw on" is excepted because the ruling itself offers it as a fix. "Took on", "thrived on" and "ran on" are not excepted: with Water or Earth in the slot they read as a boat or a planet. The exact pattern is in `batch-tools/law-check.mjs`, and no unit matches it after the batch.

## 5 · Decisions for the coordinator

### 5.1 One sample line fails the Almanac gate
`land.year.clash.month.early` (a new key) is the owner's sample: "You find school changing sharply around you this year, in a class or among friends, and take it one week at a time." The Almanac gate's H1 check reads "around you" as the reader not acting. The line is kept as shown. A version that passes is in the unit's `alt` field (it drops "around you").

### 5.2 "pace" still stands a third time on 8 pages
Five sample lines carry the word: `order · chapter_manual.release`, `order · chapter_domain.Career.release`, `order · year.heavy`, `order · chapter.day.release.now` and `mind · year.grow`. An Order-release reader meets three of them on one page (L002, L036, L043, L047, L052, L059, L060, L108). Every other use of "pace" was reworded. Clearing these eight pages means rewording at least one sample line, which I did not do.

### 5.3 The Body amount phrase
The gate refuses a five-word run shared by two Body lines, so the identical phrase cannot stand in every line. Each Body release line now has one plain phrase on the frame "more … than your chart needs" ("more of it", "more push", "more drive", "more strength"). If the owner wants the same words everywhere, the phrase has to go on the gate's list of fixed frames first.

### 5.4 Gate changes this batch assumes
None is made here.
1. The LC-4 rule above.
2. P-2: the last sentence of a year line opens on "You". All 38 year lines meet it after the batch.
3. P-4: the per-page check as a gate.
4. The new keys: `teen` added to the gate's tense list and its child-word check. Also, the gate reads a key that ends in `.early` as a lived line, so the 18 `.early` landings avoid "is", "are", "has", "have" and "will". That is a workaround; the rule should exempt landings.

### 5.5 A ground line can show three times
With the `.b` lines, a ground key shown twice on a page reads two different lines. On 5 of the 109 pages a key shows three times (four keys). No `.c` line is written.

## 6 · Left out, and why

- **Six MINOR rows.** LC-m27, LC-m37 and LC-m51 landed as tweaks on 2026-12-01 (m27 is also rewritten here under P-1, and m37 again under P-4). LC-m19, LC-m34 and LC-m71 sit on units whose sample line the owner approved; the sample stands, so m34's "from above and from the side" is not applied.
- **Late forms of the year lines** (LC-m20's second half) and **late forms of the favours chips**: new keys with no ruling behind them.
- **The six "even" year lines** (LC-m61, LC-m62) each got one thing for the reader to notice. Whether a Balanced page should show six level years is engine item E4, not content.
- **`land.year.repeat.*` and `land.year.harm.*`** base landings are untouched, apart from `harm.year.late` (LC-m43). No ruling names them.
- **The intro line behind the Codex door** (UX-R1b A) is not touched.
- **Lines kept word for word** where a best line was named: the last sentences of `action · chapter.hour.grow.now`, `body · chapter.hour.release.now`, `expression · chapter.hour.release.now` and `order · decade.release.late.coming.b`. Only the clause a ruling names changed in each.

## 7 · New keys and the resolver code they need

All in `batch-new-keys.json`; each unit's `note` holds the full instruction, and `old_from` names the line a reader sees in that slot today.

| Keys | Count | Ruling | Resolver change (`chaptersResolve.js`) |
|---|---|---|---|
| `ENERGY <fn> · decade.<dir>.early.now` | 10 | P-3 | A reader under 16 reads this for the current decade, before `decade.<dir>.now`. |
| `TEMPLATED tpl_almanac · land.year.<kind>.<year/month/day>.early` | 18 | P-3 | A year lived under 16 reads this in place of the base landing. Today that landing is hidden. Your Almanac has to pass the reader's age, as it does for `.late`. |
| `ENERGY <fn> · decade.<dir>.teen.a` | 10 | LC-3 | A lived decade that starts at 11 to 15 reads this before `decade.<dir>.lived.<a/b>`. |
| `TEMPLATED tpl_chapters · ground.<rel>.<dir>[.lived].b` | 20 | LC-2 | The second use of a ground key on a page reads `.b`; the base line is the fallback. |
| `TEMPLATED tpl_almanac · land.year.<frame/punish>.<gate>[.late].b` | 12 | LC-2 | The second year card on a page with the same landing key reads `.b`. |

## 8 · Not verified

- Nobody but the writer has read these lines. The checks are mechanical, plus one read of every unit with element names filled in.
- The five-name reading LC-4 asks for was done by eye on the 39 LC-4 units, not on all 313.
- The new keys were gated for law, budget and shared runs, but never seen on a composed page.
- The Almanac gate was run on the landings only. The 36 year lines were not run through it, since its "energy" kind has a different word band (16 to 32) from the one these lines are written to (20 to 42).

## 9 · To run again

```
node ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters --out <dir>
sh ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/life-chapters/batch-tools/run-gates.sh <dir>/pages.json --list
node ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/life-chapters/batch-tools/law-check.mjs
```
`run-gates.sh` rebuilds `batch.json` and `batch-new-keys.json` from the sources each time, reading `old` from the live station.
