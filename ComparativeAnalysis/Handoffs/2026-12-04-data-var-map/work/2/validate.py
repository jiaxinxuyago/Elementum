#!/usr/bin/env python3
"""Phase 2 · validator of the map (work/2/datamap). Exits 1 with a list when anything fails. Reads only. Run: python3 validate.py
02_PHASE2.md section 4: a raw field with no place in the trace. A field whose var is not in variables.json. A var or field whose axis is not
in axes.json. A count that differs from the axis count. Units that are not count × forms × alternates with no reason in notes. A flag on an
axis that its variables and fields do not carry. A NEW_AXIS with no basis. A live variable with no page. A page with no fields and no fixed
items. A field name used twice on a page. A generated field name left in.
Added for the merge: every per variable names a calendar axis. No variable has the status obsolete. A dormant variable has no page. A live
or partial variable has a page, or a surface, or is bound to guidance.mentor. Every alias resolves. Every page of the census is a page of
the map, in the obsolete list, or folded. The trace covers all 3,359 raw fields. No two variables share a source unless decisions.json
says why. Units arithmetic holds. Plus: ids used once, the tier of each new axis worked out again, the form of signal, prose rules."""
import collections, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); DM = HERE + '/datamap/'
def load(p): return json.load(open(p, encoding='utf-8'))
AJ = load(DM + 'axes.json'); A = AJ['axes']; VJ = load(DM + 'variables.json'); V = VJ['variables']; PJ = load(DM + 'pages.json'); P = PJ['pages']; O = load(DM + 'obsolete.json')['obsolete']
T = load(HERE + '/trace.json')['trace']; RAW = load(HERE + '/../1a/fields_raw.json')['fields']; CENSUS = load(HERE + '/../1a/pages.json'); D = load(HERE + '/merge/decisions.json'); RM = load(HERE + '/remap.json')
fails = collections.defaultdict(list)
def fail(kind, msg): fails[kind].append(msg)
AX = {}; VAR = {}
for a in A:
    if a['id'] in AX: fail('id used twice', 'axis ' + a['id'])
    AX[a['id']] = a
for v in V:
    if v['id'] in VAR: fail('id used twice', 'variable ' + v['id'])
    VAR[v['id']] = v
KINDS = {'primitive', 'compound', 'computed', 'calendar', 'pair', 'form', 'alternate'}
TYPES = {'text.teaser', 'text.reading', 'text.vocab', 'text.template', 'metric', 'icon', 'image', 'derived'}
CARRY = ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED'); FLAGS = set(CARRY) | {'NO_DOOR', 'NOT_IN_STATION'}
STATUS = {'live', 'partial', 'planned', 'dormant'}; TIERS = ('to_write', 'to_home', 'part_only')
BAD = re.compile(r'(?<![\w.·])(fate|destiny|lucky|fortune|verdict)(?![\w])', re.I)
def prose(where, s):
    if not isinstance(s, str): return
    if '—' in s or '–' in s: fail('prose', f'{where}: a dash')
    if ';' in s: fail('prose', f'{where}: a semicolon')
    m = BAD.search(s)
    if m: fail('prose', f'{where}: a banned word ({m.group(0)})')

# ---- axes
for a in A:
    if a['kind'] not in KINDS: fail('axis kind', a['id'])
    if a['status'] not in ('live', 'planned', 'obsolete'): fail('axis status', a['id'])
    if not isinstance(a['count'], int): fail('axis count', a['id'])
    for p in a['of']:
        if p not in AX: fail('compound part not in axes.json', f"{a['id']} of {p}")
    if not (a.get('basis') or '').strip(): fail('NEW_AXIS with no basis' if 'NEW_AXIS' in a['flags'] else 'axis with no basis', a['id'])
    if not a.get('count_source'): fail('axis with no count_source', a['id'])
    if 'members' in a and a['kind'] != 'form' and a['id'] not in ('NONE',) and len(a['members']) != a['count']: fail('members differ from count', a['id'])
    for f in a['flags']:
        if f not in FLAGS: fail('unknown flag', f"axis {a['id']} {f}")
        if not a['flag_note'].get(f): fail('flag with no note', f"axis {a['id']} {f}")
    for k in ('name', 'basis', 'unreachable', 'note'): prose(f"axis {a['id']} {k}", a.get(k))
    for f, n in a['flag_note'].items(): prose(f"axis {a['id']} flag_note {f}", n)
for k, t in AJ.get('aliases', {}).items():
    if k in AX: fail('alias does not resolve', f'axis alias {k} is still an axis')
    if t['axis'] not in AX or (t.get('per') and t['per'] not in AX): fail('alias does not resolve', f'axis alias {k}')

# ---- variables
keyed = collections.defaultdict(list); alias = {}
for v in V:
    i = v['id']
    if v['type'] not in TYPES: fail('variable type', i)
    if v['status'] == 'obsolete': fail('a variable has the status obsolete', i)
    if v['status'] not in STATUS: fail('variable status', f"{i}: {v['status']}")
    if v['axis'] not in AX: fail('axis not in axes.json', f"variable {i}: {v['axis']}"); continue
    ax = AX[v['axis']]
    if ax['status'] == 'obsolete': fail('variable on an obsolete axis', i)
    if ax['kind'] in ('form', 'alternate'): fail('variable keyed by a form or an alternate', i)
    if v['axis'] in AJ.get('aliases', {}): fail('an id that left the catalogue is still used', i)
    if v['count'] != ax['count']: fail('count differs from axis count', f"variable {i}: {v['count']} against {v['axis']} {ax['count']}")
    if v.get('form_axis') and v['form_axis'] not in AX: fail('axis not in axes.json', f"variable {i}: form axis {v['form_axis']}")
    prod = v['count'] * v['forms'] * v['alternates']
    if v['type'] == 'derived':
        if v['units'] != 0 or v['written'] != 0: fail('units arithmetic', f'{i}: a derived fact has 0 units')
    elif v['units'] != prod and not (v.get('notes') or '').strip(): fail('units arithmetic', f"{i}: {v['units']} is not {v['count']} × {v['forms']} × {v['alternates']} and notes give no reason")
    if v['units'] > prod and v['type'] != 'derived' and 'counted' not in (v.get('notes') or '') and 'Units' not in (v.get('notes') or ''): fail('units arithmetic', f"{i}: {v['units']} is above {prod} and notes do not say how it was counted")
    if v.get('per'):
        pa = AX.get(v['per'])
        if not pa or pa['kind'] != 'calendar': fail('per is not a calendar axis', f"{i}: {v['per']}")
        else:
            if v.get('per_count') != pa['count']: fail('per_count differs from the calendar axis', i)
            pw = v.get('per_written')
            if v['axis'] == v['per']: fail('per repeats the axis', i)
            if not isinstance(pw, int) or pw < 1 or len(v.get('per_signs_written') or []) != pw: fail('per_written', i)
            elif v['written'] > v['units'] * pw: fail('units arithmetic', f'{i}: written above units × per_written')
            elif v['units'] * pw > v['written'] + v.get('written_unreachable', 0): fail('units arithmetic', f'{i}: a sign written is not whole')
            if not v.get('shown_as'): fail('per variable with no shown_as', i)
            keyed[v['per']].append(v)
    else:
        for k in ('per_count', 'per_written', 'per_signs_written', 'shown_as', 'per_due_next'):
            if k in v: fail('a per key on a variable with no per', f'{i}: {k}')
        if v['type'] in ('metric', 'derived'):
            if v['written'] != 0: fail('units arithmetic', f'{i}: a metric or a derived fact is never written')
        else:
            if v['written'] > v['units']: fail('units arithmetic', f'{i}: written above units')
            if v['status'] in ('live', 'dormant') and v['written'] != v['units']: fail('units arithmetic', f"{i}: {v['status']} and written {v['written']} of {v['units']}")
            if v['status'] == 'partial' and not (0 <= v['written'] < v['units']): fail('units arithmetic', f'{i}: partial with nothing missing')
            if v['status'] == 'planned' and v['written'] != 0: fail('units arithmetic', f'{i}: planned and written')
    keyed[v['axis']].append(v)
    if not v.get('source') or not v['source'].get('kind'): fail('no source', i)
    if v['type'] == 'metric' and 'outcomes' not in v: fail('metric with no outcomes', i)
    for f in v['flags']:
        if f not in FLAGS: fail('unknown flag', f'variable {i} {f}')
        if not v['flag_note'].get(f): fail('flag with no note', f'variable {i} {f}')
    for f in CARRY:
        if f in ax['flags'] and f not in v['flags']: fail('axis flag not carried', f"variable {i}: {v['axis']} has {f}")
    if v['status'] == 'dormant':
        if v['pages']: fail('a dormant variable has a page', i)
        if not v.get('waits_behind'): fail('a dormant variable does not say what it waits behind', i)
    if v['status'] in ('live', 'partial') and not v['pages'] and not v.get('surface'): fail('a live or partial variable has no page, no surface and is not bound to guidance.mentor', i)
    if v['status'] == 'planned' and not v['pages'] and 'no page' not in (v.get('notes') or '').lower(): fail('a planned variable with no page and no note', i)
    for al in v.get('aliases', []):
        if al in VAR: fail('alias does not resolve', f'{al} (alias of {i}) is also a variable')
        if al in alias and alias[al] != i: fail('alias does not resolve', f'{al} names two variables: {alias[al]} and {i}')
        alias[al] = i
    for k in ('name', 'notes', 'waits_behind'): prose(f'variable {i} {k}', v.get(k))
    for f, n in v['flag_note'].items(): prose(f'variable {i} flag_note {f}', n)
for r in RM.get('folds', []):
    if r['old'] in VAR or r['new'] not in VAR or alias.get(r['old']) != r['new']: fail('alias does not resolve', f"fold {r['old']} to {r['new']}")
for r in RM.get('splits', []):
    if (r['old'] in VAR) != r['parent_kept'] or any(n not in VAR for n in r['new']): fail('alias does not resolve', f"split {r['old']}")
for r in RM.get('variables', []):
    if r['old'] in VAR: fail('a retired id is still a variable', r['old'])
for k, t in RM.get('metric_aliases', {}).items():
    if t not in VAR: fail('alias does not resolve', f'{k} to {t}')
# ruling 29: the tier, worked out again
for a in A:
    t = a.get('new_axis_tier')
    if 'NEW_AXIS' not in a['flags']:
        if t: fail('a tier on an axis that is not new', a['id'])
        continue
    vs = keyed.get(a['id'], [])
    want = 'to_write' if any(v['status'] == 'planned' or (v['status'] == 'partial' and v.get('ruling')) for v in vs) else 'to_home' if vs else 'part_only'
    if t != want: fail('tier differs from what the variables give', f"{a['id']}: {t}, the variables give {want}")
# sources
OKS = [set(x['vars']) for x in D.get('shared_source_ok', [])]; src = collections.defaultdict(list)
for v in V:
    s = v['source']; src[(s.get('kind'), s.get('path'), json.dumps(s.get('key'), ensure_ascii=False))].append(v['id'])
for k, ids in src.items():
    if len(ids) > 1 and not any(set(ids) <= ok for ok in OKS): fail('two variables share a source and decisions.json does not say why', f'{k[1]} · {k[2]}: {ids}')
ids = set(VAR)
for k in VJ['keys']:
    if k['id'] in ids: fail('id used twice', 'key ' + k['id'])
    ids.add(k['id'])
OST = {'written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'axis_obsolete', 'icon_unused', 'image_unused'}; oid = set()
for o in O:
    if o['id'] in oid: fail('id used twice', 'obsolete ' + o['id'])
    oid.add(o['id'])
    if o['id'] in VAR: fail('id in variables and in the obsolete list', o['id'])
    if o['status'] not in OST: fail('obsolete status', o['id'])
    if o['what'] not in ('variable', 'field', 'axis', 'icon', 'image', 'page'): fail('obsolete what', o['id'])
    if not o.get('lives_in') or not o.get('why'): fail('obsolete with no lives_in or why', o['id'])

# ---- pages
GEN = re.compile(r'\(\d+px\)|~\d+/\d+|^(div|span|p|h\d|svg|button|section)[.#\[]')
pid = {}; field_at = set()
for p in P:
    if p['id'] in pid: fail('id used twice', 'page ' + p['id'])
    pid[p['id']] = p
    fx = p.get('fixed') or {}
    if not p['fields'] and not any(fx.get(k) for k in ('labels', 'icons', 'images', 'marks')): fail('a page with no fields and no fixed items', p['id'])
    sg = p.get('signal')
    if not isinstance(sg, dict) or set(sg) != {'route', 'screen', 'reader', 'selector', 'text', 'how'} or not sg.get('how') or not (sg.get('route') or sg.get('selector') or sg.get('screen') or sg.get('text')): fail('signal form', p['id'])
    if p['kind'] not in ('catalogue', 'art', 'reading', 'flow', 'utility'): fail('page kind', p['id'])
    prose(f"page {p['id']} name", p['name']); prose(f"page {p['id']} note", p.get('note'))
    names = collections.Counter(f['field'] for f in p['fields'])
    for n, c in names.items():
        if c > 1: fail('a field name used twice on a page', f"{p['id']}: {n}")
    for f in p['fields']:
        w = f"{p['id']} · {f['field']}"; field_at.add((p['id'], f['field']))
        if GEN.search(f['field']): fail('a generated field name left in', w)
        if not f['vars']: fail('a field with no variable', w)
        if f['type'] not in TYPES: fail('field type', w)
        if f['from'] not in ('free', 'seeker', 'advisor'): fail('field tier', w)
        if not isinstance(f['singleton'], bool) or ('all_shown' in f and f['all_shown'] is not True): fail('singleton or all_shown is not a boolean', w)
        need = set()
        for e in f['vars']:
            v = VAR.get(e['var'])
            if not v: fail('a field whose var is not in variables.json', f"{w}: {e['var']}"); continue
            if e['axis'] not in AX: fail('axis not in axes.json', f"field {w}: {e['axis']}")
            if e['axis'] != v['axis'] or e['count'] != v['count'] or e.get('per') != v.get('per'): fail('a field binding differs from its variable', f"{w}: {e['var']} {e['axis']} × {e['count']} against {v['axis']} × {v['count']}")
            elif e['count'] != AX[e['axis']]['count']: fail('count differs from axis count', f"field {w}: {e['var']}")
            if p['id'] not in v['pages']: fail('a variable does not list a page that draws it', f"{e['var']}: {p['id']}")
            need |= set(v['flags']); prose(f'field {w} when', e.get('when'))
        for x in need:
            if x not in f['flags']: fail('axis flag not carried', f'field {w}: {x}')
        for x in f['flags']:
            if x not in FLAGS or not f['flag_note'].get(x): fail('flag with no note', f'field {w} {x}')
        prose(f'field {w} name', f['field']); prose(f'field {w} note', f.get('note'))
for v in V:
    for q in v['pages']:
        if q not in pid or not any(e['var'] == v['id'] for f in pid[q]['fields'] for e in f['vars']): fail('a variable lists a page that does not draw it', f"{v['id']}: {q}")
for x in D.get('all_shown', []):
    f = next((f for f in pid.get(x['page'], {'fields': []})['fields'] if f['field'] == x['field']), None)
    if not f or not f.get('all_shown'): fail('all_shown of decisions.json is not on the field', f"{x['page']} · {x['field']}")

# ---- the census and the trace
folded = {f['id']: f['into'] for f in PJ.get('folded_pages', [])}; where = {}
for c in CENSUS['pages'] + CENSUS.get('obsolete_pages', []):
    i = c['id']
    if i in pid: where[i] = 'map'
    elif i in oid: where[i] = 'obsolete'
    elif i in folded and folded[i] in pid: where[i] = 'folded into ' + folded[i]
    else: fail('a page of the census is not in the map, the obsolete list or folded', i)
rawk = collections.Counter((r['page'], r['ord']) for r in RAW); tk = collections.Counter((t['page'], t['ord']) for t in T)
for k in rawk:
    if k not in tk: fail('a raw field with no place in the trace', f'{k[0]} #{k[1]}')
for k, c in tk.items():
    if c > 1: fail('a raw field traced twice', f'{k[0]} #{k[1]}')
    if k not in rawk: fail('a trace row with no raw field', f'{k[0]} #{k[1]}')
for t in T:
    at = t.get('at') or folded.get(t['page']) or t['page']
    if t['to'] == 'field':
        if (at, t['field']) not in field_at: fail('a trace row points at no field', f"{t['page']} #{t['ord']}: {at} · {t['field']}")
        for al in ([t['also']] if isinstance(t.get('also'), str) else t.get('also') or []):
            if (at, al) not in field_at and not any((q, al) in field_at for q in pid): fail('a trace row points at no field', f"{t['page']} #{t['ord']}: also {al}")
    elif t['to'] == 'fixed':
        if at not in pid: fail('a trace row points at no page', f"{t['page']} #{t['ord']}: {at}")
        elif t.get('list') not in ('labels', 'icons', 'images', 'marks'): fail('a trace row names no fixed list', f"{t['page']} #{t['ord']}")
    elif t['to'] == 'obsolete':
        if (t.get('row') or t['page']) not in oid: fail('a trace row points at no obsolete row', f"{t['page']} #{t['ord']}: {t.get('row')}")
    else: fail('a trace row with an unknown place', f"{t['page']} #{t['ord']}: {t['to']}")

# ---- totals
C = collections.Counter
def show(title, d): print(f'{title}: ' + ', '.join(f'{k} {v}' for k, v in d.items()))
print(f'axes {len(A)}'); show('  by kind', dict(C(a['kind'] for a in A).most_common())); show('  by status', dict(C(a['status'] for a in A))); show('  new axes by tier', dict(C(a['new_axis_tier'] for a in A if a.get('new_axis_tier'))))
print(f"variables {len(V)}, keys {len(VJ['keys'])}"); show('  by type', dict(C(v['type'] for v in V).most_common())); show('  by status', dict(C(v['status'] for v in V).most_common()))
YEAR = ('JIAZI', 'WORLD_YEAR')
print('  units by type. Chart classes: needed, written, missing (planned and partial), dormant. Each year sign: the need of one sign, written over the signs written.')
for t in ('text.reading', 'text.vocab', 'text.template', 'text.teaser', 'icon', 'image', 'metric', 'derived'):
    vs = [v for v in V if v['type'] == t]; a = [v for v in vs if not v.get('per') and v['axis'] not in YEAR and v['status'] != 'dormant']; dm = [v for v in vs if v['status'] == 'dormant']
    b = [v for v in vs if v.get('per')]; c = [v for v in vs if not v.get('per') and v['axis'] in YEAR]; wr = t not in ('metric', 'derived')
    need1 = sum(v['units'] for v in b) + sum(v['forms'] * v['alternates'] for v in c if wr)
    print(f"    {t}: {len(vs)} variables. Chart classes: units {sum(v['units'] for v in a)}, written {sum(v['written'] for v in a)}, missing {sum(v['units'] - v['written'] for v in a) if wr else 0}. Dormant: {len(dm)} variables, {sum(v['units'] for v in dm)} units. "
          f"Year sign: {len(b)} written again each sign and {len(c)} keyed by the calendar alone, need of one year {need1}, written {sum(v['written'] for v in b + c)}")
print(f'pages {len(P)}, fields {sum(len(p["fields"]) for p in P)}, bindings {sum(len(f["vars"]) for p in P for f in p["fields"])}'); show('  pages by area', dict(C(p['area'] for p in P).most_common())); show('  pages by kind', dict(C(p['kind'] for p in P).most_common()))
show('  fields by type', dict(C(f['type'] for p in P for f in p['fields']).most_common())); print(f"  singleton fields {sum(1 for p in P for f in p['fields'] if f['singleton'])}, all shown {sum(1 for p in P for f in p['fields'] if f.get('all_shown'))}, pages read from code {sum(1 for p in P if p.get('from_code'))}")
show('flags on axes', dict(C(f for a in A for f in a['flags']).most_common())); show('flags on variables', dict(C(f for v in V for f in v['flags']).most_common())); show('flags on fields', dict(C(f for p in P for x in p['fields'] for f in x['flags']).most_common()))
print(f'obsolete {len(O)}'); show('  by status', dict(C(o['status'] for o in O).most_common()))
print(f"census: {len(where)} pages. In the map {sum(1 for w in where.values() if w == 'map')}, obsolete {sum(1 for w in where.values() if w == 'obsolete')}, folded {sum(1 for w in where.values() if w.startswith('folded'))} ({', '.join(k + ' ' + w for k, w in where.items() if w.startswith('folded'))}). Pages of the map not in the census: {', '.join(i for i in pid if i not in where) or 'none'}")
show(f'trace: {len(T)} rows over {len(rawk)} raw fields', dict(C(t['to'] for t in T)))
if fails:
    n = sum(len(v) for v in fails.values()); print(f'\nFAIL: {n} in {len(fails)} kinds')
    for k, v in fails.items():
        print(f'  {k}: {len(v)}'); [print('    ' + x) for x in v[:12]]
    sys.exit(1)
print('\nPASS: validate.py found nothing')
