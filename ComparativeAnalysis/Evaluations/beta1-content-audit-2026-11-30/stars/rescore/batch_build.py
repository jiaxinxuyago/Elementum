# Stars corrective batch after the re-score (2026-12-03): builds batch.json from batch_src.py and the live station, checks every
# row against the task's rules, measures the joint ", and you" before and after, and writes the gate overlay (the live station
# with the batch laid over it, in the gate's file shape).
#   python3 batch_build.py        -> batch.json, batch-overlay.json, batch-measures.json, the checks on stdout
#   node ../../../../Prompts/out/handoff/2026-11-29-stars-humanized/gate.mjs batch-overlay.json --all
# Nothing outside this folder is written. Not to be rerun after the batch lands: `old` is read from the live station.
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
STATION = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'
H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/'
sys.path.insert(0, HERE)
import batch_src as S

live = json.load(open(ROOT + STATION, encoding='utf8'))['candidates']['units']
meta = {x['key']: x for x in json.load(open(H + 'current.json', encoding='utf8'))['units']}
approved = [x['key'] for x in json.load(open(H + 'approved.json', encoding='utf8'))['units']]
first = json.load(open(HERE + '../batch.json', encoding='utf8'))
sample = {r['key'] for r in first if 'sample line the owner saw' in r.get('note', '').lower()}
protected = set(approved) | sample

W = lambda t: re.findall(r"[A-Za-z']+", t)
sents = lambda t: [x.strip() for x in re.findall(r'[^.!?]+[.!?]+', t)]
tail = lambda k: k.split(' · ')[1]
star = lambda k: k.split(' · ')[0].replace('STAR ', '')
full = lambda k: k if k.startswith('TEMPLATED') else 'STAR ' + k
AY = re.compile(r', and you\b')

rows, problems, seen = [], [], set()
for key0, rules, findings, new, note in S.E:
    key = full(key0)
    if key in seen: problems.append(f'duplicate {key}')
    seen.add(key)
    if key not in live: problems.append(f'not in the station: {key}'); continue
    old = live[key]
    if isinstance(new, list):
        t = old
        for a, b in new:
            if t.count(a) != 1: problems.append(f'{key}: fragment found {t.count(a)} times: "{a}"')
            t = t.replace(a, b)
        new = t
    if new == old: problems.append(f'no change: {key}')
    if key in protected and not (note.startswith(S.AP) or note.startswith(S.SM)): problems.append(f'protected line without its note: {key}')
    if key in protected and not set(rules.split()) & set('1234567'): problems.append(f'protected line changed outside rules 1 to 7: {key}')
    if key not in protected and (note.startswith(S.AP) or note.startswith(S.SM)): problems.append(f'note claims a protected line: {key}')
    if key in approved and not note.startswith(S.AP): problems.append(f'approved line carries the sample note: {key}')
    rows.append({'id': f'SR-{len(rows) + 1:03d}', 'rule': ' + '.join('rule ' + r for r in rules.split()), 'finding': findings, 'key': key, 'file': STATION, 'old': old, 'new': new, 'note': note})
json.dump(rows, open(HERE + 'batch.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

over = dict(live)
for r in rows: over[r['key']] = r['new']
def unit(k, t):
    if k in meta: return {'key': k, 'kind': meta[k]['kind'], 'page': meta[k]['page'], 'text': t}
    assert 'star_void' in k, k
    return {'key': k, 'kind': 'star_void', 'page': 'void', 'text': t}
json.dump({'units': [unit(k, t) for k, t in over.items()], '_approved': approved}, open(HERE + 'batch-overlay.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
# the live station in the same shape, to show what the tightened gate says before the batch
json.dump({'units': [unit(k, t) for k, t in live.items()], '_approved': approved}, open(HERE + 'live-units.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

# ── the laws, on every changed row ──
LAW = [(r'[—–;:]', 'dash, semicolon or colon'), (r'[*_]', 'italic mark'), (r'\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|at times)\b', 'hedge'),
       (r'(?<!around )\byou (both )?can\b', '"you can"'), (r'\b(fate|destiny|lucky|luck|fortune\w*|verdict)\b', 'fate word'), (r'\d', 'digit'),
       (r'\b(Catalysts?|Frictions?)\b', 'WM8'), (r'\b(guests?|gates?)\b', 'system word')]
for r in rows:
    for rx, name in LAW:
        m = re.search(rx, r['new'], re.I)
        if m: problems.append(f'{r["key"]}: {name} "{m.group(0)}"')

# ── rule 1: the joint ", and you" ──
def joint(units):
    tot = hit = 0; per_guest = collections.defaultdict(lambda: [0, 0]); double = []; per_kind = collections.defaultdict(lambda: [0, 0])
    for k, t in units.items():
        ss = sents(t); n = sum(bool(AY.search(x)) for x in ss); tot += len(ss); hit += n
        g = per_guest[star(k)]; g[0] += 1; g[1] += n > 0
        kd = 'decade and year units' if tail(k).startswith('arriving') else 'gate readings' if tail(k).startswith('reading') else 'chips and notes'
        per_kind[kd][0] += len(ss); per_kind[kd][1] += n
        if n > 1: double.append(k)
    dy = {k: t for k, t in units.items() if tail(k).startswith('arriving')}
    return {'sentences': tot, 'with the joint': hit, 'share': round(hit / tot, 3),
            'by kind': {k: {'sentences': v[0], 'with the joint': v[1], 'share': round(v[1] / v[0], 3)} for k, v in per_kind.items()},
            'units with it in two sentences or more': len(double), 'double units': double,
            'decade and year units that hold it': sum(1 for t in dy.values() if AY.search(t)), 'decade and year units': len(dy),
            'decade and year units with it in both sentences': sum(1 for t in dy.values() if sum(bool(AY.search(x)) for x in sents(t)) > 1),
            'per guest (units, units that hold it)': {g: v for g, v in sorted(per_guest.items())},
            'guests over half': [g for g, v in per_guest.items() if v[1] * 2 > v[0]]}
J0, J1 = joint(live), joint(over)
for k in J1['double units']: problems.append(f'rule 1: two sentences with ", and you": {k}')
for g in J1['guests over half']: problems.append(f'rule 1: more than half of the units of {g} hold ", and you"')
if J1['share'] >= 0.15: problems.append(f'rule 1: corpus share {J1["share"]} is not under 0.15')

# ── rule 2: year units ──
TIME_OPEN = r'^(That year|All through|In a year|During|Over those|Over that|Through that|Through such|In those seasons|At a time|For that)\b'
def year_openers(units):
    ys = {k: t for k, t in units.items() if tail(k) == 'arriving.year'}
    two = collections.Counter(' '.join(W(t)[:2]) for t in ys.values()); one = collections.Counter(W(t)[0] for t in ys.values())
    return ys, {'units': len(ys), 'open on a time phrase': sum(1 for t in ys.values() if re.match(TIME_OPEN, t)),
                'open on "You"': one.get('You', 0), 'first word': dict(one.most_common()), 'first two words': dict(two.most_common()),
                'commonest first two words': two.most_common(1)[0]}
ys, Y1 = year_openers(over); _, Y0 = year_openers(live)
for k, t in ys.items():
    if re.match(TIME_OPEN, t) or re.search(r'\b(year|months|during that time|seasons)\b', t, re.I): problems.append(f'rule 2: time word in a year unit: {k}')
    if not re.match(r"^(You\b|(In|Through|Across) (\S+ ){1,4}?you\b)", t): problems.append(f'rule 2: a year unit opens on "You" or on a short non-time phrase and then "you" (the gate\'s P-2 shape): {k}')
if Y1['commonest first two words'][1] > len(ys) // 3: problems.append(f'rule 2: an opener pattern leads more than a third: {Y1["commonest first two words"]}')
# opener pattern classes: "You …", "In <noun> you …", and the rest (a participle, an adjective phrase, a clause of place or kind, object first)
YCLS = lambda t: 'You' if t.startswith('You ') else 'In … you' if re.match(r'^In (\S+ ){1,4}?you\b', t) else 'Through … you' if re.match(r'^Through (\S+ ){1,4}?you\b', t) else 'other'
for side, units in (('before', live), ('after', over)):
    c = collections.Counter(YCLS(t) for k, t in units.items() if tail(k) == 'arriving.year')
    (Y0 if side == 'before' else Y1)['opener pattern classes'] = dict(c)
for cls, n in Y1['opener pattern classes'].items():
    if n > len(ys) // 3: problems.append(f'rule 2: the opener pattern "{cls}" leads {n} of {len(ys)} year units')

# ── rule 3: no forecasts in decade and year units and in every chip ──
ARRIVE = r'\b(arrives?|arrived|comes|came|(?<!you )reach(es|ed)?|finds you|find you|brought|brings|lands?|landed|visits)\b'
SUBJ_OK = r"^(you|what you|most of it you|in [a-z' ]{1,30} you|after an hour alone you|without giving a reason you|with each move you|on the evenings when nobody calls, you|in kindness you|until then you|underneath it you|in (these|those) years you|this decade you|in this decade you|in your next decade you|[a-z' ]{2,60}, you|most of your thinking you|the hard parts you|from each loss you|through [a-z', ]{1,40}? you)\b"
REVIEWED = {  # clauses read by hand and left: the subject is the reader's own want or gain, or the line is one side of RA-001
    'STAR tianxi · arriving.decade.now': 'What you lose in quiet weeks you gain (object first; the reader is the subject)',
    'STAR jiesha · arriving.decade.now': 'owner-approved; "because what you want most is the next chance": the reader\'s want',
    'STAR wenchang · arriving.decade.coming': '"What you want in those years is to understand more": the reader\'s want',
    'STAR tianyi · arriving.decade.now': '"What you want from them is a fair look": the reader\'s want',
    'STAR guchen · arriving.year': 'approved close: "what you want is time alone"',
    'STAR tianxi · arriving.year': 'sample line, untouched: "and to set the tone" continues the reader\'s own clause',
}
flags3 = []
for k, t in over.items():
    tl = tail(k)
    if not (tl.startswith('arriving') or tl in ('line', 'line.arriving')): continue
    m = re.search(ARRIVE, t, re.I)
    if m: flags3.append(f'{k}: "{m.group(0)}"')
    for s in sents(t):
        for cl in re.split(r', (?:and|but|though|while) ', s):
            if not re.match(SUBJ_OK, cl.strip(), re.I) and k not in REVIEWED: flags3.append(f'{k}: clause subject? "{cl.strip()[:60]}"')
for f in flags3: problems.append('rule 3: ' + f)

# ── rule 4: spans ──
for k, t in over.items():
    tl = tail(k)
    if not tl.startswith('reading.'): continue
    g = tl.split('.')[1]
    if g == 'day' and re.search(r'late thirties', t): problems.append(f'rule 4: "late thirties" in a Day reading: {k}')
    if g == 'hour' and (m := re.search(r'fifties|past your late forties|after your late forties|Since your late forties', t)): problems.append(f'rule 4: "{m.group(0)}": {k}')
    if g == 'month' and (m := re.search(r'first jobs?|early jobs|study and first|jobs begin', t)): problems.append(f'rule 4: "{m.group(0)}": {k}')
    if g == 'month' and re.search(r'\byour twenties\b', t) and not re.search(r'teens|thirties', t): problems.append(f'rule 4: "your twenties" alone: {k}')

# ── rules 6 and 7 ──
if re.search(r'\bdraw', over['STAR hongluan · line']): problems.append('rule 6: the Red Matchmaker chip still draws')
for k, t in over.items():
    if 'star_void' in k and re.search(r'\b(because|since|this seat|than it reads)\b', t): problems.append(f'rule 7: {k}')

# ── the repetition ruling (RESCORE_NOTE): within one gate and tense no opening phrase on more than a third of the units,
#    "You still" on at most a third of the lived closes; and RA-031's close types held to a third of a gate and tense ──
def reps(units):
    grp = collections.defaultdict(list)
    for k, t in units.items():
        tl = tail(k)
        if tl.startswith('reading.') or tl.startswith('arriving.'): grp[tl].append(t)
    out = {}
    for g, L in sorted(grp.items()):
        op = collections.Counter(' '.join(t.split()[:3]) for t in L).most_common(1)[0]
        cl = collections.Counter(' '.join(sents(t)[-1].split()[:2]) for t in L).most_common(1)[0]
        out[g] = {'units': len(L), 'commonest opener (3 words)': list(op), 'You still closes': sum(sents(t)[-1].startswith('You still') for t in L), 'commonest close (2 words)': list(cl)}
    return out
R0, R1 = reps(live), reps(over)
MANDATED = {'arriving.decade.now', 'arriving.decade.coming'}  # the brief fixes "This decade" / "In your next decade" (REPORT, needs a ruling)
for g, v in R1.items():
    if g not in MANDATED and v['commonest opener (3 words)'][1] * 3 > v['units']: problems.append(f'repetition: "{v["commonest opener (3 words)"][0]}" opens {v["commonest opener (3 words)"][1]} of {v["units"]} {g}')
    if v['You still closes'] * 3 > v['units']: problems.append(f'repetition: "You still" closes {v["You still closes"]} of {v["units"]} {g}')
    if v['commonest close (2 words)'][1] * 3 > v['units']: problems.append(f'repetition (RA-031): "{v["commonest close (2 words)"][0]}" closes {v["commonest close (2 words)"][1]} of {v["units"]} {g}')

by = collections.Counter()
for r in rows:
    for x in r['rule'].split(' + '): by[x] += 1
measures = {'rows': len(rows), 'units in the station': len(live), 'rows per rule (a row may carry several)': dict(sorted(by.items())),
            'protected lines changed': sorted(r['key'] for r in rows if r['key'] in protected), 'protected lines in the station': len(protected),
            'joint ", and you" before': J0, 'joint ", and you" after': J1, 'year openers before': Y0, 'year openers after': Y1,
            'rule 3 clauses read by hand and left': REVIEWED,
            'repetition by gate and tense before': R0, 'repetition by gate and tense after': R1}
json.dump(measures, open(HERE + 'batch-measures.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('rows', len(rows), '| by rule:', dict(sorted(by.items())), '| protected changed', len(measures['protected lines changed']))
print('joint before', J0['with the joint'], '/', J0['sentences'], J0['share'], '| after', J1['with the joint'], '/', J1['sentences'], J1['share'])
print('decade and year units that hold it', J0['decade and year units that hold it'], '->', J1['decade and year units that hold it'], '| in both sentences', J0['decade and year units with it in both sentences'], '->', J1['decade and year units with it in both sentences'])
print('per guest after', J1['per guest (units, units that hold it)'])
print('year openers after', Y1)
if problems: print('\n'.join(problems)); print(len(problems), 'problem(s)'); sys.exit(1)
print('batch_build checks: clean')
