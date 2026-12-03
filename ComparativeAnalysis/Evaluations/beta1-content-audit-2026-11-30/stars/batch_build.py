# Stars rewrite batch (2026-12-03): builds batch.json and batch-new-keys.json from batch_src.py and the live station,
# checks every row, and writes the gate overlay (the live station with the batch laid over it, in the gate's file shape).
#   python3 batch_build.py            -> batch.json, batch-new-keys.json, batch-overlay.json, the checks on stdout
#   node <gate>/gate.mjs batch-overlay.json --all
# Nothing outside this folder is written.
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../..') + '/'
STATION = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'
H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/'
sys.path.insert(0, HERE)
import batch_src as S

live = json.load(open(ROOT + STATION))['candidates']['units']
meta = {x['key']: x for x in json.load(open(H + 'current.json'))['units']}
approved = [x['key'] for x in json.load(open(H + 'approved.json'))['units']]
samples = {}
for g in json.load(open(HERE + 'samples.json')):
    for s in g['samples']: samples[s['key']] = s['new']

rows, problems = [], []
def full(k): return k if k.startswith('TEMPLATED') else 'STAR ' + k
seen = set()
for i, (k, ruling, new, note) in enumerate(list(S.E) + S.VOID):
    key = full(k)
    if key in seen: problems.append(f'duplicate {key}')
    seen.add(key)
    if key not in live: problems.append(f'not in the station: {key}'); continue
    if live[key] == new: problems.append(f'no change: {key}')
    if key in samples and samples[key] != new: problems.append(f'differs from its sample: {key}')
    if key in approved and 'approved' not in note.lower(): problems.append(f'approved line without a note: {key}')
    r = {'id': f'SB-{len(rows) + 1:03d}', 'ruling': ruling, 'key': key, 'file': STATION, 'old': live[key], 'new': new}
    if note: r['note'] = note
    rows.append(r)
for k in samples:
    if k not in seen and not k.endswith('.lived') or (k.endswith('.lived') and k.startswith('STAR') and k not in seen): problems.append(f'sample not in the batch: {k}')
newkeys = [{'id': f'SB-N{i + 1}', 'ruling': r, 'key': k, 'file': STATION, 'old': '', 'new': t, 'note': n} for i, (k, r, t, n) in enumerate(S.NEW_KEYS)]
for r in newkeys:
    if samples.get(r['key']) != r['new']: problems.append(f'differs from its sample: {r["key"]}')
json.dump(rows, open(HERE + 'batch.json', 'w'), indent=1, ensure_ascii=False)
json.dump(newkeys, open(HERE + 'batch-new-keys.json', 'w'), indent=1, ensure_ascii=False)

# the overlay, in the gate's shape
over = dict(live)
for r in rows: over[r['key']] = r['new']
units = [{'key': k, 'kind': meta[k]['kind'], 'page': meta[k]['page'], 'text': t} for k, t in over.items()]
json.dump({'units': units, '_approved': approved}, open(HERE + 'batch-overlay.json', 'w'), indent=1, ensure_ascii=False)
# the two new keys, gated as star_void units beside the rest (they are not in the landing set)
json.dump({'units': units + [{'key': r['key'], 'kind': 'star_void', 'page': 'void', 'text': r['new']} for r in newkeys], '_approved': approved}, open(HERE + 'batch-overlay-newkeys.json', 'w'), indent=1, ensure_ascii=False)

# ── the laws the handoff gate does not hold (the brief's list, and each ruling's own rule) ──
W = lambda t: re.findall(r"[A-Za-z']+", t)
sents = lambda t: [x.strip() for x in re.findall(r'[^.!?]+[.!?]+', t)]
LAW = [(r'[—–;:]', 'dash, semicolon or colon'), (r'[*_]', 'italic mark'), (r'\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|at times)\b', 'hedge'),
       (r'(?<!around )\byou (both )?can\b', '"you can"'), (r'\b(fate|destiny|lucky|luck|fortune\w*|verdict)\b', 'fate word'), (r'\d', 'digit'),
       (r'\b(Catalysts?|Frictions?)\b', 'WM8'), (r'\b(guests?|gates?)\b', 'system word')]
def tail(k): return k.split(' · ')[1]
def star(k): return k.split(' · ')[0].replace('STAR ', '')
for k, t in over.items():
    tl = tail(k); F = lambda m: problems.append(f'{k}: {m}')
    changed = k in seen
    for rx, name in LAW:
        m = re.search(rx, t, re.I)
        if m and changed: F(f'{name} "{m.group(0)}"')
    # ST-2
    m = re.search(r'\b(later years|working years|working life)\b', t, re.I)
    if m: F(f'ST-2 "{m.group(0)}"')
    if re.search(r'^reading\.month\.', tl) and re.search(r'\byour twenties\b', t) and not re.search(r'teens|thirties', t): F('ST-2 "your twenties" alone')
    # P-1
    if re.search(r'^reading\.day\.(now|lived)$', tl) and re.search(r'\b(partner|partnership|couples?|spouse)\b', t, re.I): F('P-1 partner in a now or lived Day reading')
    # P-2 / ST-7 / ST-4
    if tl.startswith('arriving') or tl == 'line.arriving':
        m = re.search(r'\b(brings|reach(es)? you|finds you|\w+ find you|arrives? (for|to) you|comes? (your way|within reach)|(decade|year) (carries|gives|puts|turns|makes|keeps|ties|warms|sharpens|softens|hardens|helps|sets|draws|quickens))\b', t, re.I)
        if m: F(f'P-2 "{m.group(0)}"')
        m = re.search(r'\b(paid|pay|exams?|applications?|line of work|seniors?|older hands|admirers?|employer|colleagues?|desks?)\b', t, re.I)
        if m: F(f'ST-7 "{m.group(0)}"')
        if tl != 'line.arriving':
            first = sents(t)[0]
            if not re.match(r'^(In this decade|This decade|In your next decade|That year|All through that year|In a year like this|Over those months|During that time),? you\b', first): F('P-2 the reader is not the subject of the first clause')
    if tl == 'line.arriving':
        m = re.search(r'\b(decade|years?|now|soon|next)\b', t, re.I)
        if m: F(f'ST-4 time word "{m.group(0)}"')
        if not t.startswith('You '): F('ST-4/P-2 chip does not open on the reader')
    # ST-1
    if star(k) == 'hongluan' and tl != 'line':
        m = re.search(r'\b(admirers?|attention|who gets close|who comes (close|near)|crowd of|people (warm|respond|feel drawn))\b', t, re.I)
        if m: F(f'ST-1 "{m.group(0)}"')
    # ST-3
    if 'star_void' in k and re.search(r'\b(late|later|early|soon|slow\w*)\b', t, re.I): F('ST-3 time word in the note')
for r in newkeys:
    if re.search(r'\b(late|later|early|soon|slow\w*)\b', r['new'], re.I): problems.append(r['key'] + ': ST-3 time word in the note')

# ── P-4: the caps, across the corpus ──
BANK = ['as a child', 'growing up', 'in class and in your first home', 'in your first home', 'in your early years', 'in these early years', 'right now',
 'at school and at home|at home and at school', 'at school',
 'from your late teens into your early thirties', 'between your late teens and your early thirties', 'from your late teens', 'once you reach your late teens',
 'when study and first jobs begin', 'as study and first jobs begin', 'in study and in your first jobs', 'through your twenties and early thirties',
 'in your years of study and first jobs', 'as a student and in your first jobs', 'through study and your first jobs', 'in study and at work|at work and in study',
 'in study, at work and among friends', 'in class or at work', 'where you study or work', 'with colleagues and friends', 'with classmates, colleagues and friends',
 'these days at home', 'these days', 'from your mid-thirties into your forties', 'from your mid-thirties', 'in your late thirties and forties',
 'once you reach your mid-thirties', 'in the home you build after your mid-thirties', 'since your mid-thirties', 'at home (in )?these years', 'under your own roof',
 'across your mid-thirties and forties', 'through your mid-thirties and forties', 'at home in your late thirties and forties',
 'from your late forties on', 'from your late forties', 'once you reach your late forties', 'in your late forties and after', 'when you come to your late forties',
 'since your late forties', 'at this stage( of life)?', 'with the people after you', 'in the years after your late forties', 'once you were past your late forties',
 'in your later years', 'in these later years', 'through your twenties', 'in these working years', 'in your working years',
 'that year', 'all through that year', 'in a year like this', 'over those months', 'during that time']
def opener(t):
    best = None
    for b in BANK:
        m = re.match('(' + b + r')\b', t, re.I)
        if m and (best is None or len(m.group(1)) > len(best[1])): best = (b, m.group(1))
    return best[0] if best else '?? ' + ' '.join(t.split()[:4]).lower()
caps = []
groups = collections.defaultdict(list)
for k, t in over.items():
    tl = tail(k)
    if tl.startswith('reading.') or tl == 'arriving.year': groups[tl].append((k, t))
cap_report = {}
for tl, lst in sorted(groups.items()):
    n = len(lst); lim = n // 3; c = collections.Counter(opener(t) for _, t in lst)
    cap_report[tl] = {'units': n, 'limit': lim, 'openers': dict(c.most_common())}
    for o, v in c.items():
        if v > lim: problems.append(f'P-4 {tl}: "{o}" opens {v} of {n} (limit {lim})')
    if tl == 'arriving.year' and len(c) < 4: problems.append(f'P-4 year units have {len(c)} openers (4 wanted)')
    if tl.endswith('.lived'):
        ys = [k for k, t in lst if sents(t)[-1].startswith('You still')]
        cap_report[tl]['you_still'] = len(ys)
        if len(ys) > lim: problems.append(f'P-4 {tl}: "You still" closes {len(ys)} of {n} (limit {lim})')
json.dump(cap_report, open(HERE + 'batch-caps.json', 'w'), indent=1, ensure_ascii=False)

by = collections.Counter()
for r in rows:
    for part in r['ruling'].split(' + '):
        by[re.sub(r' \(N\d+\)', '', part).split(' N')[0] if not part.startswith('MINOR') else 'MINOR'] += 1
print('rows', len(rows), 'new keys', len(newkeys), '| by ruling:', dict(sorted(by.items())))
print('untouched', len(live) - len(rows), 'of', len(live))
if problems: print('\n'.join(problems)); print(len(problems), 'problem(s)'); sys.exit(1)
print('batch_build checks: clean')
