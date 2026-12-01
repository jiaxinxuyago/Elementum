# Your Almanac · Beta 1 content audit · writes REPORT.md from scores.json, findings.json, tweaks.json, tweaks-dropped.json.
import json, os, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
S = json.load(open(HERE + 'scores.json', encoding='utf8')); F = json.load(open(HERE + 'findings.json', encoding='utf8'))
T = json.load(open(HERE + 'tweaks.json', encoding='utf8')); D = json.load(open(HERE + 'tweaks-dropped.json', encoding='utf8'))
COLS = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']
def row(label, n, m): return f'| {label} | {n} | ' + ' | '.join(str(m.get(k, '')) for k in COLS) + ' |'
def cell(s, n=None): s = re.sub(r'\s+', ' ', str(s)).replace('|', '/'); return s if not n or len(s) <= n else s[:n - 1].rstrip() + '…'
def short(k): return k.replace('TEMPLATED tpl_almanac · ', '')
def pl(p, n=8): return ', '.join(p[:n]) + (f' and {len(p) - n} more' if len(p) > n else '') if p else ''
sev = collections.Counter(f['severity'] for f in F); kinds = collections.Counter((f['severity'], f.get('kind')) for f in F)
pp = S['per_page']; base = [r for r in pp if int(r['page'][1:]) < 140]
mb = lambda rs: round(sum(r['B'] for r in rs) / len(rs), 2)
o = []; w = o.append
w('# Your Almanac · Beta 1 content audit · report (2026-11-30)\n')
w('Section lead\'s report for the coordinator. Nothing in the reading content was changed. Records are in this folder: `AUDITOR_BRIEF.md`, `DISPATCH.md`, `groups/`, `audit/` (the six sealed reports), `findings-raw.json`, `findings.json`, `scores.json`, `tweaks.json`, `tweaks-dropped.json`, `mechanical.json`.\n')
w('## 1 · What was audited\n')
w('- **Pages:** 155 composed pages (85 Day, 50 Month, 20 Year) through the live resolver, and one page of 19 units no sampled chart reaches. Built with `pages.mjs --surface almanac`, rebuilt on main at commit bd6e1813 after 19 Life Chapters tweaks landed, so the Year pages show the current shared year lines.')
w('- **Changed in the page build for this audit:** the "Use it" action line is now on every page (the surface did not render it); four readers were added (aged 14, aged 76, two with no birth hour); the titles give gender and age; the energy part gives the period\'s pillar; the void note, the birth-season card, the Year page\'s decade rows and the hub tiles are shown as screen text.')
w('- **Spread:** all ten Day Masters (5 to 39 pages each), Overfueled 90, Balanced 33, Underfueled 32, male 111, female 44, ten pages with no birth hour, ages 14 to 76. The sample leans on one chart (96 pages are the reader of 31, 39 pages are 甲), because the builder takes most units from its first chart.')
w('- **Auditors:** five sealed group auditors (Day ×2, Month ×2, Year with the unreached units) and one sealed cross-reader (all 384 station units once, by family, plus the 57 lines of other sections the Year page shows). None saw an earlier score or another report.')
w('- **Lead\'s mechanical scan (all 155 pages, all 384 units):** the function matches the Day Master\'s 生克 relation on every page; the ground relation is right on every page; no dash, semicolon, colon, digit or fate word in any unit.\n')
w('## 2 · Scores\n')
w('Mean of the page scores, 1 to 5. B is Pattern parity (4 = equal to The Pattern).\n')
w('| | pages | ' + ' | '.join(COLS) + ' |'); w('|---|---|' + '---|' * 8)
w(row('**This audit, all pages**', S['pages_scored'], S['section_mean']))
for k in ('surface · Day', 'surface · Month', 'surface · Year'): w(row(k.replace('surface · ', '') + ' pages', S['by'][k]['pages'], S['by'][k]['mean']))
w('| Last audit (2026-11-14), all 118 scored pages | 118 | 4.56 | 4.64 | 4.01 | 4.5 | 3.66 | **3.38** | 3.77 | 3.84 |')
w('| Last audit, Day | 69 | 4.68 | 4.52 | 3.93 | 4.49 | 3.62 | 3.36 | 3.57 | 3.77 |'); w('| Last audit, Month | 35 | 4.23 | 4.71 | 4.34 | 4.71 | 3.71 | 3.6 | 4.34 | 3.94 |'); w('| Last audit, Year | 14 | 4.79 | 5.0 | 3.57 | 4.0 | 3.71 | 3.0 | 3.36 | 3.93 |')
for g, v in S['groups'].items():
    if v['pages']: w(row(g, v['pages'], v['mean']))
w('')
w(f'- **Mean B: {S["section_mean_B"]}** (last: 3.38). Day {S["by"]["surface · Day"]["mean"]["B"]} (last 3.36), Month {S["by"]["surface · Month"]["mean"]["B"]} (last 3.6), Year {S["by"]["surface · Year"]["mean"]["B"]} (last 3.0). Without the 16 pages of the four added readers the mean B is {mb(base)}.')
w('- **The score fell, and the two runs are not like for like.** The text changed little in what these auditors marked down; three things changed in how it was read. (1) The brief now carries the third content pillar ("Not what will happen to you, but how to use what you have") as an accuracy check, and every auditor scored the landings against it: A1 fell from 4.56 to ' + str(S['section_mean']['A1']) + '. (2) The pages now show the action line, the hub tiles and the birth-season card, which add contradictions and repeats the last run could not see. (3) The sample now has a reader of 14, a reader of 76 and weekend dates. The last-audit row above is computed from `section-audit-2026-10-21/almanac/reaudit/scores.json`.')
b4 = [r['page'] for r in pp if r['B'] >= 4]; ok = [r['page'] for r in pp if all(r[k] >= 4 for k in ['A1', 'A2', 'A3', 'A4', 'A5', 'B'])]
w(f'- **The done line is not met.** {len(pp) - len(b4)} of {len(pp)} pages score below 4 on B; {len(b4)} reach 4, none reaches 5, and 17 score 2. Pages at 4 or more on B and on every A criterion: {", ".join(ok)}.')
w('- Lowest pages (B 2, A1 2): D047, D084, D125, D140 (age 14), D145 (age 76), M033, M055, M078, M106, Y127, Y147 (age 76).\n')
w('| By | pages | B | A1 | A5 | C |'); w('|---|---|---|---|---|---|')
for k, v in S['by'].items():
    if not k.startswith('surface'): w(f'| {k} | {v["pages"]} | {v["mean"]["B"]} | {v["mean"]["A1"]} | {v["mean"]["A5"]} | {v["mean"]["C"]} |')
w('\nThe cross-reader scored families, not pages:\n')
w('| Function | True to its ten-god family | Distinct | Same at every horizon | States step in order |\n|---|---|---|---|---|\n| Body (比劫) | 4 | 3 | 3 | 3 |\n| Mind (印) | 5 | 4 | 4 | 4 |\n| Expression (食伤) | 4 | 4 | 4 | 4 |\n| Action (财) | 3 | 3 | 3 | 3 |\n| Order (官杀) | 5 | 4 | 4 | 4 |\n')
w('| Bond kind | Reads as its kind | Same at every gate and horizon |\n|---|---|---|\n| clash 六冲 | 4 | 3 |\n| punish 刑 | 5 | 3 |\n| harm 六害 | 5 | 4 |\n| bind 六合 | 4 | 4 |\n| frame 三合 | 4 | 4 |\n| repeat 自刑 | 3 | 4 |\n')
w('## 3 · Findings by severity\n')
w(f'After merging the six reports (248 raw findings: 25 MAJOR, 189 MINOR, 34 TWEAK) and the lead\'s scan: **{sev["MAJOR"]} MAJOR · {sev["MINOR"]} MINOR · {sev["TWEAK"]} TWEAK** ({len(F)} findings).\n')
w(f'- MAJOR {sev["MAJOR"]}: 10 on this section\'s text, code or screen, 2 on other sections\' lines the Year page shows. They reduce to three questions already with the owner (P-2, P-3, P-4) and eight new rulings (ALM-B1 to ALM-B8).')
w(f'- MINOR {sev["MINOR"]}: {kinds[("MINOR", "almanac")]} on Almanac units, {kinds[("MINOR", "engine or screen")]} on the engine or screen text, {kinds[("MINOR", "other section")]} on Life Chapters\' and Domains\' lines.')
w(f'- TWEAK {sev["TWEAK"]}: all verified against the station and written to `tweaks.json`. Six more that auditors filed were not landed: four on lines the owner ruled word for word, two downgraded to MINOR. Four on other sections\' lines are in `tweaks-dropped.json` for their owners.\n')

w('## 4 · Proposed owner rulings\n')
w('### 4a · Already with the owner: do not ask again\n')
w('| Question | Almanac findings it covers | What the Almanac adds |\n|---|---|---|')
w('| **P-2** No line says what will happen to the reader in a named day, month, year or decade; each says what the reader does with the energy and stops before the event or the return; no third person acts. | ALM-M1, ALM-M2, ALM-M3, the forecast half of ALM-M4 | **Almanac-owned: 108 units** of 384. All 24 day landings, all 20 month landings, all 24 landing headline halves, 9 bond reminders, 4 star lines and 2 star headline halves, the turned-day line, and 24 of the 76 shown energy lines. **Life Chapters-owned, shown on the Year page: 20** (all 11 year landings, 9 of 16 year energy lines); a further 5 release-year lines carry a remedy, which on this page only the action line may give. **Domains-owned, shown on the Year page: 20** of 30 By-year lines. P-2 as asked names "a named year or decade"; for the Almanac it must also say **day and month**, and cover the reminder bodies, which reach the lock screen in the morning before the day has happened ("Plans at home change suddenly today. Read your day."). |')
w('| **P-3** What a reader under 16 sees. | The under-16 part of ALM-M8 and of ALM-m107 | The Almanac is open to a reader of 14 on the free tier (hub, Day headline, energy card, landing). **Almanac-owned: 26 Year Gate units** speak of "the family you grew up in" and "your first home calls you back" to a reader who lives there; **16 energy lines and 7 favours pairs** assume paid work ("what you earn keeps pace with it", "A formal promotion bid over quiet waiting"); the 29 Month Gate units name work by design. The same 23 work lines misfire for the reader of 76. If P-3 is ruled A (hide by code), the Almanac\'s part is: for a reader under 16, hold back Month Gate landings and the Career and Wealth pairs (code in `engine/almanac/index.js` and `almanacResolve.js`), and take the Year Gate wording from ALM-B4. Life Chapters-owned and Domains-owned lines on the Year page are Advisor only; a reader of 14 on Advisor sees "what colleagues only grumble about". |')
w('| **P-4** Repetition down one page: a rewrite pass under a per-page check. | ALM-M11 | **85 of 155 pages** fail the pages\' own compound check. In this section the repeat is across the bundle of one function (headline half, energy line, action line, pairs), each gated alone. Up to 15 energy headline halves, 76 energy lines and 120 pairs are in scope; the true count comes from the per-page check. The 11 action lines are owner-adopted and stay; the other three move. Frames to break in the same pass: the landing\'s "X or Y" (30 of 44), "your chart" in 65 of 76 energy lines. |\n')
w('### 4b · New rulings\n')
R = [
 ('ALM-B1', 'ALM-M5', 'The hub shows three headlines (today, this month, this year) built from the same halves. Do they get their own wording per horizon?',
  'D132: "Today: … someone younger pulls away / This month: … someone younger leans closer / This year: … someone younger pulls away". D038: "Metal sharpens you" on Today and on This month. Y151: "a small word at home stings" as a whole year\'s headline.',
  ['**A (recommended).** Write a month form and a year form of the 24 landing halves, scaled as the landings are (day "a small word at home stings", month "small slights build at home", year "a quiet distance grows at home"), in the same pass as P-2, which rebuilds these halves anyway. Add a hub rule in code: when two tiles would still share a half, the longer horizon keeps it and the shorter tile shows its other half alone. **48 new units, a small change in `almanacResolve.js` (headline key by horizon) and `AlmanacViews.jsx` (hub).**',
   '**B.** Also write month and year forms of the 15 energy halves. 78 new units, same code.',
   '**C.** Code only: the hub rule, no new text. A Year page keeps a day-sized headline.',
   '**D.** Keep.']),
 ('ALM-B2', 'ALM-M6', 'The Month page\'s "What your birth season asks for" card says "This month brings none" of an element the page has just named. Which is right, the card or the page?',
  'M095: "Fire. This month brings none." under the headline and energy line "Fire brings Action this month". M017: "Fire and Metal. This month brings it."',
  ['**A (recommended).** Match at the grain the card shows: any stem or main branch energy of the named element counts as "brings", a hidden one as "holds a trace", and the card names which ("Fire and Metal. This month brings the Metal."). **Code and screen text only: `seasonSlots` in `almanacResolve.js:113-117`, the sentence in `AlmanacViews.jsx:253`.** Classically looser than 穷通宝鉴, which asks for one stem.',
   '**B.** Keep the stem match and name the kind in the card ("the steady Fire and the hard Metal"), so "none" is true on sight. Screen text only, but it puts a system idea on the card.',
   '**C.** Hide the card until it is redesigned.']),
 ('ALM-B3', 'ALM-M7', 'Should the favours pair follow the state of its row?',
  'D069, an even day: "Use your Action at your usual pace." then "Chasing an untried lead over sitting on savings". M008, Family row marked "tested" by a punish at the Year Gate: "Gifts to relatives over strict household budgets".',
  ['**A (recommended).** Two code rules, no new text. (1) A row the landing marks "tested" or "mixed" shows the landing\'s `favours_land.<kind>.<gate>` pair (all 24 exist), not the god\'s helping pair. (2) On an even energy the god\'s pairs are not shown. **Code only: `engine/almanac/index.js:218` (the pole treats even as helping) and `domainBoard` in `almanacResolve.js:99-110`.**',
   '**B.** As A(1), and write an even pair per god and domain that favours the ordinary measure. 60 new units.',
   '**C.** Keep.']),
 ('ALM-B4', 'ALM-M8', 'May Hour Gate text assume a young person in the reader\'s life, and Year Gate text a family the reader has left?',
  '"the young test your patience" and "someone younger pulls away" (headline halves, shown to readers of 31, 36 and 76). "your first home calls you back" (to a reader of 14 who lives there). "an older relative\'s remark hurts" (to a reader of 76).',
  ['**A (recommended).** One rule for both gates. Hour Gate text leads on plans for later, which every reader has, and names a younger person only as a second option in a landing, never in a headline half, an echo, a pair or a reminder. Year Gate text says "your family" or "the family you come from", in the present, with no visit, no call, no "older" and no "back". **About 40 units (14 Hour Gate, 26 Year Gate); 30 of them are landings and halves that P-2 rebuilds anyway, so the rule goes into that brief. The 10 others are pairs and the two echoes.** Auditors\' drafts are in the MINOR list.',
   '**B.** Fix only the fields with no second option: 6 headline halves, 2 echoes, 6 pairs, 2 reminders. 16 units.',
   '**C.** Keep.']),
 ('ALM-B5', 'ALM-M9', 'A Day page that lands on work can fall on a weekend. Must its lines be true on a day off?',
  'D063, a Sunday: "You team up with a colleague on a task today. By afternoon a stalled job moves again". D110, a Saturday: "A plan you settled at work comes loose, and someone asks you to defend it."',
  ['**A (recommended).** Text rule: a Day-page line at the work gate speaks of the reader\'s work as something they carry (a task, a plan, a standing complaint), with no colleague, no meeting, no "at work today" and no time of day. **6 day landings and 2 reminders, all inside P-2\'s rebuild; no code.**',
   '**B.** Engine rule: hold work landings on Saturday and Sunday. Code only, and wrong for the many readers who work weekends.',
   '**C.** Keep.']),
 ('ALM-B6', 'ALM-M10', 'The Action lines are written as one of Action\'s two characters only (the Horizon: chances, deals, new openings). Should they hold for both?',
  'D001, a Steward day: "You notice a chance to earn or to go further today, and chasing it takes your own push." then the pair "Steady saving over chasing a windfall".',
  ['**A (recommended).** A line keyed by function must hold for both characters of that function. Rewrite the six Action helping lines so the gain is the worth of the reader\'s effort, not a new chance (model: "You see what your effort is worth today, and going after it takes your own push."), and the two Action headline halves that read as Order ("piles tasks on you"). **8 units, no code. One of them, `ENERGY action · day.need.a`, is an owner-approved sample line.**',
   '**B.** Key the Action lines by character (the Steward and the Horizon). About 16 new units and a resolver change.',
   '**C.** Keep.']),
 ('ALM-B7', 'the direction half of ALM-M4', 'The Year page\'s domain lines (Domains\' By-year lines) are the same whether the year lifts or weighs on the reader. Should they have a direction?',
  'Y151, meter "Leans against you", energy line "more duty than your chart can use", then "Your work gains a title, a rule book or a formal promise this year, leaving you with more trust at the end of it than at the start". Y127: "finish one task before you take another" beside "spread it across more ventures than usual".',
  ['**A (recommended).** Keep one line per character and domain (Domains rulings Y1 and Y2 stand), and write each so it names the force and its cost without saying whether it is welcome. **30 Domains-owned lines, 20 of which P-2 rebuilds anyway; no code.**',
   '**B.** Key the lines by direction (grow, release, even). 60 to 90 units and a change in `almanacResolve.js` and the Domains resolver; it reopens Y1 and Y2.',
   '**C.** On a year the reader releases, the Year page does not show the domain lines. Code only.',
   '**D.** Keep.']),
 ('ALM-B8', 'ALM-M12', 'What does an even or quiet page say? Today it says that nothing changes, twice.',
  '"Strength and will stay at their normal setting while you carry your usual loads." then "Use your Body at your usual pace." Quiet landing: "No strong pull lands on your chart this time. You meet the period at the pace its energy sets."',
  ['**A (recommended).** An even line names what the function is for and the choice it leaves ("You have the force you need and no surplus, so where you put it matters more than how much"), and the one `rule.even` becomes five, one concrete use per function, like the other ten. **About 25 even energy lines, 5 new action rules in place of 1 (owner-adopted, so the owner approves the five), a one-line resolver change, and a rewrite of `land.quiet` (an owner-approved sample line).**',
   '**B.** Only the five action rules and `land.quiet`. 6 units.',
   '**C.** Keep.']),
]
for code, covers, q, ex, opts in R:
    w(f'**{code}** (covers {covers})\n\n- **Question:** {q}\n- **Example:** {ex}\n- **Options:**'); [w(f'  - {x}') for x in opts]; w('')

w('## 5 · Engine and screen matters\n')
w('Each row says whether the lead confirmed it in code. None is a text fix.\n')
w('| # | Matter | Where | Confirmed by the lead? | Proposed fix | Auditors |\n|---|---|---|---|---|---|')
E = [
 ('The two marker reminder bodies are swapped. `PUSH · mark.gate` reads "The next ten years of your life take shape this year." and `PUSH · mark.decade` reads "A different season of your life begins this year."', '`src/content/almanac.js:240-241` (from the station)', 'Yes. The gate marker fires on the birthday at 16, 35 and 48 (`engine/almanac/index.js:162`), the decade marker when a luck period starts (`:164`).', 'Swap the two texts: tweaks ALM-T02 and ALM-T03. Reminders are off, so nothing shows until the push worker is deployed.', 'DA-010, X-048'),
 ('The void note is screen text with a colon, the word Void and a forecast: "A Void day: what starts today arrives late or light." It repeats the void line under it when the void leads, and stands with no explanation when a marker or star leads (D103 under "A new year in your chart begins today").', '`AlmanacViews.jsx:200`', 'Yes.', 'Show it only when the void does not lead, in the station\'s words and with no colon, for example "Today falls in a gap in your chart. Check twice anything you start." This also answers open item 5. Design director\'s card.', 'X-045, DA-009, DB-031'),
 ('An exact pillar repeat (伏吟) leads as a punish and its rarity reads "once in 12 years" on a Year page ("once a year" on a Month page). An exact stem and branch repeat comes once in 60 years, and once in 5 years for a month.', '`engine/almanac/index.js:49-50` (RARITY), `:192` (the 伏吟 bond), `:216`', 'Yes.', 'Give the 伏吟 bond its own rarity: "once in 60 years" for a year, "once in 5 years" for a month.', 'YA-017'),
 ('The Year page\'s decade rows skip the Month Gate. A reader of 14 is shown "Your Day Gate opens, at 35", 21 years away; her next gate opens at 16.', '`almanacResolve.js:175`: the loop holds only `[\'day\', 35], [\'hour\', 48]`', 'Yes.', 'Add `[\'month\', 16]`.', 'YA-018'),
 ('The decade rows sort a year-only row ("2027 · A new decade") ahead of "2027-02-04 · A Fire year begins", though the decade turns on a later birthday. "A Fire year begins" under a Fire year reads as if this year had not started.', '`almanacResolve.js:177-178`: string sort on `when`', 'Yes, the sort. The label reading is the auditor\'s.', 'Sort year-only rows by the birthday; say "Another Fire year begins" when the element repeats.', 'YA-019'),
 ('"Reader\'s age" in the decade rows is one below the age in the page title on eight Year pages.', 'The audit build, not the app: the title prints 2026 minus the birth year, the engine gives the age on the date (`engine/almanac/index.js:120-121`).', 'Yes. Not an app defect.', 'None in the app. The audit title could use the engine\'s age.', 'YA note'),
 ('Titles of the ten no-birth-hour pages print an hour pillar.', 'The audit build: it prints `chart.pillars.hour`, which the calculator fills even when `hourUnknown` is set (checked by running it).', 'Yes for the title. On the pages, all six auditors found no Hour Gate headline, landing, echo or pair, and the almanac passes `hourUnknown` to the bond reader (`index.js:181`).', 'None for the Almanac. Any other reader of `chart.pillars.hour` must check `meta.hourUnknown` itself.', 'DA, DB, MA, MB, YA notes'),
 ('A repeat pair shows on a Month page (M126) and no `land.month.repeat.*` unit exists. Could a repeat lead a Month page with no landing?', '`engine/almanac/index.js:43` (repeat scores 20), `:198` (×1.3 at the live gate = 26), `:214` (a lead needs 30)', 'Yes, it cannot happen. 12,000 sampled Month and Year pages: a repeat led none. On M126 the repeat is a favours row, and its pair exists. On a Day page an echo adds 15, a repeat can lead, and the four day units exist.', 'None.', 'cross'),
 ('The favours row takes the god\'s helping pair on an even energy and on a row the landing marks tested.', '`engine/almanac/index.js:218`, `almanacResolve.js:99-110`', 'Yes.', 'Ruling ALM-B3.', 'X-009, MB-003, MA-029'),
 ('The birth-season card matches one stem and prints the element.', '`almanacResolve.js:113-117`, `AlmanacViews.jsx:251-253`', 'Yes.', 'Ruling ALM-B2.', 'MA-002, MB-002'),
 ('The engine clause calls the branch\'s element "the day\'s" one line after the page said the day carries the stem\'s element ("The day\'s Metal wears at the Earth in your Year Gate" on an Earth day). "strikes" is used for a clash even where the period\'s element is the one that is shaped.', '`almanacResolve.js:32` (VERB), `:86` (the clause uses `energy.gel`)', 'Yes, both in code.', 'Say "The ground under the day, Metal, …" or "The day\'s ground"; use "clashes with" for a clash, which is mutual.', 'DB-032, MA-032'),
 ('The lift meter weighs stem and branch together and the energy line speaks for the stem alone, so on 8 of 42 Day pages the meter word and the sentence under it disagree (a "weighs" line under an "Even" meter).', '`engine/almanac/index.js:133-136` (`liftOf` on the mix)', 'The mechanism, yes. The 8 pages are the auditor\'s count.', 'Let the ground line name the ground\'s function when it pulls the other way. Design question.', 'DB-033'),
 ('A helping star leads a Void day at full strength (D047: 天乙 on 空亡, which the classics read as the star losing its force).', '`engine/almanac/index.js:200` (star and void are scored apart)', 'The scoring, yes. The classical reading is the auditor\'s.', 'A helping star on a void day does not lead. Needs an owner ruling.', 'DB-034'),
 ('Selection questions the auditors raised from hand-computed charts: a completed three-branch frame (三合局) is not scored above a half frame and can sit silent (M076, M100, D145); a day that repeats the reader\'s month or hour pillar exactly is a plain repeat, where ALM-YR2 makes the same thing a punish for months and years (D128, D134); 亥亥 at the Year Gate reads quiet (M068; this is open item 6, YR-2 option B); a bond halved for freshness can leave the page saying "No strong pull lands on your chart" when one does (D145); one bond kind on several gates does not lead with the live gate (Y147, Y130); the month tile on D125 shows a clash where an exact month-pillar repeat exists.', '`engine/almanac/index.js:184-214`', 'Not confirmed. I did not recompute these charts.', 'Engine review, then owner rulings where the rule changes.', 'MA-030, DA-027, DA-028, MA-033, YA-020, DB note'),
 ('"Short of" (state `need`) on charts that visibly hold the element (M008, M035: Earth in two branches).', '`engine/almanac/index.js:152`: `need` when presence is 10 or less', 'The floor exists in code. I did not recompute the presence for these charts.', 'Check the presence measure against the two charts.', 'MB-032'),
 ('An Overfueled reader releases Expression on D097, D098, M100, D101 and M102 (the lead\'s scan). The Month auditor recomputed the chart: five Metal draining one rooted 戊, so the release is right and the Overfueled label is the doubtful part.', '`engine/buildEnergyChart.js` (band)', 'Not confirmed.', 'Check the band for the chart born 1998-07-11 11:00.', 'MA-031, lead'),
]
for i, (m, wh, cf, fx, au) in enumerate(E, 1): w(f'| E{i} | {m} | {wh} | {cf} | {fx} | {au} |')
w('')

w('## 6 · TWEAK list: verified, in `tweaks.json`\n')
w('Each was checked by `verify_tweaks.py`: the key is in the station, the replacement keeps its slots and required opening, sits inside the field\'s word and sentence budget, breaks no law (dash, semicolon, colon, hedge, "you can", fate word, digit, system word, "already", ", and you", "you feel", "ask" in an energy line, more than two commas a sentence), keeps the reader in the last sentence, and adds no content word its sampled pages already carry (one exception: the swapped reminder ALM-T02 says "season", which the gate marker line also says; a reminder is not read on the page). Two were adjusted by the lead to pass that last check (ALM-T01 "stretch" for the auditor\'s "stage", which the headline holds; ALM-T13 "set times" for "fixed hours"). **Most are small repairs on lines that a P-2, P-4 or ALM-B4 rebuild may later rewrite; they are safe to land now.**\n')
w('| id | key | now | replacement | why | auditors |\n|---|---|---|---|---|---|')
for t in T: w(f'| {t["id"]} | `{short(t["key"])}` | {cell(t["old"])} | {cell(t["new"])} | {cell(t["why"])} | {", ".join(t["auditors"])} |')
w('\n**Filed as a TWEAK, not landed**\n')
w('| auditors | key | now | proposed | why not |\n|---|---|---|---|---|')
for d in D['not_landed']: w(f'| {d["auditors"]} | `{short(d["key"])}` | {cell(d["old"])} | {cell(d["proposed"])} | {cell(d["reason"])} |')
w('\n**Lines the owner ruled word for word that carry a finding** (the 11 action rules, ALM-AR1 A; the 19 sample lines, ALM-H1 A). None was touched. The owner decides each:\n')
w('| key | finding | auditors |\n|---|---|---|')
for f in F:
    if f['severity'] == 'MINOR' and 'owner' in f.get('note', ''): w(f'| `{cell(short(f["key"]), 90)}` | {cell(f["problem"], 260)} | {", ".join(f["auditors"])} |')
w('\n**Other sections\' lines, verified against the app\'s content modules, for their owners** (in `tweaks-dropped.json`):\n')
w('| auditor | owner | key | now | proposed |\n|---|---|---|---|---|')
for x in D['other_sections']: w(f'| {x["id"]} | {x["owner"]} | `{x["key"]}` | {cell(x["old"])} | {cell(x["new"])} |')
w('')

w('## 7 · MINOR list, with rewrites\n')
w('Merged by unit. "In" names the ruling whose rebuild would take the unit; such a rewrite is a draft for that brief. The rewrites are the auditors\' own and were not gated by the lead; where two auditors wrote different ones, the first is shown and the others are in `findings.json` (`other_views`).\n')
w('| id | key | problem | proposed rewrite | pages | in | auditors |\n|---|---|---|---|---|---|---|')
for f in F:
    if f['severity'] == 'MINOR' and f.get('kind') == 'almanac':
        w(f'| {f["id"]} | `{cell(short(f["key"]), 110)}` | {cell(f["problem"], 300)} | {cell(f["fix"], 520)} | {pl(f["pages"], 5)} | {", ".join(f.get("rulings", []))} | {", ".join(f["auditors"])} |')
w('')

w('## 8 · Systemic patterns\n')
for i, s in enumerate([
 '**The landing is an event forecast.** 84 units: every landing, every landing headline half, 9 reminders, the star lines. Filed by all six auditors. The better the particular ("a visit moved or a date dropped"), the more plainly the reader can falsify it by evening. (ALM-M1; P-2.)',
 '**Helping energy lines are written as arrivals.** 24 of 76 shown energy lines: a chance, a helper, a result by the third week. Expression and Body, which say what the reader does, are the model. (ALM-M2; P-2.)',
 '**One headline for three horizons.** 40 of 85 hub rows repeat a half; two tiles say opposite things on three sampled hubs; a year is headlined as a day. (ALM-M5; ALM-B1.)',
 '**Lines keyed by function sit over pairs keyed by character, and pairs ignore the row.** 12 Steward pages contradict themselves, 15 of 15 even pages push, tested rows show helping pairs. (ALM-M7, ALM-M10; ALM-B3, ALM-B6.)',
 '**The page assumes a life.** A family left behind (26 units), a young person nearby (14), paid work and a workplace (16 energy lines, 7 pairs), a working weekday. The reader of 14 and the reader of 76 score B 2.62 and A1 2.5 on their eight pages. (ALM-M8, ALM-M9; P-3, ALM-B4, ALM-B5.)',
 '**The bundle repeats its nouns.** 85 of 155 pages fail the compound check, because the headline half, the energy line, the action line and the pairs of one function were each gated alone. (ALM-M11; P-4.)',
 '**The Year page reads in a second voice.** Its energy line does not open "{el} brings", its landing forecasts, its release lines carry their own remedy, and its domain lines have no direction. Year A1 2.45, C 2.5. (ALM-M3, ALM-M4; P-2, ALM-B7.)',
 '**Even and quiet pages say nothing.** (ALM-M12; ALM-B8.)'], 1): w(f'{i}. {s}')
w('\nWhat holds: the function and ground relations are right on every page; all 384 units are inside their budgets; no energy line ends on a trailing participle; the ground lines, the action lines, all 144 favours pairs, the echoes and the calendar markers are clean on the third pillar; the ten no-birth-hour pages show no Hour Gate text; the heavy and release energy lines are the best writing in the section.\n')

w('## 9 · The best and the worst lines\n')
w('**Best**\n')
for s in ['"Plans stay on paper today, as you think a step past where thinking helps." (`ENERGY mind · day.heavy.b`). Chosen by two auditors independently: too much Mind in one clause, the reader does it, and it can be checked by evening.',
          '"When a deadline tightens or a rule bites, you put more effort into the same result." (`ENERGY order · day.heavy.b`). It forecasts nothing and names the cost exactly; the model for the landing rebuild.',
          '"Small slights pile up at work this month, a credit not given or a message left unread. You keep your own record straight through each one, and it costs you some calm." (`land.month.harm.month`). The kind, the gate, the month\'s scale and the cost, each in its place.',
          '"You say yes to offers and errands until your days have no slack left." (`ENERGY action · month.heavy.b`).',
          '"Today starts your next year of age. You carry the last one into it, what it taught you and what it cost." (`mark.birthday`).',
          'Among the pairs: "One book finished over a pile begun" · "A separate purse over a shared pot" · "Checking what was meant over guessing at motives".']: w(f'- {s}')
w('\n**Weakest**\n')
for s in ['"Plans at home change suddenly today. Read your day." (`PUSH · clash.day`). A flat prediction on the lock screen in the morning.',
          '"You take on more than your share, while the people near you carry the extra load." (`ENERGY body · day.core_over.b`). Named weakest by three auditors: it contradicts itself, its twin and the action line under it.',
          '"Long projects come apart and take new shapes this month, while the young people around you change course. Some hopes you counted on fall away, while you keep track of the rest with close attention." (`land.month.clash.hour`).',
          '"Fire. This month brings none." (screen text, M095), under a headline, an energy line and a meter that all say the month brings Fire.',
          '"A Void day: what starts today arrives late or light." (screen text).',
          '"You leave a role or a team you have outgrown this year, by your choice or by theirs, and take everything you learned there with you." (Life Chapters\' `land.year.clash.month`, on three Year pages).']: w(f'- {s}')
w('')

w('## 10 · For other sections\n')
w('**Life Chapters (the shared year lines) and Domains (the By-year lines), as the Year page shows them.** The two MAJORs are ALM-M3 and ALM-M4 above. The Year auditor classified every distinct line: year landings 9 of 11 state a dated event (the cross-reader: 11 of 11); year energy lines 4 of 16 promise a result (the cross-reader, counting outcomes with no cost: 9 of 16); domain lines 10 of 30 state an event (the cross-reader: 20 of 30). The table is in `audit/group-YA.md`.\n')
w('| id | owner | key | problem | proposed rewrite | pages | auditors |\n|---|---|---|---|---|---|---|')
for f in F:
    if f['severity'] == 'MINOR' and f.get('kind') == 'other section':
        own = 'Domains' if 'year_domain' in f['key'] else 'Life Chapters'
        w(f'| {f["id"]} | {own} | `{cell(f["key"], 90)}` | {cell(f["problem"], 260)} | {cell(f["fix"], 420)} | {pl(f["pages"], 4)} | {", ".join(f["auditors"])} |')
w('\nAlso for Life Chapters: none of the 16 year energy lines opens "{el} brings <Function>", so the Year page\'s energy card does not match the Day and Month cards; `ENERGY mind · year.grow` says "before you ask for it" ("ask" in an energy line, AP1); `land.year.punish.month` reads punish as scrutiny from above, where the Almanac\'s day and month punish at work is an old friction that returns.\n')
w('**The push worker.** The generic daily push lines in `workers/push/index.js` (open item 2) were not in this audit.\n')

w('## 11 · Not done, not verified\n')
for s in ['The MINOR rewrites were not gated by the lead; only the TWEAKs were.',
          'The engine questions in rows E12 to E16 rest on the auditors\' hand-computed charts; I confirmed the code paths, not the charts.',
          'The auditors disagree on some counts (hub repeats, forecast lines on the Year page); both counts are given.',
          'The sample leans on one chart (96 of 155 pages). The means by Day Master for 乙, 辛 and 壬 rest on 5 to 7 pages each.',
          'The 19 Almanac year energy lines that never show were read by the cross-reader for law breaches only.',
          'The comparison with 3.38 is not like for like: the pages, the brief and the sample all changed (section 2).',
          'Nothing was edited in the station, the app content or any screen, and nothing was committed by me.']: w(f'- {s}')
open(HERE + 'REPORT.md', 'w', encoding='utf8').write('\n'.join(o) + '\n'); print(len('\n'.join(o)) // 1024, 'KB')
