# Domains, Energy Blueprint and seat readings · rewrite batch report (2026-12-03)

Written to `BATCH_BRIEF.md`. Nothing is landed: no station, code, gate or generated file was edited, and nothing is committed.

| File | What it holds |
|---|---|
| `batch.json` | 545 units, the landing set: `{id, ruling, key, file, old, new, note?}`. `old` was read from the live station by script on 2026-12-03. |
| `batch-new-keys.json` | 39 new keys that need resolver code (DOM-5, DOM-6 and two riders). Not part of the landing set. |
| `batch-tools/overlay.json` | The landing set as a gate overlay (`{units:[{key,text}]}`). |
| `batch-tools/gate-new-keys.json` | The new keys and the four season readings, with a kind for each, for `tools/domains-gate/gate.mjs`. |
| `batch-tools/page-check-approx.mjs` | The per-page repetition check used here (see "Per-page check"). |

## Units per ruling

A unit touched by two rulings is written once and counted under each, so the rows add up to more than 545.

| Ruling | Named by the audit | Written | Note |
|---|---|---|---|
| P-1 | 26 | 31 | All 26, plus 5 with the same breach that the audit's list missed. |
| P-4 | 160 recognitions, 55 readings, about 96 shadow and turn lines | 301 | 152 recognitions tagged P-4 (all 160 are off the skeleton, the other 8 under P-1, DOM-2 or a MINOR), 50 readings, 99 shadow and turn lines. |
| DOM-1 | about 18 | 36 | All 20 Hour cards read in full. |
| DOM-2 | 13 and one gap row | 18 | The 13, the gap row, and 4 more that carry the banned words or the idea. |
| DOM-3 | about 85 sentences of the shape | 42 units | Every card now holds at most one, none closes a domain paragraph, none repeats the card's turn line. |
| R4-16 | 1 | 1 | Reading only. The season table is engine work (below). |
| AU-5 (D-003) | 13 in a sample of 62 | 28 | All 120 decade lines read (the station holds 120, not 117). |
| MINOR | 102 stand | 88 findings, 98 units | Of the other 14: 10 left out (below), 2 written as new keys, B-018 is R4-16, S-022 is superseded by X-010. |
| DOM-5 (new keys) | 18 | 18, plus 2 rider templates | `batch-new-keys.json`. |
| DOM-6 (new keys) | about 21 | 19 | 15 `.lived_past` and 4 past versions of base lines (why 19, below). |

Eighteen units in `batch.json` and six in `batch-new-keys.json` are the owner's sample lines, reused word for word (checked by script against `samples.json`: no mismatch). Each says so in its note.

## Gate results

Run from `Elementum_App/`, with the whole landing set laid over the live station.

| Gate | Result |
|---|---|
| `node tools/qa-domains-gate.mjs --au --with <overlay>` | PASS: 1138 units clean. |
| `node tools/qa-seat-gate.mjs --with <overlay>` | PASS: 650 seat units clean. |
| `tools/domains-gate/gate.mjs`, every AU rule on, over the 39 new keys and the 4 season readings | 2 problems, both expected (below). |
| Law scan by script over all 584 new texts (dash, colon, semicolon, italic marks, hedges, "you can", fate words, the nouns Catalyst and Friction) | Clean. |

The two expected problems on the direct gate run:
1. `family need.hidden: 1 of 6 units close on ", and you"`. The one unit is the owner's sample (`season_job.loosens.hidden`), kept as written. The cap is one in eight, so a family of six allows none. The other 17 lines avoid the close. Either the cap is read against the three states together when DOM-5 lands, or that sample line loses its ", and you".
2. `family season: 1 of 4`. This is an artefact of gating four readings alone. The close is in the live text of `SEASON geng.yin` and was not added.

Something the coordinator should know: the wrapper does not walk the season readings. Run over all 120 live season readings, the core gate already fails on three word budgets (`ding.chen` 61, `ding.xu` 65, `geng.si` 61) and on the close cap (33 of 120). The batch does not change those counts and does not touch those units.

## Per-page check (P-4)

`ComparativeAnalysis/Prompts/audit/pages.mjs` builds from the generated content modules, which this batch may not edit, so the check is approximated. `batch-tools/page-check-approx.mjs` builds one page per seat and domain (160 pages: headline, How you are, the lived beat, then the seat card's teaser, reading, domain paragraph, low turn line, The People, the shadow and the health line) and runs `checkPage` from `audit/page-check.mjs` on the live text and on the overlay.

| Measure | Live | With the batch |
|---|---|---|
| Pages where How you are and the seat reading both hinge on Because or Since | 132 | 0 |
| Cards where two or three of the shadow and the two turn lines open on When, If or Once | 64 | 0 |
| Pages with "because" more than once | 156 | 37 |
| Pages with "since" more than once | 20 | 14 |
| Pages with "and you" more than once | 133 | 150 |
| Pages where "You" opens over 40% of sentences | 83 | 123 |
| Pages with an "In later …" opener three times or more | 4 | 10 |

The last three rows move the wrong way and are the cost of the pass. Taking "Because X, you …" and "When X, you …" off the front of a sentence puts "You" there. DOM-1's era openers add "In later life" to Hour cards. A re-audit will see both.

How far the pass went:
- **Recognitions: all 160 changed.** Only the second sentence, the hinge, is rewritten; the claim and the close stand (8 units were rewritten more widely under P-1, DOM-2 or a MINOR). No recognition opens a sentence on Because or Since. The hinges now: the cause stated plainly and then the act (121), "which is why" (14), a participle or "which" clause (19), "enough to" or "so … that" (5), the act first (1). A first pass left "which is why" on 57 units; that was a new skeleton, and 43 were rewritten again.
- **Seat readings: 50 changed for P-4**, 63 touched in all. No reading opens a sentence on Because or Since. 59 of 70 held one (56 in the second sentence).
- **Shadow and turn lines: 123 changed**, 99 of them for P-4 alone. The live station had 46 cards with all three opening on When, If or Once and 18 with two, so 110 lines had to move, plus two that opened on Whenever and Until. Now 68 cards have exactly one such opener and 2 have none. A first pass opened 31 of the new lines on "You let"; 25 were rewritten again, and 6 remain.
- The smaller frames the report lists under P-4 ("By your teens" in Year beats, "The cost is …" in readings, "keep" on Blueprint pages) are not in this batch. They need their own per-page pass on built pages.

## By ruling

**P-1 (31 units).** All 26 named units are written: the 19 Day-seat units from X-001, `pianyin_day_branch` Mind recognition, the Family decade line and the two Family year lines, `GOD zhengcai · missing`, and the two turn lines of `bijian_day_branch`. Five more with the same breach are added and marked "Not in the audit's list of 26": `shangguan_day_branch` Mind recognition ("You give a partner your best ideas"), `piancai_day_branch` reading ("a quiet weekend with a partner"), `qisha_day_branch` high turn line ("a partner you love under siege"), `zhengguan_day_branch` Family lived beat ("the household's promises"), and `GOD shishen · year_domain.Family` ("the household gathering"). Love units keep "a partner", as the ruling allows.

**DOM-1 (36 units).** Turn lines 16, The People 9, domain paragraphs 7, readings 4. Every Hour-seat field now has an era phrase in its first sentence or says nothing that is false at 22, and each "try this" is something to do this week or this month (five "this year" lines became "this month"). Nine The People and Family fields named the Hour Gate's younger people with no era; their first sentence now opens on it. Hour-seat recognitions and beats in `domain_climb` are not part of the seat card and were not swept for DOM-1.

**DOM-2 (18 units).** The 13 named units and the gap row. Four more: `zhengcai_hour_stem` reading ("you set money aside for others years before they need it"), `zhengcai_hour_branch` The People ("your quiet arrangements"), and `bijian_hour_stem` reading and Family lived beat (the word "affairs", there meaning the reader's own business, taken out because the gate will ban it in Hour-seat text). After the batch no Hour-seat unit holds "affairs", "arrangement", "set aside for", "learn only later", "go where you direct" or "papers" (checked by script).

**DOM-3 (42 units).** A broad pattern finds 131 sentences of the shape on the live cards; read one by one, the ones that prescribe a condition ("you do best with", "you stay well when", "you last longest with") were cut to one per card, none as the close of a domain paragraph. Three health lines gave the remedy of a turn line on the same card and were rewritten (`piancai_month_branch`, `qisha_hour_branch`, `shishen_year_branch`). Where an old close gave a remedy, the new close states the habit the remedy answers, as the sample does. Sentences that state a drive ("you feel most alive under pressure") or a past fact were not counted as best-when sentences. Each note says which field keeps the card's one.

**R4-16 (1 unit).** `SEASON xin.zi · reading`, the sample line.

**AU-5, D-003 (28 units).** The 13 named lines and 15 more whose first clause had the world as its subject or used the "You have X -ing" form the auditor warned against (`jiecai` Wealth heavy ahead, `qisha` Career heavy ahead). The gate's AU-5 rule already passed all of them through its ", and you" allowance, so the gate does not catch this; the check here was by reading. Three more decade lines are in the batch under their MINOR ids (X-022 twice, D-030) and one under P-1 (D-012).

**MINOR (88 findings, 98 units).** Auditors' drafts are used as filed except where a law or the gate refused them, and each such change is in the unit's note: ", so" removed (5 drafts), a draft over its word budget (`SEASON jia.you`, `SEASON geng.yin`, X-007), "a mentor" in a Horizon note (the Sage's reserved word), a draft that failed AU-2 (D-026), three drafts that closed on ", and you" past the family cap (D-015, D-018, D-011), and "without friction" (S-030) changed to keep the noun off the page. X-018 named eight Month lived beats and filed one draft; the other seven are written to its rule. X-016: five Day health lines are rewritten in the character's own force and the Artisan and the Sage keep the home line, as the finding allows. For `piancai_year_stem` Family paragraph, X-010's draft is used and S-022's is not, because S-022's still reads as the Rival.

## Left out, and why

| Item | Why |
|---|---|
| S-012 (`shishen_year_stem · turn_catalyst`) | Held on 2026-12-01. Not touched; that card's P-4 change is carried by its shadow and high turn line. |
| The Blueprint intro line (UX-R1b A) | Moved behind a Codex door. Not touched. |
| D-005, the shared sentence `TEMPLATED tpl_depth · seat.heavy_decade` | AU-11 approved that sentence word for word, and a MINOR is not a ruling that names it. The other half of D-005 (the Steward's forward beat) is in the batch. |
| B-028 (seven `status.formed.cured` fallback notes) | The fix is to retire them once every cured case has a path note. That needs a resolver check, not a rewrite. |
| B-007, the family-keyed notes (`officer`, `output`, `seal`, `wealth`, including `wealth · status.strained.peers`) | The fix is to retire them if no chart reaches them. The three `qisha_ge` notes and `zhengcai_ge · status.strained.peers` are rewritten. |
| D-004, B-010, B-011, B-012, B-015, B-023, B-026, B-027, X-023 | Engine and composer findings. |
| B-021, B-024 | Written as new keys (riders of DOM-5), since both need resolver code. |
| DOM-B4, DOM-B7 | Code rulings, not in this section's writing list. |
| "By your teens", "The cost is …", "keep" on Blueprint pages | Smaller P-4 frames; see "Per-page check". |

One landing note: `STRUCTURE zhengcai_ge · status.strained.peers` drops its three slots (`{breakers}`, `{stand}`, `{gods}`) on purpose, on the pattern of its live twin `piancai_ge · status.strained.peers`, as B-007 asks. The resolver's fill becomes a no-op. It is the only unit whose slots change.

## New keys and the resolver change each needs

**DOM-5, 18 lines: `TEMPLATED tpl_depth · season_job.<warms|cools|moistens|loosens|cuts|banks>.<shown|rooted|hidden>`.**
- Engine: a job for each asked stem in each season cell (a small table beside `src/engine/depth/seasonTable.js`, built from `research/qiongtong-tiaohou.json`).
- Resolver: `src/components/reading/depthResolve.js` line 283 reads `season_job.<job>.<state>` where it reads `GOD <god> · season_need.<state>` today. The label keeps the character.
- Gate: `tools/qa-domains-gate.mjs` section 5 walks the new keys (kind `season_need`, family `need.<state>`). The 30 character-keyed lines retire. X-020 and X-021 fix two of those 30 in `batch.json`, because they print until this lands.
- Rider, `TEMPLATED tpl_depth · season_need.none` (B-024): printed when every stem the season asks for is absent.
- Rider, `TEMPLATED tpl_depth · bridge.season_breaker` (B-021): printed when an asked stem's character is the one that breaks or strains the structure.

**DOM-6, 19 lines: `TEMPLATED tpl_depth · bond.<kind>.<gates>.lived_past`.**
- 15 past versions of the `.lived` lines whose later gate is the Month or Day Gate (`month_day` ×6, `year_day` ×6, `year_month_day`, `clash.year_month`, `frame.year_month`).
- 4 past versions of the undated `year_month` base lines that have no `.lived` (bind, harm, punish, selfpunish), read from 35 on. The report's "up to 6" counted clash and frame twice; they are among the 15.
- Resolver: `depthResolve.js` line 307, one condition: when the reader's age is past the end of the bond's later gate (34 for Month, 47 for Day) and a `.lived_past` unit exists, read it.
- Gate: the wrapper's bond pattern (`(lived|coming)`) and the core gate's `base()` take `lived_past` as well.
- The past versions state no partner as a past fact ("the people closest to you", "someone close", "your closest bond"), as the sample does.

## Engine and gate work this batch points to (listed, not done)

1. **R4-16.** `research/qiongtong-tiaohou.json`, 辛 born in 子: `primary` is `["壬","丙"]` and becomes `["丙","壬"]`. Rebuild `src/engine/depth/seasonTable.js` with `tools/build-season-table.mjs` and refresh the depth goldens.
2. **DOM-5 and DOM-6** resolver and gate changes, above.
3. **Gate rules the rulings ask for, which the batch already meets:**
   - DOM-1: an Hour-seat field carries an era phrase in its first sentence or no age-bound word.
   - DOM-2: the banned words in Hour-seat text.
   - DOM-3: the best-when shape, once per card and never as a domain paragraph's close.
   - P-4: at most one When, If or Once opener among the shadow and the two turn lines; no sentence of a recognition or a reading opening on Because or Since.
   - AU-5: a decade sentence whose first clause has the reader as its subject (the present rule lets ", and you" stand in).
   - P-1: "household", "your home is", "with a partner" in Day-seat units outside Love and in Family decade and year lines.
4. **Landing.** Station first, old text to `__ore`; then `build-domains-content.mjs`, `build-depth-content.mjs` and the positions module, and `npm run check`.
