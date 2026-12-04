#!/usr/bin/env python3
# Check of builder 2P1's outputs. Run: python3 check_1.py   (exit 0 = pass)
import json, os, re, sys, glob
H = os.path.dirname(os.path.abspath(__file__))
W = os.path.dirname(H)
AREA = ('firstrun', 'revelation', 'reading', 'app')
raw = [r for r in json.load(open(W + '/1a/fields_raw.json'))['fields'] if r['page'].split('.')[0] in AREA]
order = [p['id'] for p in json.load(open(W + '/1a/pages.json'))['pages'] if p['id'].split('.')[0] in AREA]
pages = json.load(open(H + '/pages_1.json'))['pages']
trace = json.load(open(H + '/trace_1.json'))['trace']
need = json.load(open(H + '/vars_needed_1.json'))['variables']
base = {v['id']: v for v in json.load(open(H + '/base/variables.json'))['variables']}
axes = {a['id']: a for a in json.load(open(H + '/base/axes.json'))['axes']}
known = dict(base)
for f in sorted(glob.glob(H + '/vars_needed_*.json')):
    j = json.load(open(f))
    for v in (j['variables'] if isinstance(j, dict) else j): known.setdefault(v['id'], v)
errs = []
E = errs.append
TYPES = {'text.teaser', 'text.reading', 'text.vocab', 'text.template', 'metric', 'icon', 'image', 'derived'}
GEN = re.compile(r'\(\d+px|~\d+/\d+|\b(div|span|p|b|em|i|h[1-6]|small|button|img|svg|li|ul)[.~>]')
BAD = re.compile(r'[—;]|\b(fate|destiny|lucky|fortune|verdict)\b', re.I)
def prose(where, s):
    # ids, selectors and code names are left out of the plain-words test
    t = re.sub(r'[A-Za-z_]+\.[A-Za-z_.]*verdict|fold_verdict|cta_verdict|es\.verdict|FOLD_VERDICT', '', s or '')
    m = BAD.search(t)
    if m: E(f'plain words: "{m.group(0)}" in {where}: {t[max(0, m.start() - 40):m.end() + 20]!r}')
# 1. pages: all there, in order
ids = [p['id'] for p in pages]
if ids != order: E(f'pages are not the {len(order)} of the area in the order of 1a: missing {sorted(set(order) - set(ids))}, extra {sorted(set(ids) - set(order))}')
byid = {p['id']: p for p in pages}
# 2. trace: every raw field once
want = {(r['page'], r['ord']) for r in raw}
got = [(t['page'], t['ord']) for t in trace]
if len(got) != len(set(got)): E('a raw field is in the trace twice')
for k in sorted(want - set(got)): E(f'raw field not in the trace: {k}')
for k in sorted(set(got) - want): E(f'trace row with no raw field: {k}')
for t in trace:
    p = byid.get(t['page'])
    if not p: E(f'trace page unknown: {t["page"]}'); continue
    if t['to'] == 'field':
        if t['field'] not in [f['field'] for f in p['fields']]: E(f'trace names a field the page does not have: {t["page"]} / {t["field"]}')
    elif t['to'] == 'fixed':
        if t['list'] not in ('labels', 'icons', 'images', 'marks'): E(f'trace fixed list unknown: {t}')
    else: E(f'trace row goes nowhere: {t}')
# 3. fields
nf = 0; bytype = {}; flags = {}
for p in pages:
    for k in ('id', 'name', 'area', 'kind', 'component', 'file', 'reach', 'tiers', 'signal', 'fields', 'fixed'):
        if k not in p: E(f'{p.get("id")}: no key {k}')
    if p['kind'] not in ('catalogue', 'art', 'reading', 'flow', 'utility'): E(f'{p["id"]}: kind {p["kind"]}')
    if not p['fields'] and not any(p['fixed'].values()): E(f'{p["id"]}: no fields and no fixed items')
    prose(p['id'] + ' signal', p['signal']); prose(p['id'] + ' note', p.get('note', ''))
    seen = set()
    for f in p['fields']:
        nf += 1; w = f'{p["id"]} / {f.get("field")}'
        for k in ('field', 'vars', 'type', 'from', 'locked_for', 'singleton', 'sel', 'flags', 'note'):
            if k not in f: E(f'{w}: no key {k}')
        if not f.get('field'): E(f'{w}: no name')
        if f['field'] in seen: E(f'{w}: name used twice on the page')
        seen.add(f['field'])
        if GEN.search(f['field']): E(f'{w}: a generated name is left')
        if f['type'] not in TYPES: E(f'{w}: type {f["type"]}')
        if f['from'] not in ('free', 'seeker', 'advisor'): E(f'{w}: from {f["from"]}')
        if not f['sel']: E(f'{w}: no sel')
        if not f['vars']: E(f'{w}: no vars')
        prose(w + ' name', f['field']); prose(w + ' note', f['note'])
        bytype[f['type']] = bytype.get(f['type'], 0) + 1
        for v in f['vars']:
            for k in ('var', 'axis', 'count'):
                if k not in v or v[k] is None: E(f'{w}: var with no {k}: {v}')
            d = known.get(v['var'])
            if not d: E(f'{w}: var {v["var"]} is not in the base and not in a vars_needed file'); continue
            if d['axis'] != v['axis'] or d['count'] != v['count']: E(f'{w}: {v["var"]} is {d["axis"]} × {d["count"]} in its definition, the field says {v["axis"]} × {v["count"]}')
            a = axes.get(v['axis'])
            if a is None:
                if v['axis'] != 'NONE': E(f'{w}: axis {v["axis"]} is not in the base')
            else:
                if a['count'] != v['count']: E(f'{w}: {v["var"]} count {v["count"]} is not the count of {a["id"]}, {a["count"]}')
                for fl in a.get('flags', []):
                    if fl not in f['flags']: E(f'{w}: flag {fl} of axis {a["id"]} is not on the field')
            for fl in d.get('flags', []):
                if fl not in f['flags']: E(f'{w}: flag {fl} of {v["var"]} is not on the field')
            prose(w + ' when', v.get('when', ''))
        for fl in f['flags']:
            flags[fl] = flags.get(fl, 0) + 1
            if fl + ':' not in f['note'] and fl not in f['note']: E(f'{w}: flag {fl} with no line in the note')
    for k in ('labels', 'icons', 'images', 'marks'):
        if k not in p['fixed']: E(f'{p["id"]}: fixed has no {k}')
        for x in p['fixed'].get(k, []):
            if k == 'marks' and GEN.search(x): E(f'{p["id"]}: a generated mark name is left: {x}')
# 4. vars needed
for v in need:
    for k in ('id', 'type', 'name', 'axis', 'count', 'forms', 'alternates', 'units', 'written', 'status', 'source', 'flags', 'notes', 'proof'):
        if k not in v: E(f'vars_needed {v.get("id")}: no key {k}')
    if v['id'] in base: E(f'vars_needed {v["id"]}: the base already holds it')
    if v['type'] not in TYPES: E(f'vars_needed {v["id"]}: type {v["type"]}')
    if v['axis'] != 'NONE' and v['axis'] not in axes: E(f'vars_needed {v["id"]}: axis {v["axis"]} is not in the base')
    elif v['axis'] != 'NONE' and axes[v['axis']]['count'] != v['count']: E(f'vars_needed {v["id"]}: count {v["count"]} is not the count of {v["axis"]}')
    if not v.get('proof'): E(f'vars_needed {v["id"]}: no proof')
    if v['source'].get('kind') == 'code' and v['type'].startswith('text') and 'NOT_IN_STATION' not in v['flags']: E(f'vars_needed {v["id"]}: code text with no NOT_IN_STATION flag')
    prose('vars_needed ' + v['id'] + ' name', v['name']); prose('vars_needed ' + v['id'] + ' notes', v['notes'])
used = {v['var'] for p in pages for f in p['fields'] for v in f['vars']}
for v in need:
    if v['id'] not in used: E(f'vars_needed {v["id"]}: no field of mine draws it')
# 5. the obsolete pages
ob = json.load(open(H + '/obsolete_pages.json'))['obsolete']
if sorted(o['id'] for o in ob) != ['legacy.energy.domains', 'legacy.manual', 'legacy.selfreport']: E('obsolete_pages.json does not hold the three legacy pages')
for o in ob:
    if o['status'] not in ('old_design_only', 'parked_by_ruling'): E(f'obsolete {o["id"]}: status {o["status"]}')
    if not o.get('what_it_drew'): E(f'obsolete {o["id"]}: nothing on what it drew')
    prose('obsolete ' + o['id'], o['why'] + ' ' + ' '.join(o['what_it_drew']))
for fn in ('disputes_1.md', 'PROGRESS_1.md'):
    if not os.path.exists(H + '/' + fn): E(f'{fn} is missing')
    else: prose(fn, open(H + '/' + fn).read())
print(f'pages {len(pages)} of {len(order)} | raw fields {len(raw)} | trace rows {len(trace)} | fields {nf} | vars needed {len(need)} | vars drawn {len(used)}')
print('fields by type:', ', '.join(f'{k} {v}' for k, v in sorted(bytype.items())))
print('fields by flag:', ', '.join(f'{k} {v}' for k, v in sorted(flags.items())) or 'none')
print('to fields:', sum(1 for t in trace if t['to'] == 'field'), '| to fixed:', sum(1 for t in trace if t['to'] == 'fixed'))
if errs:
    print(f'FAIL: {len(errs)}')
    for e in errs[:80]: print('  -', e)
    sys.exit(1)
print('PASS')
