"""Check 3: the slim copy the dev bar reads. Exactly the shape of 03_PHASES_3_TO_5.md section 7, every row of the source with equal values."""
from common import *
D = ROOT + '/Elementum_App/src/components/dev/dataVarMap.generated.json'
raw = open(D, encoding='utf-8').read(); S = json.loads(raw)
r = Rep('slim copy: shape of section 7 and equal values')
r.chk(raw.count('\n') == 1 and raw.endswith('\n'), 'the file is not one line'); r.eq('compact JSON', raw.strip(), json.dumps(S, ensure_ascii=False, separators=(',', ':')))
gen = load(DM + '_generated.json')
r.eq('top keys', list(S), ['hash', 'totals', 'axes', 'variables', 'pages']); r.eq('hash', S['hash'], gen['hash'])
F = [f for p in P for f in p['fields']]
r.eq('totals', S['totals'], {'axes': len(A), 'variables': len(V), 'pages': len(P), 'fields': len(F), 'obsolete': len(O), 'obsolete_by_status': dict(collections.Counter(o['status'] for o in O))})
r.eq('totals keys', list(S['totals']), ['axes', 'variables', 'pages', 'fields', 'obsolete', 'obsolete_by_status'])
nosample = []
AXK = ['display', 'name', 'kind', 'count', 'of', 'members', 'status', 'flags', 'tier', 'folder', 'basis']
r.eq('axis ids in order', list(S['axes']), [a['id'] for a in A])
for a in A:
    s = S['axes'].get(a['id'])
    if s is None: r.bad.append(f"axis {a['id']} missing"); continue
    extra = set(s) - set(AXK) - {'rule'}; r.chk(not extra and set(AXK) <= set(s), f"axis {a['id']} keys {sorted(s)}")
    want = {'display': a['display'], 'name': a['name'], 'kind': a['kind'], 'count': a['count'], 'of': a['of'], 'status': a['status'], 'flags': a['flags'], 'tier': a.get('new_axis_tier'), 'folder': a.get('station_folder'), 'basis': a['basis']}
    for k, w in want.items(): r.eq(f"axis {a['id']} {k}", s.get(k), w)
    if a.get('members') is not None and len(a['members']) <= 30:   # an empty list is a list (NONE)
        r.eq(f"axis {a['id']} members", s['members'], a['members']); r.chk('rule' not in s, f"axis {a['id']}: rule on an axis with a list")
    else:
        r.eq(f"axis {a['id']} rule", s.get('rule'), a.get('members_rule') or (f"{len(a['members'])} members" if a.get('members') else '')); r.eq(f"axis {a['id']} samples", s['members'], four(a))
        if a.get('members'): r.chk(len(s['members']) == 4, f"axis {a['id']}: a list of {len(a['members'])} gives {len(s['members'])} samples, not four")
        if len(s['members']) == 0: nosample.append(a['id'])
        elif len(s['members']) != 4: r.bad.append(f"axis {a['id']}: {len(s['members'])} samples (section 7 says four)")
    r.chk(len(s['members']) <= 30, f"axis {a['id']}: more than thirty members in the slim copy")
big = [k for k, x in S['axes'].items() if len(x['members']) > 30]
VK = ['type', 'name', 'axis', 'count', 'forms', 'alternates', 'units', 'written', 'to_write', 'per', 'status', 'source', 'flags', 'note']
r.eq('variable ids in order', list(S['variables']), [v['id'] for v in V])
for v in V:
    s = S['variables'].get(v['id'])
    if s is None: r.bad.append(f"variable {v['id']} missing"); continue
    r.eq(f"variable {v['id']} keys", list(s), VK)
    for k in ('type', 'name', 'axis', 'count', 'forms', 'alternates', 'units', 'written', 'status', 'flags'): r.eq(f"variable {v['id']} {k}", s[k], v[k])
    r.eq(f"variable {v['id']} to_write", s['to_write'], v.get('to_write')); r.eq(f"variable {v['id']} per", s['per'], v.get('per')); r.eq(f"variable {v['id']} note", s['note'], v.get('notes') or '')
    src = v['source']; r.chk(isinstance(s['source'], str) and s['source'].startswith(src['kind']) and (not src.get('path') or src['path'] in s['source']), f"variable {v['id']} source string: {s['source'][:120]}")
    key = ', '.join(src['key']) if isinstance(src.get('key'), list) else src.get('key')
    r.chk(not key or str(key) in s['source'], f"variable {v['id']}: key not in the source string")
    for al in src.get('also') or []: r.chk(al in s['source'], f"variable {v['id']}: other home {al[:60]} not in the source string")
PK = ['id', 'name', 'area', 'kind', 'tiers', 'test', 'overlay', 'from_code', 'note', 'fields', 'fixed']
FK = ['field', 'from', 'locked', 'singleton', 'all_shown', 'sel', 'note', 'vars']
BK = ['var', 'axis', 'count', 'per', 'type', 'flags', 'when']
r.eq('page ids in order', [p['id'] for p in S['pages']], [p['id'] for p in P])
nb = 0
for p, s in zip(P, S['pages']):
    r.eq(f"page {p['id']} keys", list(s), PK)
    r.eq(f"page {p['id']} values", [s['id'], s['name'], s['area'], s['kind'], s['tiers'], s['test'], s['overlay'], s['from_code'], s['note']], [p['id'], p['name'], p['area'], p['kind'], p['tiers'], p['signal']['test'], p.get('overlay') is True, p.get('from_code') is True, p.get('note') or ''])
    fx = p['fixed']; r.eq(f"page {p['id']} fixed", s['fixed'], {'labels': fx.get('labels') or [], 'icons': len(fx.get('icons') or []), 'images': len(fx.get('images') or []), 'marks': len(fx.get('marks') or [])})
    r.eq(f"page {p['id']} fixed keys", list(s['fixed']), ['labels', 'icons', 'images', 'marks'])
    r.eq(f"page {p['id']} field count", len(s['fields']), len(p['fields']))
    for f, sf in zip(p['fields'], s['fields']):
        w = f"{p['id']} · {f['field']}"
        r.eq(f'{w} keys', list(sf), FK)
        r.eq(f'{w} values', [sf['field'], sf['from'], sf['locked'], sf['singleton'], sf['all_shown'], sf['sel'], sf['note']], [f['field'], f['from'], f['locked_for'], f['singleton'], f.get('all_shown') is True, f.get('sel') or None, f.get('note') or ''])
        r.eq(f'{w} binding count', len(sf['vars']), len(f['vars']))
        for e, se in zip(f['vars'], sf['vars']):
            nb += 1
            r.eq(f"{w} · {e['var']} keys", list(se), BK)
            r.eq(f"{w} · {e['var']}", se, {'var': e['var'], 'axis': e['axis'], 'count': e['count'], 'per': e.get('per'), 'type': e['type'], 'flags': e.get('flags') or [], 'when': e.get('when')})
size = os.path.getsize(D)
import gzip
print(f'   size {size:,} bytes ({size / 1024:.0f} KB), gzip {len(gzip.compress(raw.encode())) / 1024:.0f} KB. Axes of the slim copy with more than 30 members: {big}. Axes over thirty in the source: {[a["id"] for a in A if a.get("members") and len(a["members"]) > 30]}. Given by a rule with no sample in the source: {len(nosample)}')
sys.exit(1 if r.done(f"{len(S['axes'])} axes, {len(S['variables'])} variables, {len(S['pages'])} pages, {sum(len(p['fields']) for p in S['pages'])} fields, {nb} bindings") else 0)
