#!/usr/bin/env python3
# The map block of the 91 pivots: every station key in every folder has the right record, with the source's numbers.
import json, glob, os, re
from collections import Counter
R = '/home/user/elementum'; DM = f'{R}/Reading/Database/datamap'; T = f'{R}/Reading/Database/templates'
VV = json.load(open(f'{DM}/variables.json')); variables = VV['variables']; keys = VV['keys']
obsolete = json.load(open(f'{DM}/obsolete.json'))['obsolete']
order = json.load(open(f'{T}/by_axis/json/_ORDER.json'))
st = {}
for folder, names in order.items():
    if folder == 'TEMPLATED': continue
    for n in names:
        p = f'{T}/by_axis/json/{folder}/{n}.json'
        if os.path.exists(p):
            for k in (json.load(open(p, encoding='utf8')).get('candidates') or {}):
                if k != '__ore': st.setdefault(k, set()).add(folder)
print('station keys', len(st), 'folder and key pairs', sum(len(v) for v in st.values()))
def home(s):
    if not s or s.get('kind') != 'station': return None
    m = re.match(r'^([A-Z_]+)/', s.get('path') or ''); k = re.match(r'^candidates\.([A-Za-z0-9_]+)$', s.get('key') or '')
    return (m.group(1), k.group(1)) if m and k else None
def lives(text):
    m = re.match(r'^([A-Z_]+)/[^ ]+ · candidates\.([A-Za-z0-9_]+)', text or '')
    return (m.group(1), m.group(2)) if m else None
bad = []; kinds = Counter()
for k, folders in sorted(st.items()):
    j = json.load(open(f'{T}/by_variable/json/{k}.json', encoding='utf8'))
    md = open(f'{T}/by_variable/md/{k}.md', encoding='utf8').read()
    recs = j['map']['records']
    for f in folders:
        exp_v = [v for v in variables if (f, k) in (home(v['source']), home((v['source'] or {}).get('twin')))]
        exp_o = [o for o in obsolete if lives(o.get('lives_in')) == (f, k)]
        exp_k = [x for x in keys if lives(x.get('station_path')) == (f, k)]
        got = [r for r in recs if r['station_key'] == f'{f}.{k}']
        gv = [r for r in got if r['kind'] == 'variable']; go = [r for r in got if r['kind'] == 'obsolete']; gk = [r for r in got if r['kind'] == 'key']; gn = [r for r in got if r['kind'] == 'none']
        for r in got: kinds[r['kind']] += 1
        if sorted(r['id'] for r in gv) != sorted(v['id'] for v in exp_v): bad.append(('VARS', f, k))
        if sorted(r['id'] for r in go) != sorted(o['id'] for o in exp_o): bad.append(('OBS', f, k))
        if sorted(r['id'] for r in gk) != sorted(x['id'] for x in exp_k): bad.append(('KEYS', f, k))
        if gn and (exp_v or exp_o or exp_k): bad.append(('NONE BUT HELD', f, k))
        if gn: print('   the map holds no record for the station key', f'{f}.{k}')
        for r in gv:
            v = next(x for x in exp_v if x['id'] == r['id'])
            for kk in ('type', 'axis', 'count', 'shown_as', 'forms', 'alternates', 'units', 'written', 'status', 'flags', 'pages'):
                if r.get(kk) != v.get(kk): bad.append(('FIELD', v['id'], kk))
            row = f"| `{f}.{k}` | `{v['id']}` | {v['type']} | {v['shown_as']} | {v['forms']} | {v['alternates']} | {v['units']:,} | "
            if row not in md: bad.append(('MD ROW', v['id']))
    if len(recs) != sum(1 for r in recs if r['station_key'].split('.', 1)[0] in folders): bad.append(('EXTRA RECORDS', k))
print('record kinds over all pivots', dict(kinds))
print('BAD', len(bad), bad[:20])
