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
STATUS = {'live', 'partial', 'planned', 'dormant'}; TIERS = ('to_write', 'to_home', 'part_only'); TEXT = ('text.teaser', 'text.reading', 'text.vocab', 'text.template'); RANK = {'free': 0, 'seeker': 1, 'advisor': 2}
ROOT = os.path.abspath(HERE + '/../../../../..'); STN = ROOT + '/Reading/Database/templates/by_axis/json/'; REA01 = ROOT + '/Reading/Documents/REA_01_Archetype_System.md'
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
rea01 = open(REA01, encoding='utf-8').read() if os.path.exists(REA01) else None; rea01_lines = rea01.split('\n') if rea01 else []
HOME = D.get('folder_is_home', {}).get('map', {}); ENGINE_COUNTED = set(D.get('engine_counted_axes', {}).get('ids', []))
for a in A:
    # QA S9 gap 2: a compound's count is the product of its parts less the cells cut
    if len(a['of']) >= 2 and all(p in AX for p in a['of']):
        prod = 1
        for p in a['of']: prod *= AX[p]['count']
        m = re.search(r'(\d+) cut', a.get('unreachable') or '')
        if a['count'] > prod: fail('compound count above the product of its parts', f"{a['id']}: {a['count']} against {prod}")
        elif a['count'] < prod and a['id'] not in ENGINE_COUNTED:
            if not m: fail('compound count under the product with no cells cut named', f"{a['id']}: {a['count']} against {prod}")
            elif prod - int(m.group(1)) != a['count']: fail('compound count is not the product less the cells cut', f"{a['id']}: {prod} less {m.group(1)} is not {a['count']}")
        elif a['id'] in ENGINE_COUNTED and not (a.get('unreachable') or '').strip(): fail('an axis counted by the engine does not say so', a['id'])
    # QA S9 gap 7, ruling 55: NEW_AXIS from the disk and REA_01, not from the builder's own word
    if a['status'] == 'live' and a['kind'] not in ('form', 'alternate') and a['id'] != 'NONE' and rea01 is not None and os.path.isdir(STN):
        line = (a.get('new_axis_check') or {}).get('rea01_line')
        named = isinstance(line, int) and 0 < line <= len(rea01_lines) and bool(rea01_lines[line - 1].strip())
        literal = bool(re.search(r'(?<![A-Z_·])' + re.escape(a['id']) + r'(?![A-Z_·])', rea01)) or (a['display'] != a['id'] and a['display'] in rea01)
        homed = os.path.isdir(STN + a['id']) or (a['id'] in HOME and os.path.isdir(STN + HOME[a['id']]['folder']))
        if (not homed and not named) != ('NEW_AXIS' in a['flags']): fail('NEW_AXIS differs from the disk and REA_01', f"{a['id']}: folder of its own {homed}, named in REA_01 {named}, flagged {'NEW_AXIS' in a['flags']}")
        if 'NEW_AXIS' in a['flags'] and literal: fail('NEW_AXIS differs from the disk and REA_01', f"{a['id']}: its id is written in REA_01")
    if a.get('alias_of'): fail('an alias row is in the list of axes (ruling 60)', a['id'])
    for al in a.get('alias_sets', []):
        if AJ.get('aliases', {}).get(al['id'], {}).get('axis') != a['id']: fail('alias does not resolve', f"alias set {al['id']} of {a['id']}")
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
    elif v['units'] != prod and not (v.get('units_reason') or '').strip(): fail('units arithmetic', f"{i}: {v['units']} is not {v['count']} × {v['forms']} × {v['alternates']} and it has no units_reason")
    elif v['units'] == prod and 'units_reason' in v: fail('units arithmetic', f'{i}: units_reason on units that equal the product')
    if v['units'] > prod and v['forms'] == 1 and v['type'] != 'derived' and 'COUNT_UNPROVEN' not in v['flags']: fail('units arithmetic', f"{i}: {v['units']} is above {v['count']} × {v['forms']} × {v['alternates']} with forms 1: forms or alternates are wrong")
    if v['alternates'] > 1 and v['forms'] > 1 and not v.get('form_axis'): fail('units arithmetic', f'{i}: forms with no form axis')
    # ruling 57: to_write, and the one display form
    tw = v.get('to_write')
    if tw is not None and (not isinstance(tw, int) or not 0 < tw < v['count'] or not v.get('to_write_note')): fail('to_write', f'{i}: {tw} against a count of {v["count"]}, or no note that names the members left out')
    if v['status'] == 'live' and v['type'] not in ('metric', 'derived') and not v.get('per') and v['forms'] * v['alternates'] == 1 and v['units'] < v['count'] and tw is None and v['axis'] not in ('JIAZI', 'WORLD_YEAR') and i not in D.get('to_write', {}).get('skip', {}): fail('to_write', f"{i}: {v['units']} units on a count of {v['count']} and no to_write")
    want = 'no axis' if v['axis'] == 'NONE' else f"{ax['display']} × {v['count']}" + (f' ({tw} to write)' if tw else '') + (', each year sign' if v.get('per') else '')
    if v.get('shown_as') != want: fail('shown_as', f"{i}: {v.get('shown_as')} against {want}")
    if ax['kind'] in ('computed', 'calendar', 'pair') and 'SPECIAL_FAMILY' not in v['flags']: fail('a variable on a computed, calendar or pair axis does not carry SPECIAL_FAMILY', i)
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
            keyed[v['per']].append(v)
    else:
        for k in ('per_count', 'per_written', 'per_signs_written', 'per_due_next'):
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
# QA S2: an a and a b version of a line are alternates, never forms. Tested on every variable whose station keys are listed
KBV = load(HERE + '/qa/station_keys_by_var.json') if os.path.exists(HERE + '/qa/station_keys_by_var.json') else {}
for v in V:
    ks = KBV.get(v['id']) or []
    if len(ks) < 2: continue
    ab = any(re.search(r'\.(a|b)$', k) for k in ks)
    if ab and v['alternates'] != 2: fail('a and b keys counted as forms', f"{v['id']}: alternates {v['alternates']}")
    if not ab and v['alternates'] != 1: fail('alternates with no a and b keys', v['id'])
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
OST = {'written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'axis_obsolete', 'icon_unused', 'image_unused', 'held_empty'}; oid = set()
def lives(li):
    """QA S9 gap 10: the place an obsolete row names exists. A station path, a path under src or public, or a path from the repo root. A pattern is tested by its folder."""
    if li.startswith('no constant'): return True
    tok = re.split(r' · |, | \(|\. | and ', li)[0].strip().rstrip('.,:'); m_ = re.match(r'(\S+\.(?:jsx?|json|css|mjs|md))(?::\d+)?(?:\s|$)', tok); tok = m_.group(1) if m_ else re.sub(r':\d+.*$', '', tok)
    A_ = ROOT + '/Elementum_App/'
    cands = [A_ + tok] if tok.startswith(('src/', 'public/')) else [ROOT + '/' + tok] if tok.startswith(('Elementum_App/', 'Reading/')) else [A_ + 'public' + tok] if tok.startswith('/') else [STN + tok, A_ + 'src/' + tok, ROOT + '/' + tok]
    for c in cands:
        if '{' in c or '*' in c:
            base = re.split(r'[{*]', c)[0]
            if os.path.isdir(base if base.endswith('/') else os.path.dirname(base)): return True
        elif os.path.exists(c): return True
    return False
for o in O:
    if o['id'] in oid: fail('id used twice', 'obsolete ' + o['id'])
    oid.add(o['id'])
    if o['id'] in VAR: fail('id in variables and in the obsolete list', o['id'])
    if o['status'] not in OST: fail('obsolete status', o['id'])
    if o['what'] not in ('variable', 'field', 'axis', 'icon', 'image', 'page'): fail('obsolete what', o['id'])
    if not o.get('lives_in') or not o.get('why'): fail('obsolete with no lives_in or why', o['id'])
    elif os.path.isdir(STN) and lives(o['lives_in']) != o.get('lives_in_exists', True): fail('lives_in of an obsolete row', f"{o['id']}: {o['lives_in'][:70]} " + ('does not exist' if o.get('lives_in_exists', True) else 'exists and the row says it does not'))
    if o['status'] == 'held_empty' and (o.get('units') or 'NO_DOOR' in (o.get('flags') or [])): fail('held_empty on a row that holds text', o['id'])
    if o['status'] == 'written_no_page' and o.get('units') == 0 and 'holds no text' in o['why']: fail('written_no_page on a row that holds no text (ruling 58)', o['id'])

# ---- pages
SIGKEYS = {'hash', 'screen', 'reader', 'visible', 'absent', 'text', 'no_text', 'guide', 'no_guide', 'tab', 'no_tab'}; sig_seen = collections.defaultdict(list)
SIGFIX = {r['id']: r['test'] for r in load(HERE + '/qa/signals_fix.json')['signals']} if os.path.exists(HERE + '/qa/signals_fix.json') else None
SAME_TIER = {(e['page'], e['field']) for e in D.get('field_edits', []) if e.get('same_tier_lock')}
KEEP = {(k['page'], k['var']) for k in D.get('field_flags_keep', [])}
GEN = re.compile(r'\(\d+px\)|~\d+/\d+|^(div|span|p|h\d|svg|button|section)[.#\[]')
pid = {}; field_at = set()
for p in P:
    if p['id'] in pid: fail('id used twice', 'page ' + p['id'])
    pid[p['id']] = p
    fx = p.get('fixed') or {}
    if not p['fields'] and not any(fx.get(k) for k in ('labels', 'icons', 'images', 'marks')): fail('a page with no fields and no fixed items', p['id'])
    sg = p.get('signal')
    if not isinstance(sg, dict) or set(sg) != {'route', 'screen', 'reader', 'selector', 'text', 'test', 'how'} or not sg.get('how'): fail('signal form', p['id'])
    elif not isinstance(sg['test'], dict) or not sg['test'] or not set(sg['test']) <= SIGKEYS: fail('signal form', f"{p['id']}: test is empty or holds an unknown key")
    else:
        sig_seen[json.dumps(sg['test'], sort_keys=True, ensure_ascii=False)].append(p['id'])
        if SIGFIX and SIGFIX.get(p['id']) != sg['test']: fail('signal test differs from the tested one (qa/signals_fix.json)', p['id'])
    if any(t not in RANK for t in p['tiers']) or not p['tiers']: fail('page tiers', p['id'])
    low = min(p['tiers'], key=RANK.get) if p['tiers'] else None
    if p['fields'] and not any(RANK[f['from']] <= RANK[low] or low in f['locked_for'] for f in p['fields']): fail('a page with no field at its lowest tier', f"{p['id']}: {low}")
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
        if f['from'] not in RANK: fail('field tier', w)
        elif f['from'] not in p['tiers']: fail('field tier', f"{w}: from {f['from']} is not a tier of the page {p['tiers']}")
        for t in f['locked_for']:
            if t not in p['tiers']: fail('field tier', f'{w}: locked_for names {t}, which the page does not list (ruling 54)')
            elif RANK[t] >= RANK[f['from']] and (p['id'], f['field']) not in SAME_TIER: fail('field tier', f"{w}: locked_for {t} is not under from {f['from']}")
        if f['type'] != f['vars'][0].get('type'): fail('field type', f"{w}: {f['type']} is not the type of its first binding")
        if not isinstance(f['singleton'], bool) or ('all_shown' in f and f['all_shown'] is not True): fail('singleton or all_shown is not a boolean', w)
        need = set()
        for e in f['vars']:
            v = VAR.get(e['var'])
            if not v: fail('a field whose var is not in variables.json', f"{w}: {e['var']}"); continue
            if e['axis'] not in AX: fail('axis not in axes.json', f"field {w}: {e['axis']}")
            if e.get('type') != v['type'] and not (v['type'] in TEXT and e.get('type') in TEXT): fail('binding type', f"{w}: {e['var']} is {v['type']} and the binding says {e.get('type')}")
            if e.get('flags') != [x for x in v['flags'] if x != 'AXIS_CHANGED'] and not (set(e.get('flags') or []) - set(v['flags']) and (p['id'], e['var']) in KEEP): fail('binding flags', f"{w}: {e['var']}")
            if e['axis'] != v['axis'] or e['count'] != v['count'] or e.get('per') != v.get('per'): fail('a field binding differs from its variable', f"{w}: {e['var']} {e['axis']} × {e['count']} against {v['axis']} × {v['count']}")
            elif e['count'] != AX[e['axis']]['count']: fail('count differs from axis count', f"field {w}: {e['var']}")
            if p['id'] not in v['pages']: fail('a variable does not list a page that draws it', f"{e['var']}: {p['id']}")
            need |= set(e.get('flags') or []); prose(f'field {w} when', e.get('when'))
        if set(f['flags']) != need or 'AXIS_CHANGED' in f['flags']: fail('field flags are not the union of its bindings, AXIS_CHANGED left out', w)
        for x in f['flags']:
            if x not in FLAGS or not f['flag_note'].get(x): fail('flag with no note', f'field {w} {x}')
        prose(f'field {w} name', f['field']); prose(f'field {w} note', f.get('note'))
for v in V:
    for q in v['pages']:
        if q not in pid or not any(e['var'] == v['id'] for f in pid[q]['fields'] for e in f['vars']): fail('a variable lists a page that does not draw it', f"{v['id']}: {q}")
for x in D.get('all_shown', []):
    f = next((f for f in pid.get(x['page'], {'fields': []})['fields'] if f['field'] == x['field']), None)
    if not f or not f.get('all_shown'): fail('all_shown of decisions.json is not on the field', f"{x['page']} · {x['field']}")

for k, ids_ in sig_seen.items():
    if len(ids_) > 1: fail('two pages share one signal test', ', '.join(ids_))
census_order = [c['id'] for c in CENSUS['pages']]; mine = [p['id'] for p in P if p['id'] in census_order]
if mine != [i for i in census_order if i in pid]: fail('pages are not in the order of the census', 'see pages.json')
for i_, p in enumerate(P):
    if p['id'] not in census_order and not (i_ > 0 and P[i_ - 1]['id'] in census_order): fail('a page outside the census is not set after a page of the census', p['id'])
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
        elif not pid[at]['fixed'].get(t['list']): fail('a fixed trace row lands in an empty list', f"{t['page']} #{t['ord']}: {at} · {t['list']}")
    elif t['to'] == 'obsolete':
        if (t.get('row') or t['page']) not in oid: fail('a trace row points at no obsolete row', f"{t['page']} #{t['ord']}: {t.get('row')}")
    else: fail('a trace row with an unknown place', f"{t['page']} #{t['ord']}: {t['to']}")

# ---- totals
C = collections.Counter
def show(title, d): print(f'{title}: ' + ', '.join(f'{k} {v}' for k, v in d.items()))
print(f'axes {len(A)}'); show('  by kind', dict(C(a['kind'] for a in A).most_common())); show('  by status', dict(C(a['status'] for a in A))); show('  new axes by tier', dict(C(a['new_axis_tier'] for a in A if a.get('new_axis_tier'))))
print(f"variables {len(V)}, keys {len(VJ['keys'])}, with to_write {sum(1 for v in V if v.get('to_write'))}, with units_reason {sum(1 for v in V if v.get('units_reason'))}"); show('  by type', dict(C(v['type'] for v in V).most_common())); show('  by status', dict(C(v['status'] for v in V).most_common()))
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
