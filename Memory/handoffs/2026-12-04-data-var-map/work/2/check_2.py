#!/usr/bin/env python3
# Check of builder 2P2's outputs (guidance.*, codex.*). Run: python3 check_2.py
import json, os, re, sys
W = os.path.dirname(os.path.abspath(__file__)); W1 = os.path.join(os.path.dirname(W), '1a')
J = lambda p: json.load(open(p))
raw = [r for r in J(os.path.join(W1, 'fields_raw.json'))['fields'] if r['page'].startswith(('guidance.', 'codex.'))]
pages1 = [p['id'] for p in J(os.path.join(W1, 'pages.json'))['pages'] if p['id'].startswith(('guidance.', 'codex.'))]
pages = J(os.path.join(W, 'pages_2.json'))['pages']
trace = J(os.path.join(W, 'trace_2.json'))['trace']
needed = {v['id']: v for v in J(os.path.join(W, 'vars_needed_2.json'))['variables']}
base = {v['id']: v for v in J(os.path.join(W, 'base', 'variables.json'))['variables']}
axes = {a['id']: a for a in J(os.path.join(W, 'base', 'axes.json'))['axes']}
others = {}
for n in (1, 3, 4):
    f = os.path.join(W, 'vars_needed_%d.json' % n)
    if os.path.exists(f):
        d = J(f)
        for v in d['variables']: others[v['id']] = v
        for a in d.get('axes_needed') or []: axes.setdefault(a['id'], a)   # an axis another builder proposes
TYPES = {'text.teaser', 'text.reading', 'text.vocab', 'text.template', 'metric', 'icon', 'image', 'derived'}
TIERS = {'free', 'seeker', 'advisor'}
FLAGS = {'NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED', 'NO_DOOR', 'NOT_IN_STATION'}
BAD = re.compile(r'[—;]|\b(fate|destiny|lucky|fortune|verdict)\b', re.I)
GEN = re.compile(r'\(\d+px|~\d+/\d+|\b(text|block|paragraph|button) \(\d')
err = []
E = err.append
# 1. pages: all there, in the census order
ids = [p['id'] for p in pages]
if ids != pages1: E('pages differ from the census or are out of order: missing %s, extra %s' % (sorted(set(pages1) - set(ids)), sorted(set(ids) - set(pages1))))
# 2. the trace: every raw field once, to a field that exists or to a fixed list
tr = {}
for t in trace:
    k = (t['page'], t['ord'])
    if k in tr: E('trace twice: %s %s' % k)
    tr[k] = t
byp = {p['id']: p for p in pages}
for r in raw:
    t = tr.get((r['page'], r['ord']))
    if not t: E('raw field not in the trace: %s ord %s' % (r['page'], r['ord'])); continue
    p = byp.get(r['page'])
    if not p: continue
    if t['to'] == 'field':
        if t['field'] not in [f['field'] for f in p['fields']]: E('trace names no field: %s ord %s -> %s' % (r['page'], r['ord'], t['field']))
    elif t['to'] == 'fixed':
        if t['list'] not in ('labels', 'icons', 'images', 'marks'): E('bad fixed list: %s' % t)
    else: E('bad trace row: %s' % t)
if len(tr) != len(raw): E('trace rows %d, raw fields %d' % (len(tr), len(raw)))
# 3. fields
nf = 0; by_type = {}; flagged = {}; used = set()
for p in pages:
    for k in ('id', 'name', 'area', 'kind', 'component', 'file', 'reach', 'tiers', 'signal', 'fields', 'fixed'):
        if k not in p: E('%s: no key %s' % (p['id'], k))
    if not p['fields'] and not any(p['fixed'].values()): E('%s: no fields and no fixed items' % p['id'])
    names = [f['field'] for f in p['fields']]
    for n in set(names):
        if names.count(n) > 1: E('%s: field name twice: %s' % (p['id'], n))
    for f in p['fields']:
        nf += 1; w = '%s / %s' % (p['id'], f.get('field'))
        if not f.get('field'): E(w + ': no name')
        if GEN.search(f.get('field', '')): E(w + ': a generated name is left')
        if f.get('type') not in TYPES: E(w + ': type %s' % f.get('type'))
        by_type[f.get('type')] = by_type.get(f.get('type'), 0) + 1
        if f.get('from') not in TIERS: E(w + ': from %s' % f.get('from'))
        if not set(f.get('locked_for', [])) <= TIERS: E(w + ': locked_for %s' % f.get('locked_for'))
        if not isinstance(f.get('singleton'), bool): E(w + ': singleton')
        if 'sel' not in f or 'note' not in f or 'flags' not in f: E(w + ': sel, note or flags missing')
        if not f.get('vars'): E(w + ': no vars')
        need_flags = set()
        for v in f.get('vars', []):
            vid = v.get('var'); used.add(vid)
            rec = base.get(vid) or needed.get(vid) or others.get(vid)
            if not rec: E(w + ': var not in the base or a vars_needed file: %s' % vid); continue
            ax = v.get('axis')
            if ax not in axes: E(w + ': axis not in the base: %s' % ax); continue
            if v.get('count') != axes[ax]['count']: E(w + ': count %s differs from the axis %s x %s' % (v.get('count'), ax, axes[ax]['count']))
            if ax != rec['axis']: E(w + ': axis %s differs from the variable (%s). It must be in disputes_2.md' % (ax, rec['axis']))
            need_flags |= set(rec.get('flags') or []) | set(axes[ax].get('flags') or [])
        if not need_flags <= set(f.get('flags', [])): E(w + ': flags missing: %s' % sorted(need_flags - set(f.get('flags', []))))
        if not set(f.get('flags', [])) <= FLAGS: E(w + ': unknown flag')
        for fl in f.get('flags', []): flagged[fl] = flagged.get(fl, 0) + 1
        if f.get('flags') and not f.get('note'): E(w + ': flagged with no note')
        own = f.get('note', '').split(' NEW_AXIS:')[0].split(' SPECIAL_FAMILY:')[0].split(' AXIS_CHANGED:')[0].split(' NOT_IN_STATION:')[0].split(' COUNT_UNPROVEN:')[0]
        if BAD.search(f.get('field', '')) or BAD.search(own): E(w + ': prose rule broken in the name or the note')
    for k in ('labels', 'icons', 'images', 'marks'):
        if k not in p['fixed']: E('%s: fixed has no %s' % (p['id'], k))
    if BAD.search(p.get('note', '') or '') or BAD.search(p.get('signal', '') or ''): E('%s: prose rule broken in the page note or signal' % p['id'])
    if not isinstance(p.get('signal'), str) or not p['signal']: E('%s: no signal' % p['id'])
# 4. the needed variables
for v in needed.values():
    w = 'vars_needed ' + v['id']
    for k in ('id', 'type', 'name', 'axis', 'count', 'forms', 'form_axis', 'alternates', 'units', 'written', 'status', 'source', 'flags', 'flag_note', 'notes', 'proof'):
        if k not in v: E(w + ': no key ' + k)
    if v['id'] in base: E(w + ': already in the base')
    if v['type'] not in TYPES: E(w + ': type')
    if v['axis'] not in axes: E(w + ': axis not in the base')
    elif v['count'] != axes[v['axis']]['count']: E(w + ': count differs from the axis')
    if v['units'] != v['count'] * v['forms'] * v['alternates'] and not re.search(r'[Uu]nits|kinds|phrases|sentences', v.get('notes', '')): E(w + ': units differ from count x forms x alternates with no reason in notes')
    if v['source'].get('kind') == 'code' and v['type'].startswith('text') and 'NOT_IN_STATION' not in v['flags']: E(w + ': code text without NOT_IN_STATION')
    if not v.get('proof'): E(w + ': no proof')
    if v['id'] not in used: E(w + ': no field draws it')
    for k in ('name', 'notes', 'proof'):
        if re.search(r';|\b(fate|destiny|lucky|fortune|verdict)\b', v.get(k, ''), re.I): E(w + ': prose rule broken in ' + k)
print('pages %d of %d' % (len(pages), len(pages1)))
print('raw fields %d, trace rows %d (to a field %d, to fixed %d)' % (len(raw), len(tr), sum(1 for t in trace if t['to'] == 'field'), sum(1 for t in trace if t['to'] == 'fixed')))
print('fields %d: %s' % (nf, ', '.join('%s %d' % kv for kv in sorted(by_type.items()))))
print('singletons %d' % sum(1 for p in pages for f in p['fields'] if f['singleton']))
print('variables bound %d: base %d, needed here %d, needed by another builder %d' % (len(used), len([u for u in used if u in base]), len([u for u in used if u in needed]), len([u for u in used if u not in base and u not in needed and u in others])))
print('needed variables %d: %s' % (len(needed), ', '.join('%s %d' % (t, sum(1 for v in needed.values() if v['type'] == t)) for t in sorted(set(v['type'] for v in needed.values())))))
print('flags on fields: %s' % ', '.join('%s %d' % kv for kv in sorted(flagged.items())))
if err:
    print('FAIL: %d' % len(err))
    for e in err[:80]: print(' -', e)
    sys.exit(1)
print('PASS')
