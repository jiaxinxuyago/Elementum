# Step 5d: REPORT.md from findings.json, tweaks.json, tweaks-checked.json, scores.json, lead-notes.json.  python3 report.py
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
J = lambda f: json.load(open(HERE + f, encoding='utf8'))
F = J('findings.json'); T = J('tweaks.json'); C = {t['id']: t for t in J('tweaks-checked.json')}; S = J('scores.json'); L = J('lead-notes.json')
by = {g['id']: g for g in F}; kept = [g for g in F if g['status'] == 'kept']
cell = lambda s: re.sub(r'\s+', ' ', str(s)).replace('|', '\\|')
n = lambda sev: sum(g['severity'] == sev for g in kept)
su = S['surfaces']
o = []
o.append(f'''# Domains, Energy Blueprint and seat readings · Beta 1 content audit · report (2026-11-30)

Section lead's consolidation of four sealed reports (`audit/sample-D.md`, `sample-B.md`, `sample-S.md`, `cross.md`). This is a re-score on a sample, after the AU batch (AU-1 to AU-16 A, 746 units) and the R4 rulings landed. No content was changed and nothing was committed.

**In one paragraph.** The section is better than on 2026-11-29 on every surface, and no sampled Domains or Blueprint page scored lower than last time. The voice laws now hold to the letter across all 1,996 distinct units: the lead's scan and the cross-reader's count found no dash, colon, semicolon, digit, hedge, banned word, "should" or imperative outside the turn lines; the one phrase left is "you can", in 15 units, most of them comparatives (section 4). What is left is of three kinds. First, composition and engine: the page composer and the Blueprint rules still set two true lines side by side that contradict each other. Second, age: Day-seat and Hour-seat text is written for one age and shown to every age. Third, sameness: a few sentence skeletons carry most of the seat text. {n('MAJOR')} MAJOR, {n('MINOR')} MINOR and {n('TWEAK')} TWEAK findings stand after merging; {len(T)} TWEAKs are verified and ready in `tweaks.json`.

## 1 · Scores

90 pages scored (30 Domains, 30 Blueprint, 30 of the 70 seat readings), plus D999 and B999 read raw and a cross-read of every distinct unit. The sample holds the pages that scored lowest on 2026-11-29 on purpose (16 Domains, 12 Blueprint, 10 seats), so the fair comparison is like for like: the same chart and domain, then and now.

| Surface | Pages | Mean B now | Last, full set (2026-11-29) | Like for like: now | Like for like: last | Pages matched |
|---|---|---|---|---|---|---|
| Domains | 30 | **{su['Domains']['B']}** | 3.44 (240 pages) | {su['Domains']['B_on_matched']} | {su['Domains']['last_B_on_matched']} | {su['Domains']['matched_pages']} |
| Blueprint | 30 | **{su['Blueprint']['B']}** | 2.84 (160 pages) | {su['Blueprint']['B_on_matched']} | {su['Blueprint']['last_B_on_matched']} | {su['Blueprint']['matched_pages']} |
| Seat readings | 30 | **{su['Seat readings']['B']}** | 3.33 (70 pages) | {su['Seat readings']['B_on_matched']} | {su['Seat readings']['last_B_on_matched']} | {su['Seat readings']['matched_pages']} |
| Section (all three) | 90 | **{S['section']['mean_B']}** | | {S['section']['mean_B_on_matched']} | {S['section']['last_mean_B_on_matched']} | 85 |
| Domains + Blueprint | 60 | **{S['section']['mean_B_domains_blueprint']}** | 3.20 (400 pages) | | | |

Read these with three cautions. A different auditor scored each run, so part of any gap is the scorer. The sample is 30 pages a surface, scored in whole numbers. And the full-set figure and the sample figure are not the same population, which is why the like-for-like columns are there.

| Surface | A1 | A2 | A3 | A4 | A5 | B | C | D | A1 like for like: now | last |
|---|---|---|---|---|---|---|---|---|---|---|
''' + '\n'.join(f"| {k} | " + ' | '.join(str(su[k][c]) for c in ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']) + f" | {su[k]['A1_on_matched']} | {su[k]['last_A1_on_matched']} |" for k in ['Domains', 'Blueprint', 'Seat readings']) + '''

- **Domains:** 22 pages at B 4, 8 at B 3. Of the 27 matched pages, 20 rose and 7 held. The eight at 3 are the pages with no seat in the reader's current gate (D007, D015, D035, D041, D079), where "each decade sets …" is the actor, and the joined-gate pages (D018, D144, D235).
- **Blueprint:** 18 pages at B 4, 12 at B 3. Of the 28 matched pages, 24 rose and 4 held. Accuracy is still the weak score: six pages have A1 2 (B074, B092, B095, B104, B143, B157), most from a contradiction the engine composes (section 6). C is the lowest criterion in the section (2.83): the season-need lines and the word "keep".
- **Seat readings:** 2 pages at B 5, 17 at 4, 11 at 3. Of the 30 matched, 13 rose, 14 held and 3 fell by one (S013, S026, S038). The rise in B is the smallest of the three (3.30 to 3.70 on the same cards) while accuracy rose most (A1 3.53 to 4.07): the cards are truer, and what holds B down is structural (one age, one claim said five times, advice as description).
- **The cross-reader's scores** (no pages): every character 4 or 5 on truth to its classical nature; the Alchemist and the General the most consistent; the Sage 3 on "the same force everywhere" (X-005). Gates: Year 5, Month 4, Day 3, Hour 4. Domains: Social and Mind 5, Family 3, the rest 4.

Per-page scores, verdicts and last scores are in `scores.json`.

## 2 · MAJOR findings, as owner rulings

Fourteen MAJOR findings stand. Two are the same question as rulings already with the owner (P-1, P-4) and are not asked again. One needs no question because AU-5 already rules it. The other eleven fold into seven new rulings, DOM-B1 to DOM-B7. A small eighth question, R4-16, comes from a MINOR.

### Already with the owner

**Covered by P-1** (past and present lines must not state a partner or a household as fact) · D-002 with X-001.
The Day Gate counts as always reached, so its text is shown from 18. Outside Love it tells readers under 35 that they run a household or share a home. "You run your household on clear duties and fair rules, and the people in it know what to expect" is shown at 23 (D146). "You keep the household accounts this year and see to family property" is shown at 25 (D144).
*What P-1 would add from this section:* 26 units. Nineteen Day-seat units outside Love on eight of the ten Day seats (5 recognitions, 2 "so far" lived beats, 5 seat readings, 6 seat-card domain paragraphs, 1 health line), `POSITION pianyin_day_branch · domain_climb.Mind.recognition`, three Family decade and year lines (`GOD shishen · decade_lines.Family.heavy.ahead`, `GOD zhengcai · year_domain.Family`, `GOD zhengguan · year_domain.Family`), `GOD zhengcai · missing` (B-025) and the two turn lines of `POSITION bijian_day_branch` (S-009). Six more Day health lines would follow if DOM-B4 is ruled A (X-016). Rewrites for seven of the 26 are filed (D-012, D-014, D-024, D-025, B-025, and the two lines of S-009). One Love line, `POSITION zhengyin_day_branch · domain_climb.Love.lived` (D-023), states a partner in a "so far" beat; P-1 leaves the Love domain its "a partner", so it stays a plain MINOR rewrite. The corpus already holds the pattern: "Any home you share runs smoothly once the work in it is split clearly".
*Two forward beats* (D-006, X-026) state a partner or forecast an outcome in lines about what is ahead. P-1 keeps "a partner" there, so they stay as plain MINOR rewrites under AU-3 and DOM-P2.

**Covered by P-4** (repetition down one page: a rewrite pass under a per-page check on openers and frames) · X-003.
Three skeletons carry the seat text. All 160 "How you are" recognitions run "claim. Because (or Since) cause, you act. You close." 55 of 70 seat readings put the same Because sentence second, so a Domains page says it twice (How you are, then the seat card). On 48 of 70 seat cards the shadow and both turn lines all open on When, If or Once.
*What P-4 would add from this section:* the per-page check extended to the seat card and to a Domains page with its seat card; about 35 seat readings (the cause moved off the second-sentence "Because" on half the seats); about 96 shadow and turn lines (two of the three on each of the 48 cards); and a varied hinge across the 160 recognitions, by character. Smaller frames that ride with it: "each decade sets …" on 14 of 30 Domains pages (D-009, D-010), "By your teens" in 27 of 43 Year lived beats, "The cost is …" in 8 of 30 readings, "keep" five times or more on 15 of 30 Blueprint pages, and D-031, S-029, S-031.

**P-3** (what a reader under 16 sees). Nothing new from this section. AU-5 already hides a decade lived mostly before 16 on Career, Wealth and Love. One edge case for whoever lands P-3: on D018 a Career decade that ran from 12 to 21 passes the midpoint rule and reads as adult work ("Unusual work suited you"); D-003's rewrite of that line also fits a school-age reader.

**Ruled already, no question** · D-003 (AU-5 A).
13 of the 62 decade lines in the sample still open on the world ("Rules and rank pressed on your work", "Safety kept you in one place too long"), mostly heavy lines. Size: the 13 units named, then a subject check added to the Domains gate and run over all 117 decade lines. The auditor's caution stands: "You have demands piling up" keeps the world as the actor and should not pass.

### New rulings

**DOM-B1 · The Hour seat card is written for one age and shown to every age** · S-001 (with S-008, S-024, S-025, S-040, S-041, X-005).
*Question:* an Hour seat card is shown from 18. Should every field on it be true at any age?
*Example:* "Accept the next board invitation, because in your Late Chapter this work suits you." is the one thing to try for an Underfueled reader of 22. "Once you get there … By then you ease off" is read by a reader of 50 who is there.
- **A (recommended):** every Hour-seat field either opens on the era with the reader as subject ("In your Late Chapter you …", "In later life you …") or is true at any age, and an Hour turn line names something a reader of 22 can do this month. The seat gate checks it.
- B: age-chosen versions of the Hour card (before 48, from 48), as R13 did for the beats. More text and a resolver change.
- C: leave as is.
*Size:* 9 units found on 6 of the 10 Hour cards sampled; the other 10 Hour cards were not read, so expect about as many again (about 18 units), plus one gate rule. Seven rewrites are filed. This also answers the still-open follow-up DC-018 (a reader of 48 or 49) for the seat card, though not for the Domains beat.

**DOM-B2 · The Late Chapter as putting affairs in order** · X-002 (with S-026, D-033).
*Question:* AU-4 took out death, estate, inheritance and grief. Thirteen units keep the same idea without the words. Does AU-4 cover the idea?
*Example:* "You mean to put your affairs in order and keep putting it off, with papers still unfiled." "They learn only later how much of their footing you paid for."
- **A (recommended):** yes. At the Hour Gate the Steward spends, keeps and enjoys now, and the Magistrate keeps promises and holds roles now. Neither arranges, sets aside or settles for a time after. The gate bans, in Hour-seat text, "affairs" (settled, in order), "arrangements" that outlast the reader, "set aside for", "learn only later", "go where you direct" and "papers".
- B: rewrite only the four plainest lines and leave the provider framing.
*Size:* 13 units at three seats (`zhengcai_hour_branch`, `zhengcai_hour_stem`, `zhengguan_hour_branch`) and one gap row, plus the gate words. The other eight characters' Hour seats are clean.

**DOM-B3 · Advice dressed as description** · S-002 (with S-023, S-037).
*Question:* AU-12 keeps advice to the two turn lines, and the gate catches imperatives and "should". Is "You do best with separate accounts and plans written down, even in love" advice?
*Example:* 36 sentences on 24 of the 30 sampled cards take the shape "you do best / stay well / last longest / feel sharpest when X". Most close a domain paragraph or a health line, and on S029, S033 and S046 the remedy is the one the turn line gives two fields later.
- **A (recommended):** a best-when sentence is allowed once per card, never as the close of a domain paragraph, and never with the remedy a turn line on the same card carries. The close of a paragraph says what the reader does. The seat gate checks the shape.
- B: allowed anywhere except where it repeats the card's own turn line (about 6 units).
- C: it is description; leave it.
*Size:* 36 units in 30 cards, so about 85 across the 70 (teaser, reading, domain paragraphs, health line), plus one gate rule.

**DOM-B4 · Health said twice on a Health-ruling seat** · S-003 (with X-016).
*Question:* on a seat that rules Health the card shows the Health paragraph and the health line, and on all six sampled the line repeats the paragraph. Which one stays?
*Example:* S046: "pushing through strain and noticing the cost late" beside a health line that says the same; the claim is on the card five times.
- **A (recommended):** the card hides the health line on a seat that rules Health. Code only, in the seat card, and no text is lost for the other 57 seats.
- B: keep both and rewrite the 13 lines to carry a different body habit from the paragraph (the paragraph on energy, the line on sleep).
*Size:* A is one condition in the seat card. B is 13 units. Either way X-016 stands as a MINOR batch: seven of the ten Day-seat health lines are one sentence ("your energy follows the mood at home") and want one line per character (6 or 7 units; P-1 touches them too).

**DOM-B5 · The season-need lines** · B-004 (with X-020, X-021, B-021, B-024).
*Question:* AU-6 rebuilt these as one line per character and state. They now restate the "in plain view" or "inside" line for the same character on the same page, and they cannot say what the support does in this season. Rebuild by job, or trim?
*Example:* B095: need "In plain sight, you keep to the rules and the role you hold" beside plain view "the person others trust to follow the rules". B071: a season that asks for the sun, answered with "money earned and kept with care … gives your season firm ground".
- **A (recommended):** key the need line by what the stem does in the season (warms, cools, moistens, loosens, cuts, banks) and by state: 18 lines that say what the reader does with warmth or with a check. The character stays in the label. Engine: a job per stem per season cell, which the season table already implies.
- B: keep the 30 character-keyed lines, drop the trait clause part 3 owns, and vary the tail so no two need lines on a page share a frame.
- C: leave as is.
*Size:* A is 18 new units, about 30 retired, and a small table in the engine. B is 30 rewrites. Two chart-word slips (X-020, X-021) are fixed either way. Two smaller templates ride along: a line for the page where every asked stem is absent (B-024, 3 of 30 pages), and a bridge for the page where the season asks for the character that strains the structure (B-021, 2 pages).

**DOM-B6 · A bond line for a reader who has left the chapter** · B-003 (with B-032).
*Question:* R13 gave the Month and Day seat beats a past version for a reader who has left that gate. Should the bond lines have one?
*Example:* "In your Home Chapter, you have let your job and your home draw on one circle of people" is read at 49, 63 and 64. "Your family never quite approves of the work you choose" is read at 64, in the present tense.
- **A (recommended):** R13 extends to the bonds: a `.lived_past` version in the simple past for a bond whose later gate is the Month or Day Gate once the reader has left it, and a past version of the undated Year and Month lines from 35 on.
- B: put the 15 `.lived` lines that end at the Month or Day Gate in the simple past for everyone (no engine change; slightly wrong for the reader still inside the chapter).
*Size:* A is 15 new `.lived_past` units, up to 6 past versions of the Year and Month base lines, and one condition where the key is chosen (`depthResolve.js` line 290). B is 15 rewrites. B-032 (in `tweaks.json`) already puts the one Rising Chapter line in the simple past, which is right under either option.

**DOM-B7 · Five engine and composer fixes, as one batch** · D-001, B-001 (with B-010, B-011, B-012), B-002, B-005 (with B-023), B-006.
*Question:* five places where the code sets two lines side by side that contradict or repeat each other. Fix all five now, each with a golden case?
*Examples:*
1. D-001: two seats in one gate. "How you are" reads the higher-ranked seat and the joined block reads the first seat's beat. D074: "You save less than you mean to in good years and lean ones alike" then "keeping to the plan in lean months and good ones".
2. B-001: R2 skips a pairing the STATE names only for the breakers. A state formed by the seal still prints 杀印相生 or 官印相生, and a state can overrule a pairing that still prints. B095: "the credit goes elsewhere" then "promotion comes on your record".
3. B-002: the AU-14 bridge names a whole element where the season avoids one stem. B092: "The month's first need is Water in full flow" then "Your chart is built on Water, and your birth season asks you not to take on more of it."
4. B-005: an idle self structure is offered only officer decades as its remedy. B157, aged 44: strained, and the only cure ended in 2010.
5. B-006: 建禄, 月劫 and 月刃 read "formed" as soon as an officer is present and never test 伤官见官. B015: formed, with the Virtuoso on the month stem beside the Magistrate on the year stem.
- **A (recommended):** all five, as the auditors propose (section 6 has each rule, file and line), each with a golden chart, on the dev site first as R1 and R2 were.
- B: the three that print a contradiction (1, 2, 3) now; the two rule changes (4, 5) after the owner has seen their condition table.
*Size:* code in three files, about seven new or changed rules, and 3 to 5 new units (a strained note for the self structures with a struck officer, a second bridge template, a `.lived` rescue that says what the reader does now).

**R4-16 · 辛 born in 子: Fire or Water first** · B-018 (MINOR).
*Question:* the season reading for 辛 born in midwinter asks for Water first and the sun second. 穷通宝鉴's summary table and both commentaries put 丙 first ("冬月辛金，不能缺丙火温暖"); the body text says 壬丙两透 with no order, and the code kept the text's order. Which?
- **A (recommended):** 丙 first, 壬 second, as the table and both commentaries read. One season cell and one reading (the rewrite is filed).
- B: stay as coded.
This is not one of the fifteen R4 cases. The auditor's other season doubt, B-019 (己 born in 戌), is R4-9, which the owner kept as coded, so it is dropped.
''')

# MINOR
o.append(f'''## 3 · MINOR findings, with rewrites

{n('MINOR')} MINOR findings stand. Each rewrite is the auditor's proposal for the whole unit; the lead has not gated the MINOR rewrites, and the coordinator's landing gates them. "Rides with" names the ruling a finding waits on; the rest are free to land in one polish round, as MN A did. Engine items are marked and repeated in section 6.

| id | Rides with | Key | What is wrong | Fix |
|---|---|---|---|---|
''' + '\n'.join(f"| {g['id']}{' (+' + ', '.join(m['id'] for m in g['merged']) + ')' if g.get('merged') else ''} | {g.get('ruling', '') + (' · engine' if g.get('engine') else '')} | {cell(g['key'])} | {cell(g['problem'])}{' **Lead:** ' + cell(g['note']) if g.get('note') else ''} | {cell(g['fix'])} |" for g in kept if g['severity'] == 'MINOR'))

# TWEAK
tk = [g for g in F if g['severity'] == 'TWEAK' or g['id'] in ('B-033', 'B-034')]
o.append(f'''

## 4 · TWEAK findings

23 TWEAKs were filed. Each was checked by `verify_tweaks.py`: the quoted words stand verbatim in the station at that key, the replacement differs and keeps its slots, and the replacement passes the section's own gate (`qa-domains-gate.mjs --au` for Domains and Blueprint units, `qa-seat-gate.mjs` for seat fields, both with `--only`), which holds the laws and each field's budget. **{len(T)} are verified** and written to `tweaks.json` as {{id, key, file, path, old, new}}. Seat fields other than the Domains beats are mirrored in `Elementum_App/src/content/positions.js`, and the replacements keep that file's curly apostrophe.

| id | Key | Old | New |
|---|---|---|---|
''' + '\n'.join(f"| {t['id']} | {cell(t['key'])} | {cell(t['old'])} | {cell(t['new'])} |" for t in T) + '''

**Notes on four of them.**
- B-030 restores the `{when}` slot. Last run's TWEAK CR-043 typed "this decade" over it, so every chart has read "this decade" whatever its label says (B143: decades of 2045 and 2055). The three sister units and the engine use `{when}`.
- B-035 and B-036 are family-keyed structure notes on B999. The Domains gate does not know that key shape and checks nothing on it (the gate gap FOLLOWUPS.md already lists), so these two were checked by hand: 35 and 33 words, two sentences, laws hold.
- B-032 is right whichever way DOM-B6 is ruled.

**Left out.**
- **S-012, a line the owner ruled word for word.** `POSITION shishen_year_stem · turn_catalyst`: the station records it under DOM-FW2 A ("the luck lines … shipped as shown"). The auditor's change ("banks down" to "runs low") passes every check; it is the owner's to take: "When your warmth runs low, you keep your charm but decline invitations. Accept three this month, because openings reach you only when you go out to meet them." No other TWEAK touches a defline, a WHY template or a line shown to the owner.
- **B-033, dropped.** The replacement fails the gate (a five-word run shared with `bond.bind.year_hour`), and the unit is one of the 35 undated base bond lines X-023 retires.
- **B-034, dropped.** The unit is one of the thirteen unreached notes B-007 rewrites, and the replacement keeps "The General" as its subject.

**"You can".** The lead's scan found the phrase in 15 units. The auditors filed five as TWEAKs: four are in `tweaks.json` (D-019, D-020, B-031, B-035) and B-034 is dropped. The cross-reader read all 15 and judged them comparatives or relative clauses ("further than you can explain", "a job you can stay in"), not the capacity form the law is aimed at, and filed none. The other eleven units (B-034's among them) are left as they are; the list is in `mechanical.json` if the owner wants the phrase gone outright.
''')

# systemic
o.append('''## 5 · Systemic patterns

Ranked by what a reader meets.

1. **Two true lines that contradict each other on one page (MAJOR, DOM-B7).** The joined gate on Domains (5 of the 5 sampled pages whose lead seat is in a joined gate; 2 contradict outright). Blueprint part 4 against the STATE (8 of the 16 pages that print a pairing: five repeat it, three contradict it). The bridge line against the season (2 of 7 bridge pages). Two missing lines that state the reader's outer life and are denied elsewhere on the page (B-008 on 4 of 9 pages, B-009 on 2 of 13). This is why Blueprint accuracy is still 3.23.
2. **Text written for one age, shown to all (MAJOR; P-1, DOM-B1, DOM-B6).** The Day seat gives a household to a reader of 23. The Hour seat card gives a board invitation to a reader of 22. A bond line says "you have" of a chapter the reader left twenty years ago. Nine Month lived beats give a student a run of jobs and promotions (X-018). The cause is the same each time: one text for a gate, whatever the reader's age.
3. **A claim said several times (MAJOR; P-4, DOM-B3, DOM-B4, DOM-B5).** Health twice on every Health-ruling seat. The season need restating the seen line. One idea in four or five fields of a card (7 cards). The seat-card paragraph restating the Domains beat (30 pairs in 24 seats share a five-word run; X-009, X-013, X-014 are near verbatim). The "you do best when" close.
4. **Three skeletons (MAJOR, P-4).** Recognition, seat reading and the three conditional lines, as counted under P-4 above.
5. **The Late Chapter as provision (MAJOR, DOM-B2).** 13 units at two characters' Hour seats.
6. **Decade lines with the world as the subject (MAJOR, ruled by AU-5).** 13 of 62.
7. **Characters that borrow a neighbour's claim (MINOR, local).** The ten hold apart overall. The slips: two Twin teasers and one Twin decade read as the Rival (X-008, X-009, X-022); the Horizon's Year-stem Family as the Rival (X-010); the Steward's Month-stem Career as the Magistrate (X-019); one Virtuoso turn line as the Artisan (X-012); six Horizon structure notes that are the Steward's with the noun swapped (X-015); and "agree it or write it down first" as the money remedy for the Twin, the Rival and the Horizon alike (about 15 units).
8. **Fallback units nobody reaches (MINOR).** 13 state notes that open on a character's name (B-007), 7 formed notes on one "Something in your chart …" frame (B-028), 35 undated bond lines that still state a partner or children (X-023). No sampled chart prints them. Retire them so a missing key fails the coverage check and never prints the old line.

**What the AU batch closed, as this run saw it.** No auditor filed a state or pairing that contradicts the page's band (AU-1). No lived beat was filed for retelling "How you are" (AU-2). AU-3 and AU-4 hold to the letter on all 1,996 units. The no-hour missing lines are plain (AU-8), though with the hour unknown the list runs to six (B-026). The deflines and "the seat of your partner" were left alone by all four auditors, as ruled. A 15-cell check of the season readings against 穷通宝鉴 with the R4 rulings found no error; auditor B found three season readings to tighten (B-016, B-017, B-020) and the one open case above.

## 6 · Engine and code matters

Each with file and line (under `Elementum_App/src/`), and whether the lead confirmed it in the code. "Confirmed" means the lead read the lines and they do what the finding says; the fix itself is not written or tested.

| # | Finding | What happens | Where | Confirmed in code | Proposed rule |
|---|---|---|---|---|---|
| 1 | **D-001** (MAJOR, DOM-B7) | Two seats in one gate: "How you are" reads the highest-ranked opened seat; the joined block keeps the first seat's beat and drops the other. | `components/reading/domainsResolve.js` line 105 (lead by SLOT_RANK), `components/reading/depthResolve.js` lines 326 to 334 (the join) | Yes, both. The contradiction itself is read from the pages (D074, D235). | When the lead seat sits in the joined gate, the joined block takes the lead seat's beat. A page check flags a joined block whose beat seat is not the recognition seat. |
| 2 | **D-004** (MINOR) and the lead's own note: the joined label | The label takes the first seat's "in plain view" for both seats, and names one character twice ("The Steward and the Steward in your Month Gate"): 16 of the 100 joined labels on the 240 pages, and all 10 joined labels in the sample carry one or both slips. | `depthResolve.js` line 319 (meta) and line 331 (name) | Yes. | "The Artisan at your Month Gate and the Magistrate inside it"; "The Twin, twice in your Month Gate". |
| 3 | **B-001**, with B-010, B-011, B-012 (MAJOR, DOM-B7) | A pairing is skipped only when the state's breaker names it. Cures and overruled pairings still print. | `engine/depth/pairings.js` line 62 (STATE_PAIRING holds five breakers), `depthResolve.js` line 281 | Yes. | Skip 杀印相生 and 官印相生 when an officer structure's state path is seal or officer; skip 食神制杀 under an Artisan `formed.cured`; skip 财官相生 under `strained.mixed`, `.general` or `.heavy`; print 枭神夺食 only when the Alchemist is on a stem or holds the month branch, and never when the state is formed on an output path. |
| 4 | **B-002** (MAJOR, DOM-B7) | The bridge fires when the season avoids a stem of the structure's character, and then names the whole element, which the same season may ask for through its other stem. | `depthResolve.js` lines 260 to 261 | Yes. | Do not print the bridge when a stem the season asks for has the avoided stem's element, or add a second template that names the kind. |
| 5 | **B-005**, with B-023 (MAJOR, DOM-B7) | An idle self structure's remedy is the officer only; `heavywealth` takes seal decades only. A `.lived` rescue says only that the years are behind the reader. | `engine/depth/chartDepth.js` lines 174 and 178 (idle), line 146 (heavywealth); `depthResolve.js` lines 198 and 231 to 237 | Yes. | Idle takes the nearest decade of officer, wealth or output and names it (子平真诠 论建禄月劫); heavywealth takes peer decades too; the `.lived` rescue adds what the reader does now. |
| 6 | **B-006** (MAJOR, DOM-B7) | The self structures return "formed" on the officer path as soon as an officer is present, with no 伤官见官 test. 月刃 counts an officer in a branch. | `chartDepth.js` line 171 (建禄, 月劫: `shows('正官')`) and line 176 (月刃: `has(...OFF)`) | Yes for the code. The two charts (B015, B145) are as the auditor read them from the pages; the lead did not recompute them. | On the officer path of 建禄, 月劫 and 月刃, apply the breaker test the officer structures use, with a strained note for that case. |
| 7 | **B-003** (MAJOR, DOM-B6) | One `.lived` bond text serves the reader inside the chapter and the reader who left it. | `depthResolve.js` line 290 (lived or coming by the later gate's start) | Yes. | A `.lived_past` key when the later gate is the Month or Day Gate and the reader has left it. |
| 8 | **Follow-up 2, open** · BC-012, BA-014, and B-015 this run | A three-gate 三刑 borrows the two-gate key of its first and last gate, and the same pair can print a second line. B127: a Year and Day clash and the 寅巳申 trio keyed to Year and Day, with opposite claims. | `depthResolve.js` lines 172 and 290 to 292 | Yes. No `bond.punish.trio` or `.full` key exists in `content/depth.js`. | A key of its own for the three-gate case, printed once; drop any pair line inside it; cap part 4 at four bond lines (B-015). |
| 9 | **Follow-up 3, open** · BB-28 | A three-gate or four-gate frame is labelled with two gates ("Hour joins Year · 巳酉丑"). 23 of 160 Blueprint pages. | `depthResolve.js` line 291 | Yes. | Label a frame by all its gates. |
| 10 | **Follow-up 5, open** · DC-018 | A reader of 48 or 49 reads an Hour lived beat that covers years of the Late Chapter. | `depthResolve.js` line 318 (`lived_past` only for the Month and Day Gates) | Yes. | An Hour "so far" version, or DOM-B1's rule applied to the Hour beats. |
| 11 | **Follow-up 7, open** · the seal and branch routes | `zhengguan_ge · status.formed.cured.seal` serves two classical routes; the self structures reach the `branch` route when output shows on a stem. Held by wording so far. | `chartDepth.js` lines 134 to 135 and line 173 | Yes. | Split the path only if the two need different words; rename or narrow the branch route. B-006 changes the same lines, so do them together. |
| 12 | **X-023**, with B-029 (MINOR) | A bond with no dated version falls back to the undated base line, and 35 base lines still state a partner or children. | `depthResolve.js` line 293 | Yes for the fallback. No sampled chart reaches a base line. | Retire the base lines so a missing version fails coverage. |
| 13 | **B-027** (MINOR) | "Earth alone carries two thirds of your chart" over a chart with a full 巳午未 and two Fire stems; the shares come from the energy engine. | not located | **No.** The lead did not trace the element shares. Auditor B flags the same chart for the energy section (a 庚 Day Master at one per cent Metal, banded Overfueled). | A full 三会 or 三合 weighs in the shares; until then print `strongest.two` where the structure's element is second and holds a full frame. |
| 14 | **B-026** (MINOR) | With no birth hour the missing list runs to six lines, each under the Hour Gate caveat. | `depthResolve.js`, the missing list (about line 255) | Seen on the pages (B019 six, B104 five); the cap is a design choice, not a bug. | Cap at three on a no-hour chart, one label for the rest. |

**The seven follow-ups the AU batch left** (source: `ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/FOLLOWUPS.md`, "Code or engine, not text", as counted in `05_OPEN_ITEMS.md`; last run's `rulings.json` holds the sixteen AU rulings, not these). Restated, not fixed:

| # | Follow-up | Did the AU batch close it? |
|---|---|---|
''' + '\n'.join(f"| {i['n']} | {i['id']}: {cell(i['what'])} | **{cell(i['state'])}.** {cell(i['evidence'])}{' New: ' + cell(i['new']) if i.get('new') else ''} |" for i in L['engine_followups']['items']) + '''

Three are closed (1, 4, 6) and four are open (2, 3, 5, 7). On 1: AU-11's join closed the two-pasts problem and opened D-001 and the label slips, rows 1 and 2 above. On 6: no auditor this run filed a state against its band, which supports the closure; it was not recomputed chart by chart.

**Not engine, but for the tools.** The Domains gate does not know family-keyed `STRUCTURE <family> · status.*` keys and passes them unread. The seat gate does not catch the best-when shape (DOM-B3), the estate euphemisms (DOM-B2), or an Hour field with no era (DOM-B1). The decade lines have no subject check (D-003).

## 7 · The best and the worst lines

**Best**
- "What you build fastest is respect, and what you lose first is rest." `POSITION qisha_month_branch · domain_climb.Career.recognition`. A strength and its price in one sentence.
- "By your teens you were known as the clever one or the odd one, and both were true." `POSITION pianyin_year_stem · domain_climb.Mind.lived`. Picked by two auditors independently.
- "You rewrite other people's work in your head and want your talent noticed without having to point to it." `GOD shangguan · seen.inside`.
- "A free afternoon needs a reason before you let yourself have it." `GOD shishen · missing`. A lack told as something the reader does.
- "What stays with you is a conscience that speaks in their accent." `POSITION zhengguan_year_branch · relations`.
- "Managers find you tiring and colleagues find you useful, and you are proud of being both." `POSITION shangguan_month_branch · reading`.

**Weakest**
- "A decade that weighs on this same side of you runs through those years, so you earn it slowly and pay for it first." The AU-11 shared close (`TEMPLATED tpl_depth · seat.heavy_decade`), named weakest by two auditors: "it" points at nothing, and it reverses beats that end on ease. Rewrite in D-005.
- "Your chart is built on Water, and your birth season asks you not to take on more of it." The bridge on B092, one sentence after the season asks for Water first (B-002).
- "Accept the next board invitation, because in your Late Chapter this work suits you." `POSITION zhengguan_hour_stem · turn_catalyst`, shown to a reader of 22 (DOM-B1).
- "Each decade moves your health more than any single habit of yours." `TEMPLATED tpl_domains · domain_unruled.Health`. The one line that takes the reader's agency away (D-011).
- "When sweetness overflows, you please all comers and fade into the furniture." `POSITION shishen_year_stem · turn_friction` (S-013).
- "Tucked into one deep corner, you keep a slight sense of measure, a quiet check that gives your season some shape." `GOD zhengguan · season_need.hidden` (DOM-B5).

## 8 · For other sections

- **Your Almanac (Year page).** It reads the same thirty `year_domain` lines, so D-014 to D-018 and D-020 apply there. Three name things a reader of 18 to 34 may not have ("see to family property", "speaking for the household", "With siblings and cousins weighing in"). Career year lines are shown to readers of 68 to 75 (D158); an age rule like AU-5's would help.
- **Energy measurement and the band.** B095 (丁巳 丁未 庚午 戊寅) scores Earth 0.67, Fire 0.30, Metal 0.01 and is banded Overfueled. Auditor B thinks the month branch is over-weighted against a full frame and asks for a golden case. Auditor B also notes four Balanced charts in 30 pages, against the primer's "about one in a thousand". The lead's reading: the Blueprint surface draws charts to reach every unit, so its mix is not the population's; worth one line from whoever owns the band rule.
- **Life Chapters.** The fused pair sentence "You grow in rank and in learning together" prints on the Career and the Mind page of one reader (D235, D236), and again if Blueprint part 4 prints that pairing.
- **Function pages and Day Master.** The General's register here (armour, campaign, garrison, stand down) is one consistent voice over about twenty units; the Action energy's images there should not pull against it.

## 9 · What was not done or not verified

- **A sample, not the full set.** 30 of 240 Domains pages, 30 of 160 Blueprint pages, 30 of 70 seat cards. Counts that say "in the sample" are not totals; the sizes in section 2 scale them and say so. The cross-reader read all 1,996 distinct units, but the 120 season readings only as a 15-cell check.
- **No Domains reader aged 36 to 55.** The Domains surface draws births of 1991 to 2008 and then 1958 to 1970, so the Home Chapter is read only at 35 and from 56. The lead did not change the surface's chart list. Lines for a reader inside the Home Chapter (the Day lived beats in the present perfect) were therefore read only on D999 and in the catalogue.
- **MINOR rewrites are not gated.** Only the TWEAKs were run through the gates. A MINOR rewrite is a proposal for the landing to gate.
- **Engine findings are confirmed as code readings, not as tested fixes.** B-027 is not confirmed at all. B-006's two charts were not recomputed by the lead.
- **The like-for-like baseline** matches 85 of the 90 pages (27, 28, 30); five pages show charts the last run did not draw.
- **Two one-line additions to `ComparativeAnalysis/Prompts/audit/pages.mjs`**, inside this section's own surfaces: the Blueprint page now prints the AU-14 bridge line (the surface had been leaving it out, which is how B-002 was found), and a gap row the Advisor view hides is marked.
- **Nothing here needs money or legal.** The engine work is section 6.

Files: `findings.json` (every finding, with status, merges, the lead's notes and the ruling it rides with), `scores.json`, `tweaks.json`, `tweaks-checked.json`, `findings-raw.json`, and the scripts `collect.py`, `verify_tweaks.py`, `consolidate.py`, `report.py`, `scores.py`.
''')
open(HERE + 'REPORT.md', 'w', encoding='utf8').write('\n'.join(o))
print(len('\n'.join(o)), 'chars')
