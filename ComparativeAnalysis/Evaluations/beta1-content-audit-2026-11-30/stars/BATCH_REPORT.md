# Stars · rewrite batch · report (2026-12-03)

Written to `BATCH_BRIEF.md`. Nothing is landed. No station, code, gate or generated file was changed and nothing is committed; every file of this batch is in this folder.

## 1 · Result

- **`batch.json`: 227 rows** over the 283 station units (`Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json`). `old` is the live text read by script today; all 227 match the station. 56 units stay as they are.
- **`batch-new-keys.json`: 2 rows** (the two lived forms of the Empty Seat note). They need resolver code and are not in the landing set.
- **Gate:** `gate.mjs batch-overlay.json --all` prints `PASS: 283 units clean.` With the two new keys added as `star_void` units it prints `PASS: 285 units clean.`
- **No ruling had to be bent to the gate.** The gate changes each ruling still needs are in part 4.
- All 28 sample lines that are station units are in the batch word for word, and the 2 others are the new keys (the build checks each against `samples.json`).

## 2 · Units per ruling

A row often carries several rulings, so the counts overlap.

| Ruling | Finding | Units named | Rows that carry it | Notes |
|---|---|---|---|---|
| P-1 | STAR-A1 | 35 | 35 | All now and lived Day Gate readings except the model unit `guasu · reading.day.now`. No row names a partner. |
| P-2 | STAR-A5 | about 14 (36 keys listed) | 41 | 35 of the 36 listed keys are rewritten. One complies as it stands (below). |
| P-4 | STAR-A4 | about 120 (140 keys listed) | 156 | 127 of the 140 listed keys, plus 29 the list did not hold but the caps needed. |
| ST-1 | STAR-A2 | about 10 (12 keys listed) | 13 | All 12, and the decade chip. |
| ST-2 | STAR-A3 | about 55 (55 keys listed) | 58 | All 55, plus three Month Gate "now" units that named work without study. Three coming units also lose "your twenties" under P-4 rows. |
| ST-3 | STAR-A6 | 4 texts | 2, and 2 new keys | |
| ST-4 | STAR-A8 | 18 | 18 | |
| ST-5 | STAR-A9 | 12 (N01 to N12) | 21 | All 12, plus 9 under the same rule (below). |
| ST-7 | STAR-A7 wording | about 10 (18 keys listed) | 17 | All 18 listed keys are in the batch; the Red Matchmaker's carry ST-1 instead. |
| T16 | TWEAK | 1 | 1 | `tianxi · arriving.decade.now`. "Glad tidings" is gone and the collision cannot recur: neither that unit nor `reading.hour.now` holds "their good news to you" now. |
| MINOR | part 4 of REPORT.md | 45 rows | 29 rows, 27 ids | N13, N14 (3 units), N15, N17 to N19, N21, N23, N25 to N33, N35 to N44. |

### What each ruling changed

- **P-1.** The reader acts at home. The other person appears as "anyone at home" or "the household", and once in the whole batch as "whoever is closest to you" (the sample line). I took the samples' conservative reading: no now or lived row says the reader lives with anyone. The 18 coming readings keep "a partner".
- **P-2.** In every decade and year unit the reader is the subject of the first clause. All 18 next-decade units now open "In your next decade you", because "Your next decade brings…" makes the decade the subject.
- **P-4.** Opener and close caps hold in all eleven gate-and-tense groups, not only the eight the finding lists (part 3).
- **ST-1.** No Red Matchmaker text says people, admirers, attention or who gets close. Each closes on being loved, on saying the feeling, on devotion to one person, or on the feeling left unsaid.
- **ST-2.** No unit in the corpus says "later years", "working years" or "working life", and none names the Month Gate as "your twenties" alone. This holds for the 56 untouched units too.
- **ST-4.** No chip holds a time word, and all 18 open on the reader.
- **ST-5, beyond N01 to N12.** Nine more units had the same fault, a person or event that must have existed. Two are in STAR-A9's own key list (`jinyu · reading.year.lived`, `jiesha · reading.day.lived`). The others are `jiesha · reading.year.lived`, `tianyi · reading.year.now`, `.year.lived`, `.month.lived`, `.day.lived`, and `yima · reading.year.now`, `.day.lived`. The two Year Gate "now" units are read by children; the coordinator can drop those two rows without touching anything else.
- **ST-7.** No decade or year unit names pay, exams, applications, a line of work, seniors, older hands, admirers, colleagues or desks.

## 3 · The checks

### The handoff gate
`ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/gate.mjs`, run on the whole live station with the batch laid over it (`batch-overlay.json`): PASS, 283 units.

### The laws the gate does not hold
`batch_build.py` checks them and is clean:
- **On every changed row:** no dash, semicolon, colon or italic mark; no hedge (may, might, perhaps, probably, likely, tends to, sometimes, often, at times); no "you can"; no fate word; no digit; no "guest" or "gate"; no Catalyst or Friction.
- **On all 283 units:** each ruling's own rule, as listed in part 2.

### P-4 caps across the corpus
`batch-caps.json` holds the full counts.

| Gate and tense | Units | Limit | Commonest opener, after | "You still" closes |
|---|---|---|---|---|
| Year, now | 14 | 4 | 4 | |
| Year, lived | 14 | 4 | 4 | 4 |
| Month, coming | 18 | 6 | 6 | |
| Month, now | 18 | 6 | 6 | |
| Month, lived | 18 | 6 | 4 | 5 |
| Day, coming | 18 | 6 | 6 | |
| Day, now | 18 | 6 | 6 | |
| Day, lived | 18 | 6 | 5 | 6 |
| Hour, coming | 18 | 6 | 6 | |
| Hour, now | 18 | 6 | 6 | |
| Hour, lived | 18 | 6 | 6 | 4 |
| Year units | 18 | 6 | 6 | |

- "You still" closes 19 of the 68 lived readings (40 before).
- The year units have five openers: "That year" 6, "In a year like this" 4, "During that time" 4, "Over those months" 3, "All through that year" 1.
- I counted mirrored phrases as one opener ("At school and at home" with "At home and at school", "In study and at work" with "At work and in study").

### No close type more than three times in one guest
This check is by hand; no script can sort closes by meaning. I listed every close of every guest and moved the surplus to another kind of close.

| Guest | Close that repeated | Before | After |
|---|---|---|---|
| The Empty Seat | what is already in your hands | 11 of 11 | 3 |
| The Quiet Hermit | who you miss | 11 | 3 |
| The Blossom Charmer | who gets close | 11 | 3 |
| The Ram Warrior | the stand worth taking | 10 | 6, in two kinds of 3 |
| The Lone Watcher | who lets you go quiet | 9 | 3 |
| The Masked Actor | who sees the plan | 9 | 3 |
| The Banner Captain | sharing the load | 6 | 3 |
| The Rice Planter | your own work | 6 | 3 |
| The Noble Helper | your own work | 6 | 3 |
| The Swift Hunter | the speed | 6 | 3 |

A second reader could sort some closes differently, the Blossom Charmer's "liked" and "wanted" most of all.

### Per-page repetition, on assembled pages
I built the 121 audit pages through `ComparativeAnalysis/Prompts/audit/pages.mjs --surface stars` (today's resolver, into the session scratchpad), then replaced each section's text by key with the batch text (`batch_pages.py`). Under a lived reading the Empty Seat note takes the proposed lived form. This is the real page assembly with the texts swapped, not an approximation by script. `batch-page-check.json` holds each page before and after.

| On the 120 reader pages | Before | After |
|---|---|---|
| Share of a page's readings that its commonest opener leads, mean | 0.37 | 0.18 |
| Pages where one opener leads more than a third | 63 | 1 |
| Most units on one page with the same opener | 12 | 5 |
| "You still" closes on a page, mean | 2.29 | 0.99 |
| "You still" closes on a page, most | 7 | 5 |
| Sentences on a page that open with "You", mean share | 0.32 | 0.38 |
| Pages over the page check's limit of 0.40 for that share | 4 | 45 |

- **The one page left over a third** is T118, a reader of 8: three of its eight units are next-decade units, which all open "In your next decade" (part 4, rule 2).
- **The last two rows are a cost of P-1 and P-2.** When a partner or a decade stops being the subject, the reader becomes it, and more sentences open "You". The first full draft stood at 0.53. I brought it to 0.38 by restoring the live second sentence wherever no ruling touched it and by leading others with a time or place phrase. It is still above the live text, and a re-audit will see it under criterion C.

## 4 · Gate rules that the rulings have replaced

The batch passes the gate as it stands. But the gate still allows what the owner ruled out, and it does not check the new rules, so a later batch could land the old faults. Exact rules, in `gate.mjs`:

1. **ST-2.**
   - `GATE_WORDS.month` accepts `working years` as naming the Month Gate, and `GATE_WORDS.hour` accepts `later years`. Remove both alternatives.
   - Add to `starChecks`: fail `/\b(later years|working years|working life)\b/i`.
   - Fail a `reading.month.*` text that has `your twenties` without `teens` or `thirties`.
2. **P-2 against the decade opener rule.**
   - `tail === 'arriving.decade.coming' && !/^(In your next decade|Your next decade)\b/` still allows "Your next decade", which makes the decade the subject. Change it to `/^In your next decade,? you\b/`.
   - Change the decade-now rule to `/^(In this decade|This decade),? you\b/`.
   - This leaves one ruled opener for the next decade and two for this one, so the one-third cap of P-4 cannot hold for decade units. The ruling names gate readings and year units, so I did not apply the cap there. If the owner wants it on decade cards, the gate needs a bank of ruled decade openers first.
3. **P-2 words.** For `arriving.*` and `line.arriving` add: `brings`, `reaches you`, `finds you`, and a decade or year as the subject of a verb. STAR-A5 proposes this.
4. **ST-4.** For `line.arriving` fail `/\b(decade|years?|next)\b/i`. The 2026-11-14 brief still asks for a chip "tense-free about this decade".
5. **P-1.** `GATE_WORDS.day` accepts `partner` as naming the Day Gate. Keep it for `.coming`. For `reading.day.now` and `.lived`, fail `/\b(partner|partnership|couples?)\b/i`.
6. **P-4.** The gate caps a closing opener per corpus (R16, six), not per gate and tense. Add the three caps as `batch_build.py` computes them:
   - no opener on more than a third of a gate-and-tense group;
   - "You still" on at most a third of each lived group;
   - at least four openers among the year units.
7. **ST-1.** For `hongluan` texts other than `· line`, fail admirers, attention, "who gets close", "who comes near".
8. **ST-7.** For `arriving.*` and `line.arriving`, fail paid, pay, exams, applications, "line of work", senior, "older hands", admirers.
9. **ST-3.** For `star_void`, fail late, later, early. The two new keys need kind `star_void` in the build's kind map.
10. **MINOR N45.** Add `often`, `at times` and `you can` to the ban list.

## 5 · Left out, and why

**Named by a ruling and left as it stands, because it already complies after the batch:**
- P-4, 13 of the 140 keys: `guasu · reading.day.now`, `guchen · arriving.year`, `huagai · arriving.year`, `huagai · reading.day.coming`, `jinyu · reading.day.coming`, `kuigang · reading.day.coming`, `lu · reading.hour.coming`, `tianxi · reading.day.coming`, `tianyi · reading.hour.coming`, `wenchang · reading.hour.coming`, `yangren · reading.hour.coming`, `yangren · reading.hour.now`, `yangren · reading.year.lived`. Each keeps an opener that is now inside its cap and a close its guest uses three times or fewer. Five of them are owner-approved lines.
- P-2, 1 of the 36 keys: `tianxi · arriving.decade.coming`. The reader is the subject, nothing arrives and no third person acts.

**MINOR rows not applied:**
- **N16** (`tianyi · reading.hour.coming`), **N20** (`guchen · arriving.year`), **N22** (`kongwang · reading.month.lived`): each would reword an owner-approved line that no ruling names for that change. They need a decision. N22's unit is in the batch for its opening clause only.
- **N34** (`wenchang · reading.hour.now`): the owner saw this line as a sample with "remember" in its close, so it is reused as written.
- **N24**: answered by the Quiet Hermit's sample line and the Red Matchmaker's ST-1 rewrite; no separate text.
- **N45**: a gate change (part 4, rule 10). Its one text is fixed under N31.
- **N23**: only the Joyful Herald's side is rewritten. The Quiet Hermit's `reading.day.now` is the model unit and stays.

**Owner-approved lines (24):** 15 are in the batch, each changed only where a ruling names it, and each row's note says what changed. 9 are untouched.

**Not done:** no re-score, no reading of the rewritten pages by an independent auditor, and no B1 to B2 vocabulary check beyond my own reading.

## 6 · Open points for the coordinator

1. **Year units under a label with several years.** The resolver now prints one row per guest ("2027 and 2030 · the Temple Poet"). Eleven rewritten year units open with a phrase that reads true for one year or several, and none says how a year ends. Seven still say "That year" or "All through that year" in the singular: the five sample lines (`tianyi`, `tianxi`, `wenchang`, `lu`, `guasu`) and two approved lines (`guchen`, `huagai`). I kept them because the brief says to reuse sample lines as written. The approved `huagai` line also ends on how the year comes out ("you come out of it with something only you could have made"). Changing those seven is a few words each, on the owner's say.
2. **The Empty Seat's decade card.** When it visits two decades running the resolver shows one card under a label that names both, with the `arriving.decade.now` text. The gate requires that text to open "This decade", so it reads slightly off under a two-decade label. No text can fix it while that opener is ruled.
3. **New keys that need resolver code.** `TEMPLATED tpl_stars · star_void.help.lived` and `· star_void.test.lived`. `resolveStars` in `Elementum_App/src/components/reading/depthResolve.js` builds `emptyNote` from `star_void.help` or `.test` for every tense; it would read the `.lived` key when the reading's tense is lived. The once-per-card half of ST-3 is also code.
4. **The writer's brief.** STAR-A2 and STAR-A9 also rule a change to the brief's guests table and a test added to it. That is outside this folder and not done.

## 7 · Files

All in `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars/`:

- `batch.json`: the landing set, 227 rows of `{id, ruling, key, file, old, new, note}`.
- `batch-new-keys.json`: the 2 new keys.
- `batch_src.py`: the texts, by guest. `batch_build.py`: builds both JSON files and the overlay, and runs the checks of part 3.
- `batch-overlay.json`, `batch-overlay-newkeys.json`: the station with the batch laid over it, in the gate's file shape.
- `batch-caps.json`: the P-4 counts. `batch_pages.py`, `batch-page-check.json`: the per-page check.

To repeat the checks from this folder:

    python3 batch_build.py
    node ../../../Prompts/out/handoff/2026-11-29-stars-humanized/gate.mjs batch-overlay.json --all
