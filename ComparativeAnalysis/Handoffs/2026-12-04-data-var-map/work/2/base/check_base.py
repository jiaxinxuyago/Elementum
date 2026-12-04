#!/usr/bin/env python3
"""Phase 2A · check of the base (axes.json, variables.json, obsolete.json). Exits 1 with a list when anything fails.
Fails on: a variable whose axis is not in axes.json. A count that differs from its axis count. Units that do not equal
count × forms × alternates with no reason in notes. A flag on an axis that its variables do not carry. A NEW_AXIS with no
basis. An id used twice. Also: a status or type outside the fixed lists, written above units, a form axis that does not exist,
a compound whose parts do not exist, and the prose rules on the fields written in this phase.
Rulings 26 to 29: a per variable names a calendar axis, its per_count and per_written, and its written fits units × per_written.
An id that left the catalogue (axes.json aliases) is used by nothing and is in remap.json. Every NEW_AXIS carries the tier the variables give it."""
import json, os, re, sys, collections
BASE = os.path.dirname(os.path.abspath(__file__))
AJ = json.load(open(BASE + '/axes.json')); A = AJ['axes']; ALIAS = AJ.get('aliases', {}); RM = json.load(open(BASE + '/remap.json')); VJ = json.load(open(BASE + '/variables.json')); V = VJ['variables']; O = json.load(open(BASE + '/obsolete.json'))['obsolete']
AX = {}; fails = []
def fail(kind, msg): fails.append(f'{kind}: {msg}')
for a in A:
    if a['id'] in AX: fail('id used twice', 'axis ' + a['id'])
    AX[a['id']] = a
KINDS = {'primitive', 'compound', 'computed', 'calendar', 'pair', 'form', 'alternate'}; TYPES = {'text.teaser', 'text.reading', 'text.vocab', 'text.template', 'metric', 'icon', 'image', 'derived'}
CARRY = ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED'); FLAGS = set(CARRY) | {'NO_DOOR', 'NOT_IN_STATION'}
BAD = re.compile(r'(?<![\w.·])(fate|destiny|lucky|fortune|verdict)(?![\w])', re.I)
def prose(where, s):
    if not isinstance(s, str): return
    if '—' in s or '–' in s: fail('prose', f'{where}: a dash')
    if ';' in s: fail('prose', f'{where}: a semicolon')
    if BAD.search(s): fail('prose', f'{where}: a banned word ({BAD.search(s).group(0)})')
for a in A:
    if a['kind'] not in KINDS: fail('axis kind', a['id'])
    if a['status'] not in ('live', 'planned', 'obsolete'): fail('axis status', a['id'])
    if not isinstance(a['count'], int): fail('axis count', a['id'])
    for p in a['of']:
        if p not in AX: fail('compound part not in axes.json', f"{a['id']} of {p}")
    if 'NEW_AXIS' in a['flags'] and not (a.get('basis') or '').strip(): fail('NEW_AXIS with no basis', a['id'])
    if not (a.get('basis') or '').strip(): fail('axis with no basis', a['id'])
    if not a.get('count_source'): fail('axis with no count_source', a['id'])
    if 'members' in a and a['kind'] not in ('form',) and a['id'] not in ('NONE', 'TEMPLATED') and len(a['members']) != a['count']: fail('members differ from count', f"{a['id']}: {len(a['members'])} members, count {a['count']}")
    for f in a['flags']:
        if f not in FLAGS: fail('unknown flag', f"{a['id']} {f}")
        if not a['flag_note'].get(f): fail('flag with no note', f"{a['id']} {f}")
    for k in ('name', 'basis', 'unreachable', 'note'): prose(f"axis {a['id']} {k}", a.get(k))
    for f, n in a['flag_note'].items(): prose(f"axis {a['id']} flag_note {f}", n)
keyed = collections.defaultdict(list); ids = set(); carried = collections.defaultdict(lambda: collections.defaultdict(int)); n_by_axis = collections.Counter()
for v in V:
    i = v['id']
    if i in ids: fail('id used twice', 'variable ' + i)
    ids.add(i)
    if v['type'] not in TYPES: fail('variable type', i)
    if v['status'] not in ('live', 'partial', 'planned'): fail('variable status', f"{i}: {v['status']}")
    if v['axis'] not in AX: fail('axis not in axes.json', f"{i}: {v['axis']}"); continue
    ax = AX[v['axis']]
    if ax['status'] == 'obsolete': fail('variable on an obsolete axis', i)
    if ax['kind'] in ('form', 'alternate'): fail('variable keyed by a form or an alternate', f"{i}: {v['axis']}")
    if v['count'] != ax['count']: fail('count differs from axis count', f"{i}: {v['count']} against {v['axis']} {ax['count']}")
    if v['form_axis'] and v['form_axis'] not in AX: fail('form axis not in axes.json', f"{i}: {v['form_axis']}")
    if v['units'] != v['count'] * v['forms'] * v['alternates'] and not (v.get('notes') or '').strip(): fail('units with no reason', f"{i}: {v['units']} is not {v['count']} × {v['forms']} × {v['alternates']}")
    if v.get('per'):
        pa = AX.get(v['per'])
        if not pa or pa['kind'] != 'calendar': fail('per is not a calendar axis', f"{i}: {v['per']}")
        elif v.get('per_count') != pa['count']: fail('per_count differs from the calendar axis', i)
        if v['axis'] == v['per']: fail('per repeats the axis', i)
        pw = v.get('per_written')
        if not isinstance(pw, int) or pw < 1 or len(v.get('per_signs_written') or []) != pw: fail('per_written', i)
        elif v['written'] > v['units'] * pw: fail('written above units × per_written', i)
        elif v['units'] * pw > v['written'] + v.get('written_unreachable', 0): fail('a sign written is not whole', f"{i}: {v['units']} × {pw} against {v['written']} + {v.get('written_unreachable', 0)}")
        if not v.get('shown_as'): fail('per variable with no shown_as', i)
        keyed[v['per']].append(v)
    else:
        if v['written'] > v['units']: fail('written above units', i)
        if v['status'] == 'live' and v['type'] not in ('metric', 'derived') and v['written'] != v['units']: fail('live and not all written', i)
    for k in ('per_count', 'per_written', 'per_signs_written', 'shown_as', 'per_due_next'):
        if k in v and not v.get('per'): fail('a per key on a variable with no per', f'{i}: {k}')
    keyed[v['axis']].append(v)
    for x in (v['axis'], v['form_axis'], v.get('per')):
        if x in ALIAS: fail('an id that left the catalogue is still used', f'{i}: {x}')
    if v['status'] == 'partial' and not (0 <= v['written'] < v['units']): fail('partial with nothing missing', i)
    if not v.get('source') or not v['source'].get('kind'): fail('no source', i)
    if v['type'] == 'metric' and 'outcomes' not in v: fail('metric with no outcomes', i)
    for f in v['flags']:
        if f not in FLAGS: fail('unknown flag', f'{i} {f}')
        if not v['flag_note'].get(f): fail('flag with no note', f'{i} {f}')
    n_by_axis[v['axis']] += 1
    for f in CARRY:
        if f in ax['flags'] and f not in v['flags']: fail('axis flag not carried by its variable', f"{i}: {v['axis']} has {f}")
    prose(f'variable {i} name', v['name']); prose(f'variable {i} notes', v.get('notes'))
    for f, n in v['flag_note'].items(): prose(f'variable {i} flag_note {f}', n)
# ruling 29: the tier of a new axis, worked out again from the variables
TIERS = ('to_write', 'to_home', 'part_only')
for a in A:
    t = a.get('new_axis_tier')
    if 'NEW_AXIS' not in a['flags']:
        if t: fail('a tier on an axis that is not new', a['id'])
        continue
    vs = keyed.get(a['id'], [])
    want = 'to_write' if any(v['status'] == 'planned' or (v['status'] == 'partial' and v.get('ruling')) for v in vs) else 'to_home' if vs else 'part_only'
    if t not in TIERS: fail('NEW_AXIS with no tier', a['id'])
    elif t != want: fail('tier differs from what the variables give', f"{a['id']}: {t}, the variables give {want}")
# rulings 26 and 28: ids that left the catalogue
old_ax = {r['old']: r for r in RM['axes']}
for k, t in ALIAS.items():
    if k in AX: fail('an alias is still an axis', k)
    if t['axis'] not in AX: fail('an alias points at no axis', k)
    if t.get('per') and t['per'] not in AX: fail('an alias points at no per axis', k)
    if k not in old_ax or old_ax[k]['new'] != t['axis']: fail('an alias is not in remap.json', k)
for a in A:
    for p in a['of']:
        if p in ALIAS: fail('a compound part left the catalogue', f"{a['id']} of {p}")
    if a['id'].endswith('_POLE') and 'DIRECTION' in a['of'] or a['id'].endswith('_DIRECTION') and 'POLE' in a['of']: fail('a compound names the wrong side (ruling 28)', a['id'])
for r in RM['variables']:
    if r['old'] in ids: fail('a retired variable id is still a variable', r['old'])
for k in VJ['keys']:
    if k['id'] in ids: fail('id used twice', 'key ' + k['id'])
    ids.add(k['id'])
oid = set(); OST = {'written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'axis_obsolete', 'icon_unused', 'image_unused'}
for o in O:
    if o['id'] in oid: fail('id used twice', 'obsolete ' + o['id'])
    oid.add(o['id'])
    if o['id'] in ids: fail('id in variables and in the obsolete list', o['id'])
    if o['status'] not in OST: fail('obsolete status', o['id'])
    if o['what'] not in ('variable', 'field', 'axis', 'icon', 'image', 'page'): fail('obsolete what', o['id'])
    if not o.get('lives_in'): fail('obsolete with no lives_in', o['id'])
    if not o.get('why'): fail('obsolete with no why', o['id'])
print('axes', len(A), 'by kind', dict(collections.Counter(a['kind'] for a in A)), 'by status', dict(collections.Counter(a['status'] for a in A)))
print('axis flags', dict(collections.Counter(f for a in A for f in a['flags'])), 'new axis tiers', dict(collections.Counter(a['new_axis_tier'] for a in A if a.get('new_axis_tier'))))
print('variables', len(V), 'keys', len(VJ['keys']), 'by type', dict(collections.Counter(v['type'] for v in V)), 'by status', dict(collections.Counter(v['status'] for v in V)))
print('variable flags', dict(collections.Counter(f for v in V for f in v['flags'])))
tx = [v for v in V if v['type'].startswith('text')]
for t in sorted({v['type'] for v in V}):
    vs = [v for v in V if v['type'] == t]; a = [v for v in vs if not v.get('per')]; b = [v for v in vs if v.get('per')]
    print(f"  {t}: {len(vs)} variables. Not per: units {sum(v['units'] for v in a)}, written {sum(v['written'] for v in a)}, missing {sum(v['units'] - v['written'] for v in a if v['type'] not in ('metric', 'derived'))}. Each year sign ({len(b)} variables): need of one sign {sum(v['units'] for v in b)}, written over the signs written {sum(v['written'] for v in b)}")
print('obsolete', len(O), dict(collections.Counter(o['status'] for o in O)))
if fails:
    print(f'\nFAIL: {len(fails)}'); [print('  ' + f) for f in fails[:200]]; sys.exit(1)
print('\nPASS: check_base.py found nothing')
