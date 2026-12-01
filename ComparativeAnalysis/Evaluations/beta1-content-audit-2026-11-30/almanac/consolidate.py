# Your Almanac · Beta 1 content audit · step 5. Merges the six sealed reports (findings-raw.json, parsed from audit/*.md)
# with the lead's mechanical scan into findings.json.   python3 consolidate.py   (then python3 report.py)
import json, re, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; ROOT = os.path.abspath(HERE + '../../../..') + '/'
raw = json.load(open(HERE + 'findings-raw.json', encoding='utf8'))
st = json.load(open(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json', encoding='utf8'))['candidates']['units']
sample = {u['key'] for u in json.load(open(ROOT + 'ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/almanac/sample.json', encoding='utf8'))['units']}
tweaks = json.load(open(HERE + 'tweaks.json', encoding='utf8')); dropped = json.load(open(HERE + 'tweaks-dropped.json', encoding='utf8'))
byid = {r['id']: r for r in raw}
def full(k):
    k = k.strip().strip('`').strip()
    for c in (k, 'TEMPLATED ' + k, 'TEMPLATED tpl_almanac · ' + k):
        if c in st: return c
    return k
def keys_of(r):
    if re.search(r'ENGINE|SCREEN|engine rows', r['key']): return [re.sub(r'`', '', r['key']).strip()]
    ks = re.findall(r'`([^`]+)`', r['key']) or [x.strip() for x in re.split(r',\s*(?=[A-Zt])', r['key'])]
    return [full(k) for k in ks]
def pages_of(s): return sorted(set(re.findall(r'\b[DMY]\d{3}\b', s)))
E24 = set('mind · day.need.b|mind · month.need.b|expression · month.need.b|order · month.need.b|order · day.heavy.a|order · day.grow.b|body · day.core_over.b|action · day.need.a|action · day.grow.a|action · day.grow.b|action · month.even.b|action · month.grow|action · month.grow.b|action · month.need|action · month.need.b|action · month.heavy|expression · month.heavy|mind · day.need.a|mind · month.even.b|mind · month.need|order · day.even.a|order · month.grow|order · month.heavy|order · month.heavy.b|body · day.core_under.b'.split('|'))
def rulings(keys, crit, text):
    out = []
    k = ' '.join(keys)
    if crit.startswith('OTHER'): out.append('P-2 (other section)' if re.search(r'point[s]? .*8|A1\.8', crit) else 'other section')
    if re.search(r'ENGINE|SCREEN', k): out.append('engine or screen')
    if re.search(r'· land\.(day|month)\.|· head\.land\.|^STAR|· head\.star|pillar\.turned|PUSH · (clash|punish|turned)', k) and not crit.startswith('OTHER'): out.append('P-2')
    if any(('ENERGY ' + e) in k for e in E24): out.append('P-2')
    if re.search(r'(land|echo|favours_land)\.[a-z.]*\b(hour|year)\b', k) and 'land.year' not in k: out.append('ALM-B4')
    if re.search(r'ENERGY action · (day\.need|month\.need|month\.grow)|head\.energy\.action|GOD jiecai · favours\.day\.Wealth', k): out.append('ALM-B6')
    if re.search(r'\.even|core_even|rule\.even', k) and 'ENGINE' not in k: out.append('ALM-B8')
    if re.search(r'· head\.land', k): out.append('ALM-B1')
    return sorted(set(out))
F = []
def add(id, sev, crit, pages, key, quote, problem, fix, auditors, **kw):
    F.append({'id': id, 'severity': sev, 'criterion': crit, 'pages': pages, 'key': key, 'quote': quote, 'problem': problem, 'fix': fix, 'auditors': auditors} | kw)
def P(*ids): return sorted(set(p for i in ids for p in pages_of(byid[i]['pages'])))

# ── MAJOR: merged by question ───────────────────────────────────────
add('ALM-M1', 'MAJOR', 'A1.8 third pillar · AM1 · A1.9', P('X-001', 'DA-001', 'DB-001', 'MA-001', 'MB-001'),
    'land.day.* (24) · land.month.* (20) · head.land.* (24) · PUSH · clash.*, punish.*, turned (9) · STAR tianyi, taohua, yima, yuede · day and head.star.* (4 lines, 2 halves) · pillar.turned',
    '"News from the family you grew up in changes an arrangement without warning, a visit moved or a date dropped." · "A young person seeks you out today, for help or simply for company." · "Plans at home change suddenly today. Read your day." · "Some hopes you counted on fall away" · "You get help from someone with standing"',
    'Every landing, landing headline half and bond reminder states a dated event as fact, about twenty of them with another person\'s act or the ending; the chart knows a pressure on an area of life (三命通会 on 刑冲合害), not an appointment. All five group auditors and the cross-reader filed it independently.',
    'Covered by P-2. Rule for this section: a landing names the area, the kind of pressure and the reader\'s own act and its cost; no invented particular, no other person\'s act as fact, no outcome, no time of day. Models already in the set: land.day.bind.day, land.month.harm.month, land.month.punish.month, land.day.punish.day. Rebuild 84 units with sealed writers; add the check to the gate.',
    ['X-001', 'DA-001', 'DB-001', 'MA-001', 'MB-001'], ruling='covered by P-2', units_almanac=84)
add('ALM-M2', 'MAJOR', 'A1.8 third pillar · AP4', P('X-002'),
    '24 of the 76 shown ENERGY day and month lines, mostly Action and Mind helping lines',
    '"Today you find someone who backs you unprompted" · "You spot chances to earn in unfamiliar places" · "by the third week your effort is spread thin" · "By midday you find new strength"',
    'A third of the shown energy lines state that a chance or a helper arrives, and four put a time on it; Expression and Body lines, which say what the reader does, are the model.',
    'Covered by P-2. Rule: an energy line says what the reader does with the energy, never what arrives or when. 24 units; nine rewrites are in the MINOR list (X-014 to X-019, X-024, X-025, X-051).',
    ['X-002', 'DB-010', 'DB-011', 'MA-016', 'MB-022', 'DA-019'], ruling='covered by P-2', units_almanac=24)
add('ALM-M3', 'MAJOR', 'OTHER · A1.8 · advice only in USE IT', P('X-007', 'YA-001', 'YA-003'),
    'Life Chapters: TEMPLATED tpl_almanac · land.year.* (11) · ENERGY * · year.* (16), in depthChaptersEnergy.js',
    '"You leave a role or a team you have outgrown this year, by your choice or by theirs" · "Each effort you make comes back to you as an offer, a payment or a plan that moves." · "then take back a quiet hour alone or talk with someone close"',
    'On the Year page all 11 year landings state a dated event (the Year auditor counts 9 of 11, the cross-reader 11 of 11), 9 of 16 year energy lines promise an outcome with no cost, and all 5 release lines carry a remedy that competes with the USE IT line under them.',
    'Covered by P-2 (Life Chapters owns the lines). Added here for P-2: the remedy inside the five release-year lines, which no section but the action line may give on this page.',
    ['X-007', 'YA-001', 'YA-003'], ruling='covered by P-2', units_life_chapters=20, units_life_chapters_note='11 year landings + 9 year energy lines; 5 release-year lines also carry advice')
add('ALM-M4', 'MAJOR', 'OTHER · A1.8 · A1.9 · A1.10 · D3', P('X-008', 'YA-002', 'YA-003'),
    'Domains: GOD * · year_domain.* (30), in depth.js',
    '"Through a second job or an unexpected offer, you take in money by side doors this year" · "leaving you with more trust at the end of it than at the start" · Y151: "Leans against you … more duty than your chart can use" beside "Your work gains a title"',
    'Twenty of 30 By-year lines state an event or an outcome, and the key has no direction, so one line shows under "Lifts you" and "Weighs on you" alike: 15 of 30 are shown on both poles in this sample, and on eight Year pages the line contradicts the meter, the energy line or the USE IT line.',
    'The forecast half is covered by P-2 (20 Domains-owned lines). The direction half is new: ruling ALM-B7.',
    ['X-008', 'YA-002', 'YA-003'], ruling='covered by P-2 · ALM-B7', units_domains=20)
add('ALM-M5', 'MAJOR', 'A1.10 hub · D2 horizon', P('X-004', 'DA-003', 'DB-003'),
    'head.energy.* (15) · head.land.* (24), as shown on THE HUB TILES',
    'D132: "Today: … someone younger pulls away / This month: … someone younger leans closer / This year: … someone younger pulls away" · D038: "Metal sharpens you" on Today and This month · Y151: "a small word at home stings" as a year\'s headline',
    'One headline half serves the day, the month and the year, so on the hub two of the three tiles share a half on 40 of 85 sampled rows (the cross-reader\'s count; DA finds 4 identical tiles, 2 opposite and 18 sharing a half in its 43, DB 26 of 42), and a Month or Year page carries a day-sized headline.',
    'Ruling ALM-B1.', ['X-004', 'DA-003', 'DB-003'], ruling='ALM-B1')
add('ALM-M6', 'MAJOR', 'A1.10 no contradiction on a page · SCREEN text', P('MA-002', 'MB-002'),
    'SCREEN text "What your birth season asks for" (AlmanacViews.jsx:251-253) with seasonSlots (almanacResolve.js:113-117)',
    'M095: "Fire. This month brings none." under "Fire brings Action this month" · M078: "Fire and Wood. This month brings none." in a Wood-over-Fire month · M017: "Fire and Metal. This month brings it."',
    'The card names the need by element but the engine matches one stem (the 调候 stem of 穷通宝鉴: 丙 not 丁, 甲 not 乙, 壬 not 癸), so it denies an element the headline or ground line has just named, and "it" stands for two elements when one arrives: 20 of 50 sampled Month pages (13 of 25, 7 of 25).',
    'Ruling ALM-B2.', ['MA-002', 'MB-002'], ruling='ALM-B2', lead_confirmed='yes, in code')
add('ALM-M7', 'MAJOR', 'A1.10 · A1.2 · D1 · ENGINE', P('X-009', 'MB-003', 'MA-029'),
    'ENGINE favours row: engine/almanac/index.js:218 (pole) · almanacResolve.js:99-110 (domainBoard) · GOD * · favours.*.helping',
    'D069: "Use your Action at your usual pace." then "Chasing an untried lead over sitting on savings" · M008, Family "tested": "Gifts to relatives over strict household budgets"',
    'The favours pair ignores the row\'s state: an even page (no direction) always shows the god\'s helping pair, which pushes while the energy and action lines say hold steady (15 of 15 even pages), and a row the landing marks "tested" or "mixed" still shows the god\'s helping pair, not the landing\'s.',
    'Ruling ALM-B3.', ['X-009', 'MB-003', 'MA-029'], ruling='ALM-B3', lead_confirmed='yes, in code')
add('ALM-M8', 'MAJOR', 'A1.7 landing fits the reader', P('X-005', 'DA-004', 'DB-002'),
    'The 26 Year Gate units (head.land.*.year, land.day.*.year, land.month.*.year, echo.year, favours_land.*.year, PUSH · clash.year, punish.year) · the 14 Hour Gate units that name a younger person',
    '"your first home calls you back" (to a reader of 14 who lives there) · "an older relative\'s remark hurts" (to a reader of 76) · "the young test your patience" · "someone younger pulls away" · "A different tack with youngsters over a well-worn argument"',
    'Year Gate text assumes a family that is older than the reader, alive and lived apart from; Hour Gate text assumes a young person in the reader\'s life, with no second option in the headline halves, the echo, the pairs or the reminder; eight of ten sampled Hour Gate pages belong to readers of 31 or 36.',
    'Ruling ALM-B4. The under-16 half is covered by P-3.', ['X-005', 'DA-004', 'DB-002'], ruling='ALM-B4 · covered by P-3 for readers under 16')
add('ALM-M9', 'MAJOR', 'A1.7 · A1.9', P('DA-002'),
    'land.day.clash.month, punish.month, frame.month, bind.month, harm.month · PUSH · clash.month, punish.month',
    '"A plan you settled at work comes loose, and someone asks you to defend it." · "You team up with a colleague on a task today" (D063, a Sunday; D110 and D112, Saturdays)',
    'The Month Gate\'s day lines describe a staffed working day, and four of the six sampled pages that show one fall on a weekend; a shared line cannot know the weekday, the job or that colleagues are present.',
    'Ruling ALM-B5.', ['DA-002', 'DB-017', 'DB-018', 'DA-020', 'DA-036'], ruling='ALM-B5')
add('ALM-M10', 'MAJOR', 'A1.2 · A1.10 (子平真诠 论财)', P('X-003', 'MA-012', 'MB-019', 'MB-020'),
    'ENERGY action · day.need.a, day.need.b, month.need, month.need.b, month.grow, month.grow.b · head.energy.action.*',
    'D001: "You notice a chance to earn or to go further today, and chasing it takes your own push." then "Steady saving over chasing a windfall" · M154: "new openings" then "Reliable daily work over a flashy distraction"',
    'The Action helping lines are written as 偏财 (chances, openings, deals), so on a 正财 page the energy line says chase and the pairs under it say do not: 12 sampled pages. The Action release and even headline halves ("piles tasks on you") read as Order.',
    'Ruling ALM-B6.', ['X-003', 'MA-012', 'MB-019', 'MB-020', 'DB-027', 'X-014', 'X-015'], ruling='ALM-B6')
add('ALM-M11', 'MAJOR', 'C · the law "no word twice on one page" · D4', [],
    'The bundle of one function: head.energy.<fn>.* + ENERGY <fn> + rule.<fn>.* + the gods\' pairs',
    'D105: "Metal piles tasks on you" then "finish one task before you take another" · M122: "you take on bigger loads" then "the load only you can carry" then "Carrying your own load over waiting for a hand"',
    'Each unit passed its own gate, but the headline half, energy line, action line and pairs of one function share their key nouns: 85 of 155 pages are not clean on the pages\' own compound check. Frames a reader feels: the landing\'s "X or Y, then what it costs in time" (30 of 44 landings), "your chart" in 65 of 76 shown energy lines, one first-sentence frame across four functions\' month lines.',
    'Covered by P-4. For this section: gate the bundle, not the unit. The action lines are owner-adopted, so the other three move.',
    ['X-010', 'MB-036'], ruling='covered by P-4')
add('ALM-M12', 'MAJOR', 'A3 · B · D1', P('MA-003') + ['Y081', 'Y139', 'Y143'],
    'ENERGY * · day.even.*, month.even*, core_even* · TEMPLATED tpl_almanac · rule.even · land.quiet',
    '"Strength and will stay at their normal setting while you carry your usual loads." · "Use your Body at your usual pace." · "No strong pull lands on your chart this time. You meet the period at the pace its energy sets."',
    'An even page tells the reader that nothing changes, in the energy line and again in the action line, and a quiet page adds a landing in engine words; a Balanced reader gets this on most pages (mean B 2.94 for Balanced charts, the lowest of the three conditions).',
    'Ruling ALM-B8.', ['MA-003', 'YA-012', 'DA-008', 'MA-018', 'YA-009', 'DB-008', 'DB-009'], ruling='ALM-B8')

used_major = {i for f in F for i in f['auditors']} | {r['id'] for r in raw if r['severity'] == 'MAJOR'}
# ── TWEAK: the verified ones ─────────────────────────────────────────
tw_ids = set()
for t in tweaks:
    tw_ids |= set(t['auditors'])
    add(t['id'], 'TWEAK', '; '.join(sorted({byid[i]['criterion'] for i in t['auditors'] if i in byid})), P(*[i for i in t['auditors'] if i in byid]), t['key'], t['old'], t['why'], t['new'], t['auditors'], verified=True)
not_landed = {i for d in dropped['not_landed'] for i in re.split(r' · ', d['auditors'])}
other_tw = {o['id'] for o in dropped['other_sections']}
# ── MINOR: merged by key ─────────────────────────────────────────────
groups = collections.OrderedDict()
for r in raw:
    if r['severity'] == 'MAJOR' or r['id'] in other_tw: continue
    if r['severity'] == 'TWEAK' and r['id'] in tw_ids and r['id'] not in not_landed: continue
    ks = keys_of(r); g = groups.setdefault(ks[0], []); g.append((r, ks))
ORDER = lambda k: (0 if k.startswith('ENERGY') and 'year.' not in k else 1 if 'head.' in k else 2 if 'ground' in k or 'rule' in k else 3 if 'land.day' in k else 4 if 'land.month' in k else 5 if 'echo' in k or 'mark' in k or 'pillar' in k or k.startswith('STAR') or k.startswith('PUSH') else 6 if 'favours' in k else 8 if re.search('ENGINE|SCREEN|engine', k) else 7, k)
n = 0
for k in sorted(groups, key=ORDER):
    g = groups[k]; r0 = g[0][0]; n += 1
    allk = sorted({x for _, ks in g for x in ks}, key=lambda x: (x != k, x))
    crit = r0['criterion']; eng = bool(re.search(r'ENGINE|SCREEN|engine rows', ' '.join(allk)))
    other = crit.startswith('OTHER')
    note = []
    if any(x in sample for x in allk): note.append('owner-approved sample line (ALM-H1 A): the owner\'s call')
    if any('· rule.' in x for x in allk): note.append('owner-adopted action rule (ALM-AR1 A): the owner\'s call')
    if any(r['id'] in not_landed for r, _ in g): note.append('filed as a TWEAK by an auditor, not landed (see tweaks-dropped.json)')
    add(f'ALM-{"E" if eng else "O" if other else "m"}{n:03d}', 'MINOR', crit, sorted({p for r, _ in g for p in pages_of(r['pages'])}), ' · '.join(allk), r0['quote'], r0['problem'],
        r0['fix'], [r['id'] for r, _ in g], rulings=rulings(allk, crit, r0['problem']), kind='engine or screen' if eng else 'other section' if other else 'almanac',
        **({'other_views': [{'id': r['id'], 'problem': r['problem'], 'fix': r['fix']} for r, _ in g[1:]]} if len(g) > 1 else {}), **({'note': '; '.join(note)} if note else {}))
# the lead's mechanical scan, where no auditor filed it
add('ALM-L01', 'MINOR', 'laws (hedge, "you can") · lead\'s mechanical scan', [], 'ENERGY body · year.core_over · ENERGY order · year.heavy',
    '"Others give way to you often" · "Demands come from more sides than you can answer, and they test your patience often."', 'Two of the Almanac\'s 19 year energy lines that never show carry "often" and "you can"; they cost nothing while Life Chapters supplies the year lines.',
    'Retire the 19 dead lines to __ore (open item 4), or clean these two before any fallback can reach them.', ['lead', 'cross (noted, not filed)'], kind='almanac', rulings=[])
json.dump(F, open(HERE + 'findings.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
c = collections.Counter((f['severity'], f.get('kind', '')) for f in F); print(len(F), dict(c))
cov = {i for f in F for i in f['auditors']}; print('raw not carried:', sorted(set(byid) - cov - other_tw))
