#!/usr/bin/env python3
# Check 6, second part: recount 30 station-held families from the station by a rule of my own, and
# test that every station line is hung on the member its key names.
import json, os, re, glob, random
R = '/home/user/elementum'
DM = f'{R}/Reading/Database/datamap'; T = f'{R}/Reading/Database/templates'; BV = f'{T}/by_variable'; ST = f'{T}/by_axis/json'
axes = json.load(open(f'{DM}/axes.json'))['axes']; AX = {a['id']: a for a in axes}
variables = json.load(open(f'{DM}/variables.json'))['variables']; VAR = {v['id']: v for v in variables}
recs = json.load(open('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa4/station_recs.json'))
slug = lambda i: re.sub(r'[^A-Za-z0-9._-]', '_', i.replace(' · ', '.'))
def leaves(x):
    if x is None: return 0
    if isinstance(x, dict): return sum(leaves(y) for y in x.values())
    if isinstance(x, list): return sum(leaves(y) for y in x)
    return 1
def my_count(v):
    file = re.match(r'^TEMPLATED/([A-Za-z0-9_]+)\.json$', v['source']['path']).group(1)
    c = json.load(open(f'{ST}/TEMPLATED/{file}.json', encoding='utf8'))['candidates']
    rest = v['id'][len(file) + 3:]
    if not isinstance(c.get('units'), dict): return leaves(c.get(rest)), 'flat'
    kind, name = (rest.split(' · ', 1) + [None])[:2] if ' · ' in rest else (None, rest)
    sibs = [x['id'][len(file) + 3:] for x in variables if x['id'].startswith(file + ' · ') and x['id'] != v['id']]
    n = 0
    for k in c['units']:
        if ' · ' in k: head, tail = k.split(' · ', 1); kk = head.split(' ')[0]
        else: kk, tail = None, k
        def fits(r):
            rk, rn = (r.split(' · ', 1) + [None])[:2] if ' · ' in r else (None, r)
            return rk == kk and (tail == rn or tail.startswith(rn + '.'))
        if not fits(rest): continue
        if any(fits(s) and len(s) > len(rest) for s in sibs): continue   # a finer sibling takes it
        n += 1
    return n, 'units'
random.seed(4)
plain = [i for i in recs if not VAR[i].get('split_of')]
sample = random.sample(plain, 30)
off = 0
for vid in sample:
    v = VAR[vid]; n, how = my_count(v)
    j = json.load(open(f'{BV}/json/{slug(vid)}.json', encoding='utf8'))
    listed = sum(len(m.get('lines', [])) for m in j.get('members', [])) + len(j.get('station_rows', []))
    w = v['written']; un = v.get('written_unreachable') or 0
    ok = (n == listed) and (n in (w, w + un))
    miss_ok = (max(0, v['units'] - w) == j['map'].get('missing')) if not v.get('per') else True
    if not ok or not miss_ok: off += 1
    print(('OK ' if ok and miss_ok else 'OFF'), f'{vid:55s} station {n:4d} ({how}) | record lists {listed:4d} | map written {w:4d} unreachable {un:3d} units {v["units"]:4d} missing {j["map"].get("missing")}')
print('sample 30, off:', off)
# the member a line hangs on is named by its key
stems = {os.path.basename(f)[:-5]: json.load(open(f, encoding='utf8'))['key'] for f in glob.glob(f'{ST}/STEM/*.json')}
gods = {os.path.basename(f)[:-5]: json.load(open(f, encoding='utf8'))['key'] for f in glob.glob(f'{ST}/GOD/*.json')}
BR = dict(zi='子', chou='丑', yin='寅', mao='卯', chen='辰', si='巳', wu='午', wei='未', shen='申', you='酉', xu='戌', hai='亥')
def alias_map(a, seen=None, out=None):
    seen = seen or set(); out = out if out is not None else {}
    if not a or a['id'] in seen: return out
    seen.add(a['id'])
    for m, l in (a.get('aliases') or {}).items():
        for x in l: out.setdefault(str(m).lower(), set()).add(str(x).lower())
    if a['id'] == 'STEM':
        for n, s in stems.items(): out.setdefault(s.lower(), set()).add(n)
    if a['id'] == 'GOD':
        for n, s in gods.items(): out.setdefault(s.lower(), set()).add(n)
    if a['id'] == 'BRANCH':
        for n, s in BR.items(): out.setdefault(s, set()).add(n)
    for p in a.get('of') or []: alias_map(AX.get(p), seen, out)
    return out
tested = 0; odd = []
for vid in recs:
    v = VAR[vid]; a = AX[v['axis']]
    j = json.load(open(f'{BV}/json/{slug(vid)}.json', encoding='utf8'))
    if 'members' not in j or a['count'] == 1: continue
    al = alias_map(a)
    for m in j['members']:
        parts = str(m['member']).lower().split('_')
        for l in m.get('lines', []):
            tested += 1
            toks = set(re.split(r'[ ·.\[\]"]+', l['key'].lower()))
            # every part of the member (or one of its other keys) must be a token of the station key
            def named(p): return p in toks or any(x in toks for x in al.get(p, ()))
            # a member name that itself holds an underscore: try the whole and every joining of parts
            whole = str(m['member']).lower()
            if whole in toks or any(x in toks for x in al.get(whole, ())): continue
            if all(named(p) for p in parts): continue
            odd.append((vid, m['member'], l['key']))
print('lines hung on a member, tested', tested, 'whose key does not name the member', len(odd))
from collections import Counter
for (vid, n) in Counter(o[0] for o in odd).most_common(40): 
    ex = next(o for o in odd if o[0] == vid)
    print('  ', n, vid, '| e.g. member', ex[1], '<- key', ex[2])
