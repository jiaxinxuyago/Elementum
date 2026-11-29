# The AU batch (owner AU-1 to AU-16 A, 2026-11-29): the station and the re-audit findings → sixteen writer worklists.
# python3 make-worklists.py   (run from the repo root after the engine rulings; reads the gates' current failures)
import json, re, glob, os, subprocess, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
ST = ROOT + 'Reading/Database/templates/by_axis/json/'
AUD = ROOT + 'ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/audit/'
KEYRE = r'(POSITION \w+ · [\w.]+|GOD \w+ · [\w.]+|TEMPLATED tpl_\w+ · [\w.]+|SEASON \w+\.\w+ · reading|STRUCTURE \w+ · [\w.]+|TG_PATTERN \w+ · [\w.]+)'
# the auditors' MAJOR and MINOR findings, by the keys they cite (TWEAKs are landed)
F = collections.defaultdict(list)
for f in sorted(glob.glob(AUD + '*.md')):
    for line in open(f, encoding='utf8'):
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) >= 8 and re.match(r'^[A-Z]{2}-?\d+$', c[0]) and c[1] in ('MAJOR', 'MINOR'):
            for k in set(re.findall(KEYRE, c[4] + ' ' + c[5])): F[k.rstrip('.')].append({'id': c[0], 'severity': c[1], 'what': c[6][:600], 'fix': ' | '.join(c[7:])[:900]})
def run(cmd): return subprocess.run(cmd, cwd=ROOT + 'Elementum_App', capture_output=True, text=True).stdout
seatfail = collections.defaultdict(list)
for l in run(['node', 'tools/qa-seat-gate.mjs']).split('\n'):
    for k in re.findall(r'POSITION \w+ · [\w.]+', l): seatfail[k].append(l.split(': ', 1)[-1] if ' and ' not in l.split(':')[0] else l)
domfail = collections.defaultdict(list)
for l in run(['node', 'tools/qa-domains-gate.mjs']).split('\n'):
    for k in re.findall(KEYRE, l): domfail[k].append(l)
rd = lambda p: json.load(open(ST + p, encoding='utf8'))
GODS = ['bijian', 'jiecai', 'shishen', 'shangguan', 'piancai', 'zhengcai', 'qisha', 'zhengguan', 'pianyin', 'zhengyin']
CH = {'bijian': 'the Twin (self-reliance, equals)', 'jiecai': 'the Rival (competition, sharing what you have)', 'shishen': 'the Artisan (ease, appetite, making things)', 'shangguan': 'the Virtuoso (a sharp voice, talent that rebels)', 'piancai': 'the Horizon (range, side doors, windfalls)', 'zhengcai': 'the Steward (careful keeping, earned value)', 'qisha': 'the General (pressure that forges, hard tests)', 'zhengguan': 'the Magistrate (rules, duty, a role)', 'pianyin': 'the Alchemist (strange knowledge, private study)', 'zhengyin': 'the Sage (shelter, learning, being looked after)'}
WHERE = {'year': 'Early Chapter, birth to 15: the first home, the family you grew up in', 'month': 'Rising Chapter, 16 to 34: work, study, parents and siblings, for a reader who may be 18', 'day': 'Home Chapter, 35 to 47: the self, a partner, the home', 'hour': 'Late Chapter, 48 on: the people after you (children, younger relatives, someone you train)'}
BUD = {'teaser': [10, 30], 'reading': [55, 85], 'domain_readings': [35, 60], 'relations': [30, 55], 'turn_catalyst': [10, 30], 'turn_friction': [10, 30], 'shadow_line': [10, 30], 'health_line': [10, 30]}
W = {}
# 1 · the seat readings, every field (AU-12 second pass, with AU-3, AU-4, AU-9)
for g in GODS:
    lines = []
    for f in sorted(glob.glob(ST + f'POSITION/{g}_*.json')):
        seat = os.path.basename(f)[:-5]; c = json.load(open(f, encoding='utf8'))['candidates']; gate = seat.split('_')[1]
        fields = [(k, k) for k in ('teaser', 'reading', 'relations', 'turn_catalyst', 'turn_friction', 'shadow_line', 'health_line') if isinstance(c.get(k), str)]
        fields += [(f'domain_readings.{d}', 'domain_readings') for d in (c.get('domain_readings') or {})]
        for p, kind in fields:
            key = f'POSITION {seat} · {p}'; now = c[p] if '.' not in p else c['domain_readings'][p.split('.')[1]]
            lines.append({'key': key, 'field': kind, 'seat': seat, 'where': WHERE[gate], 'defline': c.get('defline'), 'words': BUD[kind], 'now': now, 'gate_problems': seatfail.get(key, []), 'findings': F.get(key, [])})
    W[f'seat-{g}'] = {'writer': f'seat-{g}', 'character': CH[g], 'kind': 'seat', 'lines': lines}
# 2 · the Domains beats the gate or the auditors catch (AU-2, AU-3, AU-9, the Late Chapter openings) and the gap rows
beats = {'beats-a': [], 'beats-b': []}
for f in sorted(glob.glob(ST + 'POSITION/*.json')):
    seat = os.path.basename(f)[:-5]; c = json.load(open(f, encoding='utf8'))['candidates']; gate = seat.split('_')[1]
    for d, u in (c.get('domain_climb') or {}).items():
        for k, t in u.items():
            key = f'POSITION {seat} · domain_climb.{d}.{k}'
            late = gate == 'hour' and k == 'lived' and not re.match(r'^(In|By|Through|Since|From) your Late Chapter', t)
            if domfail.get(key) or F.get(key) or late:
                beats['beats-a' if gate in ('year', 'month') else 'beats-b'].append({'key': key, 'kind': k, 'seat': seat, 'domain': d, 'where': WHERE[gate], 'how_you_are': u.get('recognition'), 'now': t, 'gate_problems': domfail.get(key, []) + (['a Late Chapter lived beat opens on the chapter (DOM-P1)'] if late else []), 'findings': F.get(key, [])})
tpl = rd('TEMPLATED/tpl_domains.json')['candidates']
for d, gs in tpl.get('domain_gaps', {}).items():
    for gk, t in gs.items():
        key = f'TEMPLATED tpl_domains · domain_gaps.{d}.{gk}'
        if domfail.get(key) or F.get(key): beats['beats-b'].append({'key': key, 'kind': 'gap', 'domain': d, 'where': WHERE.get(gk, gk), 'now': t, 'gate_problems': domfail.get(key, []), 'findings': F.get(key, [])})
for w, lines in beats.items(): W[w] = {'writer': w, 'kind': 'domains', 'lines': lines}
# 3 · the decade lines (AU-5) and their findings
dec = {'decades-a': [], 'decades-b': []}
for g in GODS:
    c = rd(f'GOD/{g}.json')['candidates']
    for d, poles in (c.get('decade_lines') or {}).items():
        for pole, ts in poles.items():
            for tense, t in ts.items():
                key = f'GOD {g} · decade_lines.{d}.{pole}.{tense}'
                if domfail.get(key) or F.get(key): dec['decades-a' if d in ('Family', 'Career', 'Wealth', 'Love') else 'decades-b'].append({'key': key, 'kind': 'decade', 'character': CH[g], 'domain': d, 'pole': pole, 'tense': tense, 'now': t, 'gate_problems': domfail.get(key, []), 'findings': F.get(key, [])})
for w, lines in dec.items(): W[w] = {'writer': w, 'kind': 'domains', 'lines': lines}
# 4 · the Blueprint: season needs (AU-6), path notes (AU-7), state notes with findings; bond versions (AU-13) and bonds with findings
U = rd('TEMPLATED/tpl_depth.json')['candidates']['units']
bpa = []
for k, t in sorted(U.items()):
    if re.match(r'^GOD \w+ · season_need\.', k) or (k.startswith('STRUCTURE ') and (domfail.get(k) or F.get(k))):
        bpa.append({'key': k, 'kind': 'season_need' if 'season_need' in k else 'status' if '· status' in k else 'structure', 'now': t, 'gate_problems': domfail.get(k, []), 'findings': F.get(k, [])})
for x in json.load(open(HERE + 'path-notes.json')):
    bpa.append({'key': x['key'], 'kind': 'status', 'new_key': True, 'now': x['now'], 'path_source': x['source'], 'charts_per_6000': x['n'], 'gate_problems': [], 'findings': []})
W['bp-needs-notes'] = {'writer': 'bp-needs-notes', 'kind': 'domains', 'lines': bpa}
bpb = []
for k, t in sorted(U.items()):
    m = re.match(r'^TEMPLATED tpl_depth · bond\.(\w+)\.(\w+)$', k)
    if not m: continue
    touches = any(g in m.group(2) for g in ('day', 'hour')); has_v = f'{k}.lived' in U
    if touches and not has_v:
        for v in ('lived', 'coming'): bpb.append({'key': f'{k}.{v}', 'kind': 'bond', 'new_key': True, 'version': v, 'base_now': t, 'now': None, 'gate_problems': [], 'findings': F.get(k, [])})
for k, t in sorted(U.items()):
    if re.match(r'^TEMPLATED tpl_depth · bond\.', k) and (domfail.get(k) or F.get(k)) and not any(x['key'] == k for x in bpb):
        if re.match(r'^TEMPLATED tpl_depth · bond\.\w+\.\w+$', k) and f'{k}.lived' not in U and any(g in k.split('.')[-1] for g in ('day', 'hour')): continue  # replaced by its versions
        bpb.append({'key': k, 'kind': 'bond', 'now': t, 'gate_problems': domfail.get(k, []), 'findings': F.get(k, [])})
W['bp-bonds'] = {'writer': 'bp-bonds', 'kind': 'domains', 'lines': bpb}
for w, v in W.items():
    json.dump(v, open(HERE + f'w-{w}.json', 'w'), ensure_ascii=False, indent=1)
    print(w.ljust(18), len(v['lines']), 'lines', sum(1 for l in v['lines'] if l.get('gate_problems') or l.get('findings')), 'with a problem or finding')
