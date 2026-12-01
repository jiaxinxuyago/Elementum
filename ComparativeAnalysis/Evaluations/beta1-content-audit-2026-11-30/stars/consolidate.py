# Consolidates the five sealed reports (findings-raw.json, from extract.py) into findings.json: duplicates merged by
# station key and theme, systemic separated from local, ranked by reader impact (severity; within a class the rows filed by the most auditors and
# carried by the most pages come first). Every raw finding is assigned to exactly one consolidated row (asserted).
#   python3 extract.py && python3 consolidate.py && node check_fixes.mjs
import json, re, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; ROOT = os.path.abspath(HERE + '../../../..') + '/'
raw = {x['id']: x for x in json.load(open(HERE + 'findings-raw.json'))}
station = json.load(open(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'))['candidates']['units']
pages = json.load(open(HERE + 'pages.json'))
carry = collections.defaultdict(list)
for p in pages:
    for s in p['sections']:
        if s.get('key') and p['id'] not in carry[s['key']]: carry[s['key']].append(p['id'])
S = lambda k: 'STAR ' + k.replace(' ', ' · ', 1) if not k.startswith('TEMPLATED') else k
def pages_of(keys): return sorted({p for k in keys for p in carry.get(k, [])})
def rx(pattern): return sorted(k for k in station if re.search(pattern, k))
out = []; used = collections.Counter()
def add(id, sev, criterion, keys, members, quote, problem, fix, fix_text=None, under=None, kind='content'):
    for m in members: assert m in raw, m; used[m] += 1
    for k in keys: assert k in station or k.startswith('TEMPLATED tpl_depth'), k
    assert quote is None or any(quote in station.get(k, '') for k in keys) or keys[0].startswith('TEMPLATED tpl_depth'), (id, quote)
    pg = pages_of(keys)
    row = {'id': id, 'severity': sev, 'criterion': criterion, 'pages': pg if len(pg) <= 12 else pg[:12] + [f'… {len(pg)} pages in all'], 'page_count': len(pg),
           'key': keys[0] if len(keys) == 1 else keys, 'quote': quote, 'problem': problem, 'fix': fix, 'auditors': sorted({raw[m]['auditor'].replace('group-', '') for m in members}), 'raw_ids': members, 'for': kind}
    if fix_text: row['fix_text'] = fix_text
    if under: row['under'] = under
    out.append(row)

# ── MAJOR: proposed owner rulings ────────────────────────────────────────────────────────────────────────────────
DAY = rx(r'reading\.day\.')
add('STAR-A1', 'MAJOR', 'A1 (a claim the chart cannot know) · hard-news edge · A5', DAY, ['SA-001', 'X-004'],
    'you and a partner stayed strongly drawn to each other',
    '53 of the 54 Day Gate readings state a partner as a fact of the reader\'s life (has, had or will have one, and what that partner did). A single reader is told something false on every Day card, and an older reader is told what "a partner" did in a marriage that may have ended. Q10 lets the Day Gate name "a partner"; it does not make the partner a fact.',
    'Rule: a Day Gate reading has the reader at home as its subject. "A partner" is never the subject of a fact in a now or lived reading; the other person appears as "the people you live with" or "whoever is closest to you". Coming readings may keep "a partner". Rebuild the 35 now and lived Day readings (model: STAR guasu · reading.day.now).')
HL = [k for k in rx(r'^STAR hongluan · ') if not k.endswith('· line') and 'line.arriving' not in k and 'year.' not in k]
add('STAR-A2', 'MAJOR', 'A1 (each guest reads as itself) · D2', HL, ['SA-006', 'SB-003', 'SC-002', 'SD-003', 'X-003', 'SA-017', 'SC-033', 'SD-024'],
    'drew attention you never chose',
    'The Red Matchmaker (红鸾, the wedding star: one bond and its joy) carries the Blossom Charmer\'s cost (attention not asked for) and the Blossom Charmer\'s close (choosing who gets close) in most of its units, so the two guests read as one. All five auditors filed it. The two share a page often, and at one gate on some pages. The cause is in the writer\'s brief, whose table gives both guests "you choose who gets close". Source: 三命通会 卷三 论咸池 for 桃花; 红鸾 in the later 神煞 lists (神峰通考) rules marriage and wedding joy.',
    'Rule: the Red Matchmaker is one to one. Gift: a strong feeling for one person. Cost: the feeling kept unsaid. Close: wanting to be loved, or saying it. "Attention you did not choose", "people", "admirers" and "who gets close" belong to the Blossom Charmer only. Rebuild the Red Matchmaker\'s readings and decade units (about 10 units; the chip line and the first sentence of the year unit can stay) and correct the brief\'s table.')
SPAN = rx(r'reading\.month\.lived') + rx(r'reading\.hour\.now') + [k for k in rx(r'reading\.(month\.(now|coming)|hour\.lived)') if re.search(r'working (years|life)|later years', station[k])]
SPAN = sorted(set(k for k in SPAN if re.search(r'your twenties|later years|working (years|life)', station[k])))
add('STAR-A3', 'MAJOR', 'A1 (a gate\'s reading fits its ages) · hard-news law (old age) · A5', SPAN, ['X-002', 'SA-003', 'SC-005', 'SD-004', 'SD-007', 'SB-015', 'SC-012'],
    'In your later years',
    'Three gate phrases misstate the span. (a) "Through your twenties" opens every Month Gate lived reading, and the Month Gate is 16 to 34. (b) "In your later years" / "In these later years" opens 16 of the 18 Hour Gate now readings (and 3 lived ones); the Hour Gate opens at 48, so readers of 48 to 55 are told they are old, which is also the old-age wording the hard-news law keeps out. (c) "working years" / "working life" names the Month Gate in 18 units and is false for a student of 16 to 22 and for a reader past 70 (jiesha · reading.hour.now). The phrases came in with HS1, which replaced the chapter names.',
    'Rule: a gate phrase is true at both ends of its span. Month: "from your late teens into your early thirties", "in your years of study and first jobs"; "your twenties" alone in at most a third of the lived units. Hour: "from your late forties", "at this stage", never "later years". Month now: study and work together, never "working years". Swap the opening clause in about 55 units (the bodies mostly stand), with STAR-A4.')
FRAME = rx(r'arriving\.year') + rx(r'reading\.(year|month)\.lived') + rx(r'reading\.day\.(now|coming)') + rx(r'reading\.hour\.(now|coming)') + rx(r'reading\.month\.now')
add('STAR-A4', 'MAJOR', 'C (compound readability) · R16 (closes vary) · humanized test 2', sorted(set(FRAME)), ['X-001', 'X-006', 'SA-004', 'SB-001', 'SC-004', 'SD-005', 'SD-029', 'SA-030', 'SD-030', 'SD-032', 'SD-034', 'SD-035', 'SA-024', 'SB-021', 'SC-018'],
    'That year',
    'One stock phrase opens almost every unit of a gate and tense ("Through your twenties" 18 of 18 Month lived, "As a child" every Year lived, "Since your mid-thirties" 16 of 18 Day now, "From your mid-thirties" 18 of 18 Day coming, "That year" 18 of 18 year units), and 40 of the 68 lived readings close "You still …". Each guest also reuses one close in every gate (the Quiet Hermit "who you miss", the Masked Actor "who sees the plan", the Joyful Herald "the next occasion"). A page is built from many units of one tense, so it reads as one sentence frame down the screen; this is the main reason criterion C is the section\'s lowest score (2.59). The handoff gate caps a closing opener per writer, not per page or per gate and tense.',
    'Rule: within one gate and tense, no opening phrase on more than a third of the units and "You still" on at most a third of the lived closes; within one guest, no close type more than three times; year units get at least four openers. Add the caps to the handoff gate across the corpus, give writers a bank of true span phrases per gate, and rewrite to the rule (about 120 units, openers and closes only for most).')
ARR = rx(r'^STAR (tianyi|tiande|tianxi|lu|jiangxing|yuede|taohua|jinyu|yima) · (arriving|line\.arriving)')
add('STAR-A5', 'MAJOR', 'Pillar 3 (PL2 A: no forecast of an event)', ARR, ['SA-007', 'SB-004', 'SC-003', 'SD-006', 'X-018', 'SA-009', 'SA-010', 'SC-009', 'SB-034', 'SA-011', 'SB-026', 'SB-028', 'SC-016', 'SD-036', 'X-016', 'X-017', 'SC-014', 'SB-023', 'SA-033'],
    'That year someone senior takes your side right when you need it.',
    'The decade and year units of the help guests say what will happen to the reader in a dated period: a senior person takes your side, bad news arrives softened, good news reaches you, you get paid, a crowd of admirers gathers, fresh towns pull you on. That is the forecast pillar 3 rules out, under a calendar year. Four group auditors filed it as a pattern (9 to 11 units each). The gate readings mostly keep the law; the test guests\' year units show it can be kept ("That year you turn hard and quick whenever something of yours is threatened").',
    'Rule: in every arriving unit and arriving chip line the reader is the subject of the first clause and the verb is what the reader does or is like in that period; nothing arrives, reaches, finds or is brought, and no third person acts. Add "brings", "reaches you", "finds you" to the gate\'s PL2 list for these kinds. Rewrite about 14 units (tianyi ×4, tiande, tianxi ×3 with its chip line, lu, jiangxing, yuede, taohua ×2, jinyu ×2, yima).')
VOID = ['TEMPLATED tpl_stars · star_void.help', 'TEMPLATED tpl_stars · star_void.test']
add('STAR-A6', 'MAJOR', 'A1 (no contradiction on a card; tense) · C · for the engine too', VOID, ['X-005', 'SB-002', 'SC-001', 'SD-002', 'SA-025', 'X-030'],
    'Its gift reaches you late and light, because it shares a place with the Empty Seat.',
    'The Empty Seat note (S4) has three faults. (a) It says "late" directly under readings that say the gift came early, fast or in full ("their good opinion of you arrives before your work does", "You learned grace early"). (b) It is in the present tense under lived readings. (c) The resolver prints it under every reading on a void branch, so it repeats up to eight times on one page (T001) and twice on one card when a guest visits two void gates. 三命通会 论空亡 has the void lessen a star, good or hard; it does not move it in time. The Empty Seat\'s own texts say late or light, the note says late and light.',
    'Rule, content and engine. Content: the note speaks of size, not time, and has a lived form. Proposed help now and coming: "The Empty Seat shares its place, and this gift runs lighter for you than it reads." Help lived: "Its gift ran lighter in those years, because the Empty Seat shared its place." Test now and coming: "With the Empty Seat beside it, its cost weighs on you more lightly." Test lived: "With the Empty Seat beside it, its cost weighed on you more lightly." Engine: key the note by tense, print it once per card, and when three or more cards carry it print it once on the Empty Seat\'s own card.', kind='content + engine')
AGE = rx(r'^STAR (hongluan|taohua|lu|wenchang|yima|tianyi) · (arriving\.year|arriving\.decade\.now|line\.arriving)')
add('STAR-A7', 'MAJOR', 'A1 (reads true for the reader\'s age) · A5 · audience', AGE, ['SD-001', 'X-027', 'X-019', 'SA-012', 'SB-025', 'SC-013'],
    'That year you handle exams, applications and anything written with ease.',
    'The decade and year units are keyed by guest only, so they are shown at any age. All 8 pages of readers under sixteen show the Red Matchmaker\'s love line or the Blossom Charmer\'s unwanted-notice line under a year (a reader of 8 on T119), and one child\'s first decade is "a crowd of admirers" (T120). Readers of 66 to 82 get "you get paid", "exams, applications", "someone senior", "older hands notice you early" and "a new line of work". S8 ruled the Year Gate readings for readers under sixteen; it did not cover the decade and year units.',
    'Rule, two parts. Engine: do not show the Red Matchmaker or the Blossom Charmer as a decade or year unit for any year in which the reader is under 16 (or key an under-sixteen variant in the S8 voice). Content: no year or decade unit names an age-bound thing (paid, exams, applications, line of work, senior, older hands, admirers); each says what the reader does more easily in that period. Example, lu · arriving.year: "That year you lean on what you already know how to do, and it holds your weight. You feel steadier for having built it yourself."', kind='content + engine')
LA = rx(r'line\.arriving')
add('STAR-A8', 'MAJOR', 'A1 (tense) · D1 (the chip repeats the reading)', LA, ['SA-005', 'SD-031'],
    'This decade brings',
    'Every decade chip line says "This decade". The same chip prints on a card labelled with the reader\'s next decade, where it contradicts the reading below it ("Your next decade…"), and on a current decade it repeats the reading\'s own opener ("This decade" opens up to 14 blocks on one page). The writer\'s brief asked for "tense-free about this decade".',
    'Rule: the arriving chip line carries no time word; the label already gives the decade. Write it as the gift in one breath for a period ("Ten years of living from your own skill."). Rewrite all 18 (5 to 14 words). Alternative: key the chip by now and coming, as the readings are.')
BIO = [S(k) for k in ['yima reading.year.lived', 'yima reading.month.lived', 'yima reading.day.now', 'lu reading.year.lived', 'tianyi reading.month.now', 'tianyi reading.day.now', 'tianyi reading.day.coming', 'jiangxing reading.year.lived', 'wenchang reading.day.lived', 'jinyu reading.year.lived', 'taohua reading.day.coming', 'jiesha reading.day.lived']]
add('STAR-A9', 'MAJOR', 'A1 (no claim the chart cannot know) · benchmark: no biography', BIO, ['SA-002'],
    'As a child you moved houses or schools several times, and your first home kept changing its shape.',
    'About 16 lived and now units state an outside circumstance as a fact of the reader\'s life: house or school moves, childhood jobs, younger siblings, a senior colleague who exists today, a partner\'s family, a kitchen table. The classics give a tendency (驿马 主动, 禄 主自食其力, 天乙 主贵人扶助; 三命通会 神煞 chapters), not a record. One wrong fact loses a reader who screenshots the lines that name her. Q9 allows "definite past patterns tied to an age span"; these are events and household facts. The unit rows N01 to N12 below carry the rewrites.',
    'Rule for lived and now units: "a definite pattern" is the reader\'s own repeated behaviour or disposition in that span (what you reached for, how you answered), never an event, a possession, a household member or a third person who must have existed. Test: a reader with a different history can still say "yes, that was me". Add the test to the writers\' brief; rewrite the units in N01 to N12.')
YR = rx(r'arriving\.year') + ['STAR kongwang · line.arriving']
add('STAR-A10', 'MAJOR', 'C (compound readability) · for the engine', YR, ['X-007', 'SB-005'],
    None,
    'When a guest visits two or three of the five years shown, or two decades running, the same unit prints word for word under each (14 of the 30 pages in one group; T043 prints two year units twice each among twelve year cards). A few year units fill the bottom third of most pages, so two readers\' pages look alike.',
    'Engine: one row per guest under "by year", with every year in its label ("2027 and 2030 · the Temple Poet"), and one Empty Seat chip when it visits this decade and the next. No new text is needed. Alternative: a second variant per year unit.', kind='engine')

# ── MINOR: unit rewrites (the auditor's proposed text is carried in `fix`) ─────────────────────────────────────────
def minor(n, key, members, src=None, under=None, quote=None, problem=None, extra_keys=()):
    r = raw[src or members[0]]; k = [S(key)] + [S(x) for x in extra_keys]
    q = quote
    if q is None:
        m = re.findall(r'"([^"]{12,})"', r['quote']); q = next((x for x in m if x in station[k[0]]), None)
        if q is None: q = next((x for x in [r['quote'].strip('"')] if x in station[k[0]]), None)
    add(f'N{n:02d}', 'MINOR', r['criterion'], k, members, q, problem or r['problem'], r['fix'], under=under)
    # the auditor's proposed whole-unit text, where the fix column holds exactly one for a single key (gate-checked by check_fixes.mjs, not hand-checked)
    cand = [x for x in re.findall(r'"([^"]{60,})"', r['fix']) if x.rstrip().endswith('.')] or ([r['fix'].split(' (')[0].strip()] if len(k) == 1 and re.match(r'^[A-Z][^"|]{60,}\.$', r['fix'].split(' (')[0].strip()) else [])
    if len(k) == 1 and len(cand) == 1: out[-1]['rewrite'] = cand[0]
n = 0
def M(*a, **kw):
    global n; n += 1; minor(n, *a, **kw)
M('yima reading.year.lived', ['X-020', 'SA-018', 'SB-006', 'SD-009'], under='STAR-A9')
M('yima reading.day.now', ['X-021', 'SA-021', 'SB-008', 'SC-007'], under='STAR-A9, STAR-A1')
M('yima reading.month.lived', ['SA-020', 'SB-007', 'SC-006'], under='STAR-A9')
M('tianyi reading.month.now', ['SA-014', 'SB-011', 'SC-008', 'SD-012'], under='STAR-A9')
M('jiangxing reading.year.lived', ['X-023', 'SB-009', 'SC-015', 'SD-010'], under='STAR-A9')
M('wenchang reading.day.lived', ['SA-022', 'X-039', 'SB-010', 'SC-021', 'SD-011'], under='STAR-A9')
M('tianyi reading.day.coming', ['SA-015', 'X-022', 'SC-017'], under='STAR-A9')
M('tianyi reading.day.now', ['SA-016'], under='STAR-A9, STAR-A1')
M('lu reading.year.lived', ['SA-019'], under='STAR-A9')
M('taohua reading.day.coming', ['SB-012', 'SD-013'], under='STAR-A9')
M('yima reading.month.coming', ['SD-014'], under='STAR-A9')
M('jiesha reading.month.coming', ['SD-015'], under='STAR-A9')
M('jiesha reading.hour.now', ['SA-008', 'X-024', 'SB-013', 'SC-010'])
M('jiesha reading.day.coming', ['X-008', 'X-009', 'X-010'], extra_keys=['jiesha reading.day.now', 'jiesha reading.day.lived'],
  problem='The Swift Hunter\'s three Day Gate readings read as the Thunder Champion (fast, whole decisions at home, a partner left out of them), not 劫煞, whose mark is seizing a chance and having things taken (三命通会 卷三 论劫煞亡神: 劫者夺也).')
M('yangren reading.month.now', ['SA-029', 'X-012', 'SB-016'])
M('tianyi reading.hour.coming', ['SD-008', 'X-013'])
M('huagai reading.month.lived', ['X-015', 'SD-033'])
M('huagai reading.day.now', ['SA-026'])
M('guchen reading.day.now', ['X-011'])
M('guchen arriving.year', ['SC-020'])
M('wenchang reading.month.now', ['X-014'])
M('kongwang reading.month.lived', ['X-028'])
M('tianxi reading.day.now', ['SA-023', 'X-026'], extra_keys=['guasu reading.day.now'])
M('hongluan arriving.year', ['SD-016'])
M('tiande reading.day.now', ['X-025'])
M('tiande reading.month.lived', ['SD-028'])
M('taohua reading.hour.now', ['SB-019', 'SC-019', 'SD-025'])
M('yuede reading.month.now', ['SB-027', 'SD-018'])
M('yuede arriving.year', ['SC-022', 'SB-029', 'SA-060'])
M('tianyi reading.year.lived', ['SC-011', 'SD-027'])
M('lu reading.month.now', ['SB-017', 'SA-027'])
M('kongwang arriving.decade.now', ['SB-024', 'SD-037'], extra_keys=['tiande arriving.decade.coming'])
M('kongwang reading.hour.coming', ['SA-028'])
M('wenchang reading.hour.now', ['SA-031'])
M('wenchang reading.day.coming', ['SD-026'], quote='when you talk it through instead of reading about it')
M('tiande reading.day.coming', ['SB-018'])
M('huagai reading.hour.now', ['SB-020'])
M('lu reading.day.coming', ['SD-019'])
M('tianyi arriving.decade.coming', ['SD-022'])
M('yangren arriving.decade.now', ['SD-020'])
M('yangren arriving.year', ['SA-013'])
M('guasu arriving.decade.now', ['SB-022'])
M('yima reading.hour.now', ['SC-030'])
M('huagai line', ['SA-032'])
n += 1
add(f'N{n:02d}', 'MINOR', 'Voice (hedges, "you can") · the handoff gate', [S('lu reading.month.now')], ['X-029'], 'what you can do',
    'The landed gate bans "often you" and "sometimes you" but not "often", "at times" or "you can" inside a sentence, so 15 units carry a hedge or "you can". Fourteen are fixed by the TWEAK rows; lu · reading.month.now ("what you can do") has its own MINOR row.',
    'Add "often", "at times", "rarely" as hedges and "you can" / "you both can" to the gate\'s ban list, so the next batch cannot land them.', kind='process')

# ── TWEAK: exact replacements, built from the live station text ──────────────────────────────────────────────────
t = 0
def T(key, old, new, members, problem, criterion):
    global t; t += 1; k = S(key); live = station[k]; reps = [(old, new)] if isinstance(old, str) else list(zip(old, new))
    fx = live
    for o, nw in reps: assert fx.count(o) == 1, (k, o); fx = fx.replace(o, nw)
    add(f'T{t:02d}', 'TWEAK', criterion, [k], members, reps[0][0], problem, fx, fix_text=fx)
H = 'Voice (no hedge)'; YC = 'Voice (no "you can")'; SI = 'A2 (tense: "since" takes the present perfect)'
T('jiesha reading.year.lived', 'classmate often got', 'classmate got', ['X-036', 'SA-043', 'SB-040', 'SC-026', 'SD-040'], '"often" is a banned hedge.', H)
T('wangshen reading.hour.now', ', often after', ', after', ['X-038', 'SA-044', 'SB-041', 'SC-027'], '"often" is a banned hedge.', H)
T('jiangxing reading.month.now', ', often before', ', before', ['X-037', 'SA-045', 'SD-041'], '"often" is a banned hedge.', H)
T('jiangxing reading.hour.now', 'in this chapter', 'in these years', ['X-031', 'SA-057', 'SC-031', 'SB-014', 'SD-023'], '"This chapter" is the system\'s word for the gate inside a sentence (HS1). The "later years" opener falls under STAR-A3.', 'HS1 (no chapter word inside a sentence)')
T('jinyu reading.year.lived', 'As a child someone in your first home made sure', 'As a child you had someone in your first home who made sure', ['X-032', 'SA-042', 'SC-028', 'SD-039'], 'Dangling opener: "As a child" attaches to "someone", so the someone is the child.', 'A2 (grammar)')
T('kongwang reading.year.lived', 'more lightly for the same reason', 'more lightly too', ['X-034', 'SA-054', 'SC-034', 'SD-017'], 'No reason has been given in the unit, so "for the same reason" points at nothing.', 'A2 (a broken reference)')
T('hongluan arriving.decade.now', 'with a pull you can feel', 'with a pull you feel plainly', ['SA-049', 'SB-039', 'SC-024'], '"You can" is banned.', YC)
T('lu arriving.decade.now', 'what you can ask for it', 'what you ask for it', ['SA-051', 'SB-037', 'SC-023'], '"You can" is banned.', YC)
T('taohua arriving.decade.coming', 'faster than you can sort through it', 'faster than you sort through it', ['SA-050', 'SB-038', 'SC-025'], '"You can" is banned.', YC)
T('jiangxing arriving.decade.coming', 'puts people behind you', 'puts people behind your lead', ['SB-036', 'SC-032', 'SD-021'], '"Puts people behind you" is the idiom for leaving people in the past, the opposite of the guest\'s gift.', 'A2 (an idiom that says the opposite)')
T('lu reading.hour.coming', 'In your fifties you earn', 'From your late forties you earn', ['X-033', 'SD-047'], 'The gate opens at 48 and the card label beside it says so; "In your fifties" misstates it.', 'A1 (gate ages)')
T('tiande reading.day.now', 'you get through', 'you have got through', ['SA-036', 'SB-030'], '"Since" with a starting point takes the present perfect.', SI)
T('wenchang reading.day.now', 'you solve', 'you have solved', ['SA-038', 'SC-029'], '"Since" with a starting point takes the present perfect.', SI)
T('yuede reading.day.lived', 'each break at home', 'each setback at home', ['SA-058', 'SD-052'], '"Each break at home" beside "a partner" and "live together" reads as a break-up.', 'A2 (word clash) · hard-news edge')
T('guchen reading.day.lived', 'You watched from the edge, people at home took it as coolness, and it cost you', 'You watched from the edge, and people at home took it as coolness, which cost you', ['SA-055', 'SB-032'], 'Two main clauses are joined by a comma.', 'A2 (comma splice)')
T('tianxi arriving.decade.now', 'glad tidings', 'good news', ['SA-053', 'SB-033'], '"Glad tidings" is archaic, above B2.', 'A2 (B1–B2 English)')
T('tianxi reading.month.lived', 'the following party', 'the next party', ['SB-043', 'SD-046'], '"The following party" is not the idiom.', 'A2 (idiom)')
T('jiesha reading.day.now', ['you act on', 'at a speed you both can follow'], ['you have acted on', 'at a speed that suits you both'], ['SA-041'], '"Since" takes the present perfect, and "you both can" is the wrong order and a "you can".', SI)
T('yuede reading.day.now', 'you mend', 'you have mended', ['SA-034'], '"Since" with a starting point takes the present perfect.', SI)
T('wangshen reading.day.now', 'you think through', 'you have thought through', ['SA-035'], '"Since" with a starting point takes the present perfect.', SI)
T('kuigang reading.day.now', 'you make', 'you have made', ['SA-037'], '"Since" with a starting point takes the present perfect.', SI)
T('yangren reading.day.now', 'you guard', 'you have guarded', ['SA-039'], '"Since" with a starting point takes the present perfect.', SI)
T('jiangxing reading.day.now', 'you set', 'you have set', ['SA-040'], '"Since" with a starting point takes the present perfect.', SI)
T('huagai reading.month.coming', 'making, often further', 'making, further', ['SD-043'], '"often" is a banned hedge.', H)
T('tianyi reading.month.coming', 'study, often before', 'study, before', ['SD-042'], '"often" is a banned hedge.', H)
T('tianyi reading.year.now', ', at times before you even ask', ', before you even ask', ['SD-044'], '"At times" is a hedge.', H)
T('tianyi reading.hour.lived', 'and at times you leaned', 'and you leaned', ['SD-045'], '"At times" is a hedge.', H)
T('guasu reading.day.lived', 'too still at times', 'too still', ['SA-048'], '"At times" is a hedge.', H)
T('wenchang reading.day.coming', 'and at times less', 'and less', ['SA-046'], '"At times" is a hedge.', H)
T('wenchang reading.month.lived', 'from people at times', 'from people', ['SA-047'], '"At times" is a hedge.', H)
T('tiande reading.day.lived', 'mid-thirties and early forties', 'mid-thirties and forties', ['X-035'], 'The Day Gate runs to 47.', 'A1 (gate ages)')
T('yangren reading.hour.now', 'Now that you are past your late forties, you hold', 'From your late forties on, you hold', ['SA-056'], 'The Hour Gate opens at 48, so a reader of 48 is in her late forties, not past them.', 'A1 (gate ages)')
T('tiande reading.year.now', 'or in your first home', 'or at home', ['SD-048'], 'A child who lives there now does not have a "first home" yet; the other now units say "at home".', 'A1 (tense slip)')
T('kongwang reading.year.now', 'In your first home and at school', 'At home and at school', ['SD-049'], 'The same slip: "your first home" said to a child who lives in it.', 'A1 (tense slip)')
T('yima reading.year.now', 'the first home or the school around you shifts', 'your home or your school shifts', ['SD-050'], 'The same slip: "the first home" said to a child who lives in it.', 'A1 (tense slip)')
T('taohua arriving.decade.now', 'than you wanted', 'than you want', ['SA-052'], 'Past tense inside a present-tense unit.', 'A2 (tense)')
T('hongluan reading.hour.lived', 'affection came from people', 'affection arrived from people', ['SD-051'], '"Came … coming" in six words.', 'A2 (word clash)')
T('tianxi reading.day.lived', 'hosted', 'held', ['SB-042'], '"Host" is the Artisan\'s word; the guest was renamed the Joyful Herald to avoid it (rulings v5).', 'R15 (a character\'s word)')
T('jiesha arriving.decade.now', 'Your own work is left open for anyone to claim', 'You leave your own work open for anyone to claim', ['SB-031'], 'The last sentence is a passive whose subject is "Your own work", not the reader.', 'Voice (the reader is the subject of the last sentence)')
T('kongwang arriving.year', 'The hard parts of it thin', 'The hard parts of the year thin', ['SB-035'], '"It" has nothing to point to but "things".', 'A2 (a pronoun with no clear referent)')
T('wangshen line.arriving', 'behind your face', 'behind a calm face', ['SD-053'], '"Behind your face" is not an idiom; the guest\'s own lived reading has "behind a calm face". (The chip line also falls under STAR-A8.)', 'A2 (idiom)')
T('yuede line', 'You turn a bad turn into something useful, quietly.', 'You make something useful out of a bad turn, quietly.', ['SD-038'], '"Turn a bad turn": the verb and the noun clash.', 'A2 (word clash)')
T('kongwang line', 'than you hoped', 'than you hope', ['SA-059'], 'A past tense in the tense-free chip line, which also sits over a gate still ahead.', 'A1 (tense in a tense-free chip)')

miss = [i for i in raw if not used[i]]; dup = [i for i, c in used.items() if c > 1]
assert not miss, miss
rank = {'MAJOR': 0, 'MINOR': 1, 'TWEAK': 2}
out.sort(key=lambda r: rank[r['severity']])  # stable: MAJOR in code order, MINOR and TWEAK as authored (most auditors and pages first)
json.dump(out, open(HERE + 'findings.json', 'w'), indent=1, ensure_ascii=False)
print(collections.Counter(r['severity'] for r in out), 'raw', len(raw), 'dup', dup)
