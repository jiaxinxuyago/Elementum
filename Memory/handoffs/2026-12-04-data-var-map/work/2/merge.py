#!/usr/bin/env python3
"""Phase 2M · the merge. Builds work/2/datamap/{axes,variables,pages,obsolete}.json, work/2/trace.json and work/2/remap.json
from the base (work/2/base), the four page builders (pages_n, vars_needed_n, trace_n, obsolete_pages*) and the hand-written
decisions (merge/decisions.json). Nothing here is a judgement: every judgement is a row of decisions.json.
Run: python3 merge.py   (then python3 validate.py, then python3 merge/write_docs.py)"""
import collections, copy, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/merge')
from lib import *  # noqa
B = HERE + '/base/'; OUT = HERE + '/datamap/'; os.makedirs(OUT, exist_ok=True)
D = load(HERE + '/merge/decisions.json'); REPORT = collections.OrderedDict(); LOG = []
def log(kind, msg): LOG.append({'kind': kind, 'what': msg})

# ---------- 1. axes ----------
AJ = load(B + 'axes.json'); AXES = AJ['axes']; AX_ALIAS = AJ.get('aliases', {})
def insert_after(lst, after, item, key='id'):
    i = next((k for k, x in enumerate(lst) if x[key] == after), None)
    if i is None: raise SystemExit(f'insert_after: {after} not found')
    lst.insert(i + 1, item)
for a in D['axes_add']:
    insert_after(AXES, a['after'], copy.deepcopy(a['axis'])); log('axis added', f"{a['axis']['id']} × {a['axis']['count']} ({a['why']})")
NEEDED = {}
for n in '1234':
    for a in load(f'{HERE}/vars_needed_{n}.json').get('axes_needed', []): NEEDED[a['id']] = a
for r in D['axes_from_builders']:
    a = copy.deepcopy(NEEDED[r['id']]); a.setdefault('unreachable', None); a.setdefault('new_axis_check', {'station_folder': None, 'rea01_line': None})
    if 'NEW_AXIS' in a['flags']: a['flag_note']['NEW_AXIS'] = ''
    insert_after(AXES, r['after'], a); log('axis added', f"{a['id']} × {a['count']} ({r['why']}, from {r['from']})")
AX = {a['id']: a for a in AXES}
for e in D['axis_edits']:
    a = AX[e['id']]
    for f, nt in e.get('flag_note', {}).items(): a['flag_note'][f] = nt
    if e.get('note'): a['note'] = ((a.get('note') + ' ') if a.get('note') else '') + e['note']
    a.update(e.get('set', {}))
    log('axis edited', f"{e['id']} ({e['why']})")
AXIS_REMAP = []
for r in D['axis_alias_rows']['rows']:   # ruling 60: an alias row is not a class
    row = AX.pop(r['id']); AXES.remove(row); t = AX[r['axis']]
    t.setdefault('alias_sets', []).append({k: row[k] for k in ('id', 'name', 'members', 'count_source', 'note') if row.get(k) is not None})
    if r.get('member_aliases'): t['aliases'] = {**t.get('aliases', {}), **r['member_aliases']}
    AX_ALIAS[r['id']] = {'axis': r['axis']}; AXIS_REMAP.append({'old': r['id'], 'new': r['axis'], 'ruling': 60, 'how': 'an alias row: it left the list of axes and sits under alias_sets of its axis'})
    log('alias row moved', f"{r['id']} under {r['axis']} (ruling 60)")
for i in D['axis_new_by_ruling_55']['ids']:   # ruling 55
    AX[i]['flags'] = sort_flags(set(AX[i]['flags']) | {'NEW_AXIS'}); AX[i]['flag_note']['NEW_AXIS'] = ''; log('axis flagged new', f'{i} (ruling 55)')

# ---------- 2. variables ----------
VJ = load(B + 'variables.json'); VARS = VJ['variables']; KEYS = VJ['keys']; FIXED = VJ['fixed']
BASE_IDS = {v['id'] for v in VARS}
def own_flags(v, axes):
    """The flags a variable holds by itself, not through its axis or its per axis."""
    carried = set(axes[v['axis']]['flags']) if v['axis'] in axes else set()
    if v.get('per') and v['per'] in axes: carried |= set(axes[v['per']]['flags']) & {'NEW_AXIS', 'SPECIAL_FAMILY'}
    return {f: (v.get('flag_note') or {}).get(f) or '' for f in v['flags'] if f not in carried and f in ('NOT_IN_STATION', 'COUNT_UNPROVEN', 'SPECIAL_FAMILY', 'NO_DOOR')}
for v in VARS: v['_own'] = own_flags(v, AX)
PROPOSED = []
for n in '1234':
    for v in load(f'{HERE}/vars_needed_{n}.json')['variables']:
        v = copy.deepcopy(v); v['_own'] = own_flags(v, AX) if v['axis'] in AX else {f: v['flag_note'].get(f, '') for f in v['flags'] if f in ('NOT_IN_STATION', 'COUNT_UNPROVEN')}
        v['proposed_by'] = f'2P{n}'
        if v['type'] == 'derived' and (v['units'] or v['written']): v['units'] = 0; v['written'] = 0; log('normalised', f"{v['id']}: a derived fact has 0 units")
        if v['id'] in BASE_IDS: raise SystemExit('proposed id already in the base: ' + v['id'])
        PROPOSED.append(v)
VARS += PROPOSED; REPORT['proposed variables'] = len(PROPOSED)
V = {v['id']: v for v in VARS}
REMAP = {'splits': [], 'folds': [], 'retired': [], 'to_keys': [], 'axis_moves': []}

# splits (rulings 32 and 44)
SPLIT = {}
for s in D['splits']:
    p = V[s['parent']]; kids = []
    for c in s['children']:
        k = {'id': c['id'], 'type': c.get('type', p['type']), 'name': c['name'], 'axis': c['axis'], 'count': c['count'], 'forms': c['forms'], 'form_axis': c.get('form_axis'),
             'alternates': c['alternates'], 'units': c['units'], 'written': c['written'], 'status': 'live',
             'source': c.get('source') or {**p['source'], 'key': c['key']}, 'pages': [], 'flags': [], 'flag_note': {}, 'notes': c['notes'], 'split_of': p['id'], '_own': dict(p['_own'])}
        for x in ('written_unreachable', 'outcomes', 'aliases'):
            if x in c: k[x] = c[x]
        for x in ('read', 'reader'):
            if x in p: k[x] = p[x]
        kids.append(k)
    i = VARS.index(p)
    if s.get('drop_parent'): VARS[i:i + 1] = kids
    else:
        old = (p['axis'], p['count'], p['units'])
        p.update(s.get('parent_set', {})); p['notes'] = s['parent_notes']; p.pop('written_unreachable', None) if p['id'] == 'tpl_stars · TEMPLATED · star_void' else None
        if 'axis' in s.get('parent_set', {}): REMAP['axis_moves'].append({'id': p['id'], 'old': f'{old[0]} × {old[1]}', 'new': f"{p['axis']} × {p['count']}", 'why': s['why']})
        VARS[i + 1:i + 1] = kids
    SPLIT[s['parent']] = s
    REMAP['splits'].append({'old': s['parent'], 'new': ([] if s.get('drop_parent') else [s['parent']]) + [c['id'] for c in s['children']], 'parent_kept': not s.get('drop_parent'), 'why': s['why']})
    log('split', f"{s['parent']} into {len(s['children']) + (0 if s.get('drop_parent') else 1)} ({s['why']})")
V = {v['id']: v for v in VARS}
for a in D['vars_add']:
    v = copy.deepcopy(a['var']); v['_own'] = v.pop('own_flags', {}); v.update({'status': 'live', 'pages': [], 'flags': [], 'flag_note': {}, 'added_by': 'merge'})
    insert_after(VARS, a['after'], v); V[v['id']] = v; log('variable added', f"{v['id']} ({a['why']})")

# edits (rulings 33, 41, 45 to 52)
for e in D['var_edits']:
    v = V[e['id']]; old = (v['axis'], v['count'])
    v.update(copy.deepcopy(e.get('set', {})))
    if (v['axis'], v['count']) != old: REMAP['axis_moves'].append({'id': v['id'], 'old': f'{old[0]} × {old[1]}', 'new': f"{v['axis']} × {v['count']}", 'why': e['why']})
    for f, nt in e.get('own_flags', {}).items(): v['_own'][f] = nt
    for f in e.get('drop_own_flags', []): v['_own'].pop(f, None)
    if e.get('also'): v['source'] = {**v['source'], 'also': v['source'].get('also', []) + e['also']}
    if e.get('source_twin'): v['source'] = {**v['source'], 'twin': e['source_twin']}
    if 'notes_set' in e: v['notes'] = e['notes_set']
    if e.get('notes_add'): v['notes'] = ((v.get('notes') or '').rstrip() + ' ' + e['notes_add']).strip()
    log('variable edited', f"{e['id']} ({e['why']})")

# folds (rulings 48 and 50)
FOLD = {}
for f in D['folds']:
    d = V.pop(f['drop']); VARS.remove(d); k = V[f['keep']]
    k['aliases'] = k.get('aliases', []) + [f['drop']]
    home = f"{d['source'].get('path')} · {d['source'].get('key')}"
    if home not in ' '.join(k['source'].get('also', [])) and d['source'].get('path') not in ' '.join(k['source'].get('also', [])): k['source'] = {**k['source'], 'also': k['source'].get('also', []) + [home]}
    FOLD[f['drop']] = f; REMAP['folds'].append({'old': f['drop'], 'new': f['keep'], 'why': f['why']}); log('fold', f"{f['drop']} into {f['keep']} ({f['why']})")

# dormant (ruling 51), retired, keys
for d in D['dormant']:
    v = V[d['id']]; v['status'] = 'dormant'; v['waits_behind'] = d['waits_behind']
    v['notes'] = ((v.get('notes') or '').rstrip() + ' Dormant: it cannot show today and nobody needs to write for it. It waits behind ' + d['waits_behind'] + '.').strip(); log('dormant', d['id'])
DORMANT = {d['id'] for d in D['dormant']}
OBS = load(B + 'obsolete.json')['obsolete']
for r in D['retire']:
    v = V.pop(r['id']); VARS.remove(v)
    OBS.append({'id': r['id'], 'what': 'image' if v['type'] == 'image' else 'variable', 'type': v['type'], 'axis': v['axis'], 'count': v['count'], 'units': v['units'], 'words': None,
                'lives_in': f"{v['source'].get('path')} · {v['source'].get('key')}", 'status': r['status'], 'retired': '2026-12-04 (the merge of the map)', 'why': r['why'], 'replaced_by': None, 'flags': r['flags'], 'was_variable_of_base': True})
    if r.get('fixed_family'): FIXED['images'].append(r['fixed_family'])
    REMAP['retired'].append({'old': r['id'], 'new': None, 'now_in': 'obsolete.json', 'status': r['status'], 'why': r['why']}); log('retired', r['id'])
for k in D['to_keys']:
    v = V.pop(k['id']); VARS.remove(v)
    KEYS.append({'id': k['id'], 'station_path': f"{v['source'].get('path')} · {v['source'].get('key')}", 'axis': v['axis'], 'files': v['count'], 'labels': v['units'], 'steers': k['steers'], 'status': 'key', 'why': k['why']})
    REMAP['to_keys'].append({'old': k['id'], 'new': None, 'now_in': 'variables.json · keys', 'why': k['why']}); log('to keys', k['id'])

for v in VARS:
    if v.get('per'): v['per_due_next'] = D['per_due_next']['text']
for e in D.get('obsolete_edits', []):
    o = next(o for o in OBS if o['id'] == e['id']); o['why'] = o['why'].rstrip() + ' ' + e['why_add']; log('obsolete row edited', f"{e['id']} ({e['why']})")
# units_reason (QA S9 gap 1): the reason units are not count × forms × alternates, as a key of its own
import re as _re
_REASON = _re.compile(r'(Units|units|sparse|as counted|never|not met|of \d+ written|do not exist|cannot)')
for v in VARS:
    v.pop('units_reason', None)
    if v['type'] == 'derived' or v['units'] == v['count'] * v['forms'] * v['alternates']: continue
    r = D['units_reason']['by_hand'].get(v['id'])
    if not r:
        sents = [x.strip() for x in _re.split(r'(?<=[.])\s+', v.get('notes') or '') if x.strip() and not x.startswith(('Dormant:', 'To write:', 'Left out:'))]
        i = next((k for k, x in enumerate(sents) if _REASON.search(x)), None)
        r = ' '.join(sents[i:i + 2]) if i is not None else ''
    if not r: raise SystemExit(f"units differ from the product and no reason is found: write one in decisions.json · units_reason: {v['id']}")
    v['units_reason'] = r
# to_write (ruling 57): the members a variable must be written for, where they are fewer than its axis holds
KEYS_BY_VAR = load(HERE + '/qa/station_keys_by_var.json') if os.path.exists(HERE + '/qa/station_keys_by_var.json') else {}
def members_in_keys(v):
    """The distinct members a templated family is written for, read from its station keys: the keys are cut at the depth
    where the lines a member holds come closest to forms × alternates. None where the script has no key list."""
    ks = KEYS_BY_VAR.get(v['id'])
    if not ks or len(ks) < 2: return None
    rows = []
    for k in ks:
        pre, _, tail = k.partition(' · ') if ' · ' in k else ('', '', k)
        rows.append((pre, tuple(tail.split('.')[1:])))
    fa = v['forms'] * v['alternates']; best = None
    for d in range(0, 6):
        n_ = len({(pre, rest[:d]) for pre, rest in rows}); gap = abs(len(ks) / n_ - fa)
        if best is None or gap < best[0]: best = (gap, n_)
    return min(v['count'], best[1])
TW = D['to_write']; found_tw = {}
for v in VARS:
    v.pop('to_write', None)
    if v['status'] != 'live' or v['type'] in ('metric', 'derived') or v['axis'] in ('JIAZI', 'WORLD_YEAR', 'NONE', 'TEMPLATED'): continue
    fa = v['forms'] * v['alternates']
    if v.get('per'): r = v['written'] / v['per_written']; r = int(r) if r == int(r) else None
    elif fa == 1: r = v['units']
    else: r = members_in_keys(v)
    if v['id'] in TW['by_hand']: r = TW['by_hand'][v['id']]['n']
    if r is not None and r < v['count']: found_tw[v['id']] = r
missing = [i for i in found_tw if i not in TW['left_out'] and i not in TW['by_hand'] and i not in TW['skip']]
stale = [i for i in list(TW['left_out']) + list(TW['by_hand']) + list(TW['skip']) if i not in found_tw]
if missing or stale: raise SystemExit('to_write: found by script with no row in decisions.json: ' + json.dumps(missing, ensure_ascii=False) + '. Rows of decisions.json the script does not find: ' + json.dumps(stale, ensure_ascii=False))
for i, r in found_tw.items():
    if i in TW['skip']: continue
    v = V[i]; v['to_write'] = r; note = TW['left_out'].get(i) or TW['by_hand'][i]['note']; v['to_write_note'] = note
    if note not in (v.get('notes') or ''): v['notes'] = ((v.get('notes') or '').rstrip() + ' To write: ' + str(r) + ' of ' + str(v['count']) + '. ' + note).strip()
    log('to_write', f"{i}: {r} of {v['count']}")
# shown_as (director's note 3, rulings 26 and 57): the one display form of a variable's axis
for v in VARS:
    if v['axis'] == 'NONE': v['shown_as'] = 'no axis'; continue
    v['shown_as'] = f"{AX[v['axis']]['display']} × {v['count']}" + (f" ({v['to_write']} to write)" if v.get('to_write') else '') + (', each year sign' if v.get('per') else '')
# every variable sits on an axis of the catalogue, with its count
for v in VARS:
    if v['axis'] not in AX: raise SystemExit(f"axis not in the catalogue: {v['id']} {v['axis']}")
    if v['count'] != AX[v['axis']]['count']: raise SystemExit(f"count differs: {v['id']} {v['count']} against {v['axis']} {AX[v['axis']]['count']}")

# ---------- 3. pages ----------
CENSUS = load(HERE + '/../1a/pages.json'); ORDER = [p['id'] for p in CENSUS['pages']]; FROM_CODE = {p['id'] for p in CENSUS['pages'] if p.get('from_code')}
PAGES = {}; FOLDED = []
for n in '1234':
    pj = load(f'{HERE}/pages_{n}.json'); FOLDED += [dict(f, by=f'2P{n}') for f in pj.get('folded_pages', [])]
    for p in pj['pages']: p['_by'] = f'2P{n}'; PAGES[p['id']] = p
ALL_SHOWN = {(x['page'], x['field']) for x in D['all_shown']}; KEEP_FLAG = collections.defaultdict(list)
for k in D['field_flags_keep']: KEEP_FLAG[(k['page'], k['var'])].append(k)
STAT = collections.Counter()
def match(m, page, field, e):
    return all([m.get('page', page) == page, m.get('field', field) == field, m.get('var', e['var']) == e['var'], m.get('axis', e['axis']) == e['axis']])
def rebind(page, f):
    out = []; note_add = []
    for e in f['vars']:
        e = dict(e); when = e.get('when'); part = e.pop('part', None); e.pop('status', None)
        if part: when = f'{when}. {part}' if when else part; STAT['part joined into when'] += 1
        e['when'] = when
        if e['var'] in FOLD:
            fo = FOLD[e['var']]; e['var'] = fo['keep']; e['when'] = e['when'] or fo.get('when'); STAT['bindings remapped by a fold'] += 1
        if e['var'] in SPLIT:
            s = SPLIT[e['var']]; rule = next(r for r in s['rebind'] if match(r['match'], page, f['field'], e)); new = []
            for t in rule['to']:
                if t.get('if_when_has') and t['if_when_has'] not in (when or ''): continue
                new.append({'var': t['var'], 'when': t.get('when') or when})
            STAT['bindings remapped by a split'] += 1
        else: new = [e]
        for x in new:
            out.append(x)
            for a in D['field_add_vars']:
                if match(a['match'], page, f['field'], {'var': x['var'], 'axis': None}) :
                    if a.get('set_when'): x['when'] = a['set_when']
                    out += [dict(y) for y in a['add']]; STAT['bindings added by a decision'] += len(a['add'])
    kept = []; seen = {}
    for x in out:
        if x['var'] in DORMANT:
            note_add.append(x['var']); STAT['dormant bindings taken off a field'] += 1; continue
        if x['var'] not in V: raise SystemExit(f"{page} · {f['field']}: {x['var']} is not a variable")
        if x['var'] in seen:
            if x.get('when') and x['when'] not in (seen[x['var']].get('when') or ''): seen[x['var']]['when'] = ' / '.join(w for w in (seen[x['var']].get('when'), x['when']) if w)
            STAT['twin bindings joined on a field'] += 1; continue
        v = V[x['var']]; y = {'var': v['id'], 'axis': v['axis'], 'count': v['count']}
        if v.get('per'): y['per'] = v['per']
        if x.get('when'): y['when'] = x['when']
        seen[v['id']] = y; kept.append(y)
    if not kept: raise SystemExit(f"{page} · {f['field']}: no variable left")
    return kept, note_add
def build_field(page, f):
    g = {'field': f['field']}; g['vars'], dropped = rebind(page, f)
    g['type'] = f['type']; g['from'] = f['from']; g['locked_for'] = f.get('locked_for') or []; g['singleton'] = bool(f['singleton'])
    if (page, f['field']) in ALL_SHOWN: g['all_shown'] = True
    g['sel'] = f.get('sel'); g['flags'] = []; g['flag_note'] = {}
    note = clean_note(f.get('note'))
    if dropped: note = (note + ' ' if note else '') + 'Not bound here, because it cannot show today (dormant): ' + ', '.join(dropped) + '.'
    g['note'] = note
    return g
OUT_PAGES = []
for pid in ORDER:
    if pid not in PAGES: continue
    p = PAGES[pid]; q = {k: p[k] for k in ('id', 'name', 'area', 'kind', 'component', 'file', 'reach', 'tiers')}
    if pid in FROM_CODE: q['from_code'] = True
    q['signal'] = {**signal_obj(p), **{k: v for k, v in D.get('signal_fix', {}).get(pid, {}).items() if k != 'why'}}; q['fields'] = [build_field(pid, f) for f in p['fields']]; q['fixed'] = p['fixed']
    if p.get('note'): q['note'] = p['note']
    q['_by'] = p['_by']; OUT_PAGES.append(q)
missing_as = ALL_SHOWN - {(p['id'], f['field']) for p in OUT_PAGES for f in p['fields']}
if missing_as: raise SystemExit(f'all_shown names a field that does not exist: {missing_as}')
# new pages (ruling 34)
for npg in D['new_pages']:
    src = next(p for p in OUT_PAGES if p['id'] == npg['copy_from']); q = {k: copy.deepcopy(src[k]) for k in ('id', 'name', 'area', 'kind', 'component', 'file', 'reach', 'tiers')}
    q['id'] = npg['id']; q.update({k: v for k, v in npg['set'].items() if k not in ('signal_how', 'note')})
    q['signal'] = dict(src['signal'], how=npg['set']['signal_how']); lifted = [f for f in src['fields'] if f['field'] in npg['lift_fields']]
    if len(lifted) != len(npg['lift_fields']): raise SystemExit('lift_fields not found on ' + npg['copy_from'])
    src['fields'] = [f for f in src['fields'] if f['field'] not in npg['lift_fields']]
    for f in lifted: f['locked_for'] = npg['locked_for'] or []
    q['fields'] = [copy.deepcopy(f) for f in src['fields'] if f['field'] in npg['copy_fields']] + lifted; q['fixed'] = npg['fixed']; q['note'] = npg['set']['note']; q['_by'] = 'merge'
    q = ordered(q, PAGE_KEYS); OUT_PAGES.insert(OUT_PAGES.index(src) + 1, q); log('page added', f"{npg['id']} ({npg['why']}): {len(lifted)} fields lifted from {npg['copy_from']}")
    src['note'] = ((src.get('note') or '') + ' The meetings section is the page almanac.year.zodiac.meetings (ruling 34).').strip()

# corrections of the Phase 2 check (QA B1, B2, S6, S7, S8, rulings 54, 59, 61)
PG = {p['id']: p for p in OUT_PAGES}
def the_field(pg, name):
    f = next((f for f in PG[pg]['fields'] if f['field'] == name), None)
    if f is None: raise SystemExit(f'no such field: {pg} · {name}')
    return f
SAME_TIER_LOCK = set()
for e in D.get('page_edits', []):
    PG[e['id']].update(copy.deepcopy(e['set'])); log('page edited', f"{e['id']} ({e['why']})")
for e in D['field_edits']:
    f = the_field(e['page'], e['field']); f.update(copy.deepcopy(e.get('set', {})))
    if e.get('note_add') and e['note_add'] not in f['note']: f['note'] = (f['note'] + ' ' + e['note_add']).strip()
    if e.get('same_tier_lock'): SAME_TIER_LOCK.add((e['page'], e['field']))
    log('field edited', f"{e['page']} · {e['field']} ({e['why']})")
for e in D['when_edits']:
    x = next(x for x in the_field(e['page'], e['field'])['vars'] if x['var'] == e['var'])
    if e['replace'][0] not in (x.get('when') or ''): raise SystemExit(f"when_edits: text not found on {e['page']} · {e['field']}")
    x['when'] = x['when'].replace(*e['replace']); log('when edited', f"{e['page']} · {e['field']} ({e['why']})")
TO_FIXED = {}
for r in D['fields_to_fixed']['rows']:
    f = the_field(r['page'], r['field']); PG[r['page']]['fields'].remove(f)
    for lab in r['labels']:
        if lab not in PG[r['page']]['fixed']['labels']: PG[r['page']]['fixed']['labels'].append(lab)
    TO_FIXED[(r['page'], r['field'])] = True; log('field moved to fixed', f"{r['page']} · {r['field']} (ruling 59)")
for p in OUT_PAGES:
    for f in p['fields']:
        keep = [t for t in f['locked_for'] if t in p['tiers']]
        if keep != f['locked_for']: STAT['fields whose locked_for lost a tier the page does not list'] += 1; f['locked_for'] = keep
SIG = {r['id']: r['test'] for r in load(HERE + '/qa/signals_fix.json')['signals']}
for p in OUT_PAGES:
    if p['id'] not in SIG: raise SystemExit('no tested signal for ' + p['id'])
    sg = p['signal']; sg['test'] = SIG[p['id']]
    if _re.match(r'guidance\.(domains?|chapters|stars|blueprint)(\.|$)', p['id']) and sg['route']: sg['route'] = None; STAT['signals whose route was set to null'] += 1
    m = _re.match(r'almanac\.year\.(energy|zodiac|measures)\.', p['id'])
    if m: sg['reader'] = 'almanac-year-{which}-' + m.group(1); STAT['year signals given a reader'] += 1
    p['signal'] = ordered(sg, ['route', 'screen', 'reader', 'selector', 'text', 'test', 'how'])
    if p['id'] in D['signal_test']['overlay']: p['overlay'] = True

# ---------- 4. pages on variables, flags, tiers ----------
for v in VARS: v['pages'] = []
for p in OUT_PAGES:
    for f in p['fields']:
        for e in f['vars']:
            if p['id'] not in V[e['var']]['pages']: V[e['var']]['pages'].append(p['id'])
keyed = collections.defaultdict(list); form = collections.Counter(v['form_axis'] for v in VARS if v.get('form_axis'))
for v in VARS:
    keyed[v['axis']].append(v)
    if v.get('per'): keyed[v['per']].append(v)
part_of = collections.defaultdict(list)
for a in AXES:
    for x in a['of']: part_of[x].append(a['id'])
TIER_BEFORE = {a['id']: a.get('new_axis_tier') for a in AXES}
for a in AXES:
    vs = keyed.get(a['id'], []); n = len(vs); a['used_by'] = {'variables': n, 'as_form': form.get(a['id'], 0), 'part_of': part_of.get(a['id'], [])}
    a.pop('new_axis_tier', None)
    if 'NEW_AXIS' not in a['flags']: continue
    ask = [v for v in vs if v['status'] == 'planned' or (v['status'] == 'partial' and v.get('ruling'))]
    head = 'No folder in the station and no name in REA_01. ' if not a.get('station_folder') else f"No folder of its own in the station and no name in REA_01: its content is held today inside the folder {a['station_folder']} (ruling 55). "
    if ask:
        a['new_axis_tier'] = 'to_write'; a['flag_note']['NEW_AXIS'] = head + f"To write: {len(ask)} of its {n} variable{'s' if n > 1 else ''} wait for content a ruling asks for ({', '.join(sorted({v['ruling'] for v in ask}))})."
    elif n:
        a['new_axis_tier'] = 'to_home'; a['flag_note']['NEW_AXIS'] = head + f"To home: {n} variable{'s are' if n > 1 else ' is'} keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home."
    else:
        po = part_of.get(a['id'], []); a['new_axis_tier'] = 'part_only'
        a['flag_note']['NEW_AXIS'] = head + 'Part only: no variable is keyed by it alone. ' + ('It is a part of ' + ', '.join(po[:6]) + (' and more.' if len(po) > 6 else '.') if po else 'It is a set of outcomes the engine or a page reads.')
    if TIER_BEFORE.get(a['id']) and TIER_BEFORE[a['id']] != a['new_axis_tier']: log('tier changed', f"{a['id']}: {TIER_BEFORE[a['id']]} to {a['new_axis_tier']}")
for v in VARS:
    ax = AX[v['axis']]; fl = {f for f in ax['flags'] if f in CARRY}; fn = {f: f"{v['axis']}: {ax['flag_note'][f]}" for f in fl}
    if v.get('per'):
        for f in ('NEW_AXIS', 'SPECIAL_FAMILY'):
            if f in AX[v['per']]['flags']:
                fn[f] = (fn[f] + f" Written again for each year sign ({v['per']}): " if f in fl else f"{v['per']}: ") + AX[v['per']]['flag_note'][f]; fl.add(f)
    for f, nt in v['_own'].items():
        if f not in fl: fl.add(f); fn[f] = nt or {'NOT_IN_STATION': 'The text lives in code and has no station file (ruling 12).'}.get(f, 'See notes.')
    v['flags'] = sort_flags(fl); v['flag_note'] = {f: fn[f] for f in v['flags']}
def binding_notes(page, e):
    """The flags of one binding, each with one short line. AXIS_CHANGED stays off bindings and fields (director's note 2)."""
    v = V[e['var']]; ax = AX[v['axis']]; by = {}
    for x in v['flags']:
        if x == 'AXIS_CHANGED': continue
        if x == 'NEW_AXIS':
            by[x] = ' '.join(f"{a_['id']} × {a_['count']} ({a_['new_axis_tier']})." for a_ in ([ax] if 'NEW_AXIS' in ax['flags'] else []) + ([AX[v['per']]] if v.get('per') and 'NEW_AXIS' in AX[v['per']]['flags'] else []))
        elif x == 'SPECIAL_FAMILY':
            by[x] = f"{ax['id']}: {ax['flag_note'][x]}" if 'SPECIAL_FAMILY' in ax['flags'] else f"{v['per']}: written again for each year sign." if v.get('per') and 'SPECIAL_FAMILY' in AX[v['per']]['flags'] else f"{v['id']}: {v['flag_note'][x]}"
        elif x == 'NOT_IN_STATION': by[x] = f"{v['id']}: the text is held in code."
        else: by[x] = f"{v['id']}: {v['flag_note'][x]}"
    for k in KEEP_FLAG.get((page, e['var']), []): by[k['flag']] = k['note']
    return by
TEXT = ('text.teaser', 'text.reading', 'text.vocab', 'text.template')
for p in OUT_PAGES:
    for f in p['fields']:
        used = f['type']   # the type the builder gave the field
        if used in TEXT and V[f['vars'][0]['var']]['type'] not in TEXT:
            i = next((k for k, e in enumerate(f['vars']) if V[e['var']]['type'] in TEXT), None)
            if i is not None: f['vars'].insert(0, f['vars'].pop(i)); STAT['fields whose first text binding was moved to the front'] += 1
        first_text = True; notes = collections.OrderedDict()
        for e in f['vars']:
            vt = V[e['var']]['type']
            if vt in TEXT and used in TEXT and first_text: e['type'] = used
            else: e['type'] = vt
            if vt in TEXT: first_text = False
            bn = binding_notes(p['id'], e); e['flags'] = sort_flags(bn)
            for x, t in bn.items(): notes.setdefault(x, []); notes[x].append(t) if t not in notes[x] else None
        if f['type'] != f['vars'][0]['type']: STAT['fields whose type became the type of the first binding'] += 1
        f['type'] = f['vars'][0]['type']
        f['flags'] = sort_flags(notes); f['flag_note'] = {x: ' '.join(t if t.endswith('.') else t + '.' for t in notes[x]) for x in f['flags']}
# a catalogue or art page with no singleton shows every field (ruling 36)
for p in OUT_PAGES:
    if p['kind'] in ('catalogue', 'art') and not any(f['singleton'] for f in p['fields']):
        line = 'No singleton on this page: the dev bar shows every field (ruling 36).'
        if line not in (p.get('note') or ''): p['note'] = ((p.get('note') or '') + ' ' + line).strip(); STAT['catalogue or art pages with no singleton'] += 1
# status: a live or partial variable with no page
nopage = [v['id'] for v in VARS if v['status'] in ('live', 'partial') and not v['pages'] and not v.get('surface')]
if nopage: raise SystemExit('live or partial with no page, no surface: decide each in decisions.json: ' + json.dumps(nopage, ensure_ascii=False))
bad = [v['id'] for v in VARS if v['status'] == 'dormant' and v['pages']]
if bad: raise SystemExit('dormant with a page: ' + json.dumps(bad, ensure_ascii=False))

# ---------- 5. obsolete pages, trace ----------
for fn_ in ('obsolete_pages.json', 'obsolete_pages_4.json'):
    o = load(f'{HERE}/{fn_}'); rows = o if isinstance(o, list) else next(v for v in o.values() if isinstance(v, list))
    for r in rows: OBS.append(ordered(r, OBS_KEYS)); log('obsolete page', r['id'])
for o in OBS:
    if o['status'] == 'written_no_page' and not o.get('units') and 'holds no text' in (o.get('why') or ''): o['status'] = 'held_empty'; STAT['obsolete rows set to held_empty'] += 1
for i, why in D['obsolete_status']['lives_in_missing'].items():
    next(o for o in OBS if o['id'] == i)['lives_in_exists'] = False
oid = collections.Counter(o['id'] for o in OBS)
if any(c > 1 for c in oid.values()): raise SystemExit('obsolete id twice: ' + str([k for k, c in oid.items() if c > 1]))
TRACE = []
for n in '1234':
    for t in load(f'{HERE}/trace_{n}.json')['trace']:
        t = dict(t, by=f'2P{n}')
        if t['to'] == 'field' and (t.get('at') or t['page'], t['field']) in TO_FIXED: t = {'page': t['page'], 'ord': t['ord'], 'to': 'fixed', 'list': 'labels', 'by': 'merge, ruling 59', **({'at': t['at']} if t.get('at') else {})}
        TRACE.append(t)

# ---------- 6. write ----------
def clean(v, keys): return ordered({k: x for k, x in v.items() if not k.startswith('_') and k not in ('pages_hint', 'field_hint', 'seen_new_design')}, keys)
AJ_OUT = {'axes': [ordered(a, AXIS_KEYS) for a in AXES], 'aliases': AX_ALIAS}
dump(AJ_OUT, OUT + 'axes.json')
dump({'variables': [clean(v, VAR_KEYS) for v in VARS], 'keys': KEYS, 'fixed': FIXED}, OUT + 'variables.json')
dump({'pages': [ordered({k: (([ordered({**f, 'vars': [ordered(e, ENTRY_KEYS) for e in f['vars']]}, FIELD_KEYS) for f in x]) if k == 'fields' else x) for k, x in p.items() if not k.startswith('_')}, PAGE_KEYS) for p in OUT_PAGES],
      'folded_pages': FOLDED}, OUT + 'pages.json')
dump({'obsolete': [ordered(o, OBS_KEYS) for o in OBS]}, OUT + 'obsolete.json')
dump({'trace': TRACE}, HERE + '/trace.json', pretty=False)
base_remap = load(B + 'remap.json')
dump({'note': 'Old id to new, the base and the merge together. An older binding is fixed by this file.', 'axes': base_remap['axes'] + AXIS_REMAP, 'variables': base_remap['variables'] + REMAP['retired'] + REMAP['to_keys'],
      'variables_added_beside_a_1b_id': base_remap['variables_added_beside_a_1b_id'], 'splits': REMAP['splits'], 'folds': REMAP['folds'], 'axis_moves': REMAP['axis_moves'],
      'metric_aliases': {al: v['id'] for v in VARS for al in v.get('aliases', [])}}, HERE + '/remap.json')
REPORT.update({'axes': len(AXES), 'variables': len(VARS), 'keys': len(KEYS), 'pages': len(OUT_PAGES), 'fields': sum(len(p['fields']) for p in OUT_PAGES), 'obsolete': len(OBS), 'trace rows': len(TRACE),
               'by decision': dict(collections.Counter(l['kind'] for l in LOG)), 'bindings': dict(STAT), 'pages by builder': dict(collections.Counter(p['_by'] for p in OUT_PAGES))})
dump({'report': REPORT, 'log': LOG}, HERE + '/merge/report.json')
print(json.dumps(REPORT, ensure_ascii=False, indent=1))
