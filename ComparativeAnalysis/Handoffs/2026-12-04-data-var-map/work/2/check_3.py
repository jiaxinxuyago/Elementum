#!/usr/bin/env python3
# The check of builder 3 (the Almanac hub, day and month, and compatibility). It reads the outputs, not the build scripts.
# Run: python3 check_3.py   (from work/2, or with any working directory)
import json, os, re, glob, sys
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.dirname(HERE)
MINE = ('almanac.hub', 'almanac.day', 'almanac.month', 'compat.')
raw = [r for r in json.load(open(W + '/1a/fields_raw.json'))['fields'] if r['page'].startswith(MINE)]
census_pages = [p['id'] for p in json.load(open(W + '/1a/pages.json'))['pages'] if p['id'].startswith(MINE)]
P = json.load(open(HERE + '/pages_3.json')); pages = P['pages']; folded = {x['id']: x['into'] for x in P.get('folded_pages', [])}
trace = json.load(open(HERE + '/trace_3.json'))['trace']
need = json.load(open(HERE + '/vars_needed_3.json'))
basev = {v['id']: v for v in json.load(open(HERE + '/base/variables.json'))['variables']}
axes = {a['id']: a for a in json.load(open(HERE + '/base/axes.json'))['axes']}
for a in need.get('axes_needed', []): axes[a['id']] = a
allv = dict(basev)
for f in sorted(glob.glob(HERE + '/vars_needed_*.json')):
    j = json.load(open(f))
    for v in (j.get('variables') if isinstance(j, dict) else j): allv.setdefault(v['id'], v)
TYPES = {'text.teaser', 'text.reading', 'text.vocab', 'text.template', 'metric', 'icon', 'image', 'derived'}
FLAGS = {'NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED', 'NO_DOOR', 'NOT_IN_STATION'}
GEN = re.compile(r'\(\d+px\)|~\d+/\d+|\[built in code\]|^\w+: (text|block|drawing|image) ')
BAD = re.compile(r'—|;|\b(fate|destiny|lucky|fortune|verdict)\b', re.I)
errs = []
# 1. pages: every census page is a record or is folded, in the census order
ids = [p['id'] for p in pages]
for pid in census_pages:
    if pid not in ids and pid not in folded: errs.append(f'census page with no record and not folded: {pid}')
if ids != [p for p in census_pages if p in ids]: errs.append('pages are not in the order of work/1a/pages.json')
for pid, into in folded.items():
    if into not in ids: errs.append(f'{pid} is folded into {into}, which is not a page')
byid = {p['id']: p for p in pages}
# 2. trace: every raw row once, and it points at something that exists
seen = {}
for t in trace:
    k = (t['page'], t['ord'])
    if k in seen: errs.append(f'raw row traced twice: {k}')
    seen[k] = t
    home = t.get('at') or t['page']
    if home not in byid: errs.append(f'trace of {k} points at a page that is not there: {home}'); continue
    pg = byid[home]
    if t['to'] == 'field':
        names = [f['field'] for f in pg['fields']]
        if t['field'] not in names: errs.append(f'trace of {k} names a field that is not on {home}: {t["field"]}')
        for other in t.get('also', []):
            if other not in names: errs.append(f'trace of {k} names a second field that is not on {home}: {other}')
    elif t['to'] == 'fixed':
        if t['list'] not in ('labels', 'icons', 'images', 'marks'): errs.append(f'trace of {k}: bad list {t["list"]}')
    else: errs.append(f'trace of {k}: bad target {t["to"]}')
for r in raw:
    if (r['page'], r['ord']) not in seen: errs.append(f'raw row with no place: {r["page"]} ord {r["ord"]} {r["field"]}')
for k in seen:
    if not any(r['page'] == k[0] and r['ord'] == k[1] for r in raw): errs.append(f'trace row for a raw row that does not exist: {k}')
# a row that varies with the chart may go to a fixed list only on purpose: list them so the checker can read them
loose = [(r['page'], r['ord'], r['cls'], (r.get('samples') or [''])[0]) for r in raw if seen.get((r['page'], r['ord']), {}).get('to') == 'fixed' and r.get('cls') not in ('LABEL', 'FIXED')]
# 3. fields
traced_fields = {((t.get('at') or t['page']), n) for t in trace if t['to'] == 'field' for n in [t['field']] + t.get('also', [])}
nf = 0; flagc = {}; typec = {}
for pg in pages:
    for k in ('id', 'name', 'area', 'kind', 'component', 'file', 'reach', 'tiers', 'signal', 'fields', 'fixed'):
        if k not in pg: errs.append(f'{pg.get("id")}: no {k}')
    if not pg['fields'] and not any(pg['fixed'].values()): errs.append(f'{pg["id"]}: no fields and no fixed items')
    names = set()
    for f in pg['fields']:
        nf += 1; where = f'{pg["id"]} / {f.get("field")}'
        if not f.get('field'): errs.append(f'{pg["id"]}: a field with no name')
        if f['field'] in names: errs.append(f'{where}: name used twice on the page')
        names.add(f['field'])
        if GEN.search(f['field']): errs.append(f'{where}: a generated name')
        if f.get('type') not in TYPES: errs.append(f'{where}: bad type {f.get("type")}')
        typec[f.get('type')] = typec.get(f.get('type'), 0) + 1
        if f.get('from') not in ('free', 'seeker', 'advisor'): errs.append(f'{where}: bad from')
        for t in f.get('locked_for', []):
            if t not in ('free', 'seeker', 'advisor'): errs.append(f'{where}: bad locked_for')
            if ['free', 'seeker', 'advisor'].index(t) >= ['free', 'seeker', 'advisor'].index(f['from']): errs.append(f'{where}: locked for a tier that sees it')
        if not isinstance(f.get('singleton'), bool): errs.append(f'{where}: singleton is not true or false')
        if not f.get('sel'): errs.append(f'{where}: no sel')
        if not f.get('vars'): errs.append(f'{where}: no vars')
        need_flags = set()
        for v in f.get('vars', []):
            vv = allv.get(v.get('var'))
            if not vv: errs.append(f'{where}: var not in the base or a vars_needed file: {v.get("var")}'); continue
            a = axes.get(v.get('axis'))
            if not a: errs.append(f'{where}: axis not in the base or in axes_needed: {v.get("axis")}'); continue
            if v.get('count') != a['count']: errs.append(f'{where}: count {v.get("count")} is not the count of {a["id"]} ({a["count"]})')
            need_flags |= set(vv.get('flags', [])) | set(a.get('flags', []))
            if vv.get('status') == 'planned' and v.get('status') != 'planned': errs.append(f'{where}: a planned variable is not marked planned: {v["var"]}')
        for fl in f.get('flags', []):
            if fl not in FLAGS: errs.append(f'{where}: unknown flag {fl}')
            flagc[fl] = flagc.get(fl, 0) + 1
            if fl + ':' not in f.get('note', ''): errs.append(f'{where}: flag {fl} has no reason in the note')
        miss = need_flags - set(f.get('flags', []))
        if miss: errs.append(f'{where}: flags of its variables or axes are not on the field: {sorted(miss)}')
        if (pg['id'], f['field']) not in traced_fields: errs.append(f'{where}: no raw row is traced to it')
        if BAD.search(f.get('note', '')) or BAD.search(f['field']): errs.append(f'{where}: a word or a mark the brief forbids in the name or the note')
    for lst, vals in pg['fixed'].items():
        for x in vals:
            if GEN.search(x): errs.append(f'{pg["id"]}: a generated name in fixed.{lst}: {x}')
    if BAD.search(pg.get('note', '') or ''): errs.append(f'{pg["id"]}: a word or a mark the brief forbids in the page note')
# 4. the variables and the axis this builder asks for
for v in need.get('variables', []):
    for k in ('id', 'type', 'name', 'axis', 'count', 'forms', 'alternates', 'units', 'written', 'status', 'source', 'flags', 'flag_note', 'notes', 'proof'):
        if k not in v: errs.append(f'needed variable {v.get("id")}: no {k}')
    if v['id'] in basev: errs.append(f'needed variable is already in the base: {v["id"]}')
    a = axes.get(v['axis'])
    if not a: errs.append(f'needed variable {v["id"]}: axis not known: {v["axis"]}')
    elif a['count'] != v['count']: errs.append(f'needed variable {v["id"]}: count is not the axis count')
    if v['type'] not in TYPES: errs.append(f'needed variable {v["id"]}: bad type')
    for fl in v['flags']:
        if not v['flag_note'].get(fl): errs.append(f'needed variable {v["id"]}: flag {fl} with no reason')
    if BAD.search(v['name'] + ' ' + v['notes'] + ' ' + v['proof']): errs.append(f'needed variable {v["id"]}: a word or a mark the brief forbids')
    used = any(x['var'] == v['id'] for pg in pages for f in pg['fields'] for x in f['vars'])
    if not used: errs.append(f'needed variable no field draws: {v["id"]}')
for a in need.get('axes_needed', []):
    for k in ('id', 'name', 'kind', 'count', 'members', 'basis', 'count_source', 'flags', 'flag_note'):
        if not a.get(k): errs.append(f'needed axis {a.get("id")}: no {k}')
    if len(a['members']) != a['count']: errs.append(f'needed axis {a["id"]}: count is not the number of members')
for fn in ('disputes_3.md', 'PROGRESS_3.md'):
    if not os.path.exists(HERE + '/' + fn): errs.append('missing ' + fn)
    elif BAD.search(re.sub(r'`[^`]*`', '', open(HERE + '/' + fn).read())): errs.append(fn + ': a word or a mark the brief forbids')
print(f'pages {len(pages)} (+{len(folded)} folded) of {len(census_pages)} census pages. raw rows {len(raw)}, traced {len(seen)}. fields {nf}.')
print('fields by type:', dict(sorted(typec.items())))
print('fields by flag:', dict(sorted(flagc.items())))
print('singletons:', sum(1 for pg in pages for f in pg['fields'] if f['singleton']), '. fields that draw a planned variable:', sum(1 for pg in pages for f in pg['fields'] if any(v.get('status') == 'planned' for v in f['vars'])))
print('needed variables:', len(need.get('variables', [])), 'needed axes:', len(need.get('axes_needed', [])))
print('rows that vary and were sent to a fixed list on purpose:', len(loose))
if '-v' in sys.argv:
    for x in loose: print('   ', x)
for e in errs[:80]: print('FAIL', e)
print('PASS' if not errs else f'FAIL: {len(errs)} problems')
sys.exit(1 if errs else 0)
