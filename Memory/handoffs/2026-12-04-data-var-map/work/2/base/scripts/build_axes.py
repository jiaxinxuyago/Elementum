#!/usr/bin/env python3
"""Phase 2A · build axes.json from axes_def.py: members from work/1b, every count_source line found again in the code,
and the NEW_AXIS check run for every axis (a folder in the station, or a name in REA_01)."""
import json, os, re, sys, itertools
HERE = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.dirname(HERE); sys.path.insert(0, HERE)
from axes_def import AXES, ALIASES
ROOT = '/home/user/elementum/'; SRC = ROOT + 'Elementum_App/src/'; ST = ROOT + 'Reading/Database/templates/by_axis/json/'
B1 = os.path.join(BASE, '..', '..', '1b') + '/'
REA01 = open(ROOT + 'Reading/Documents/REA_01_Archetype_System.md').read().split('\n')
A1 = {a['id']: a for a in json.load(open(B1 + 'axes_existing.json'))['axes']}
for a in json.load(open(B1 + 'axes_existing.json'))['form_and_alternate_sets']: A1.setdefault(a['id'], {**a, 'count': len(a['members'])})
F = json.load(open(BASE + '/facts.json'))
# how REA_01 names an axis whose id it does not spell
REA_AS = {'REMEDY': r'Channel · Refill', 'GOD_POSITION': r'×70 cells', 'TG_PAIRING': r'TG·PATTERN', 'BAND': r'STEM·BAND', 'PAIRING_RULE': r'TG·PATTERN'}
def rea01_line(aid):
    pats = [re.escape(aid), re.escape(aid.replace('_', '·'))] if aid not in REA_AS else [REA_AS[aid]]
    for n, l in enumerate(REA01, 1):
        if n < 13: continue  # the axis sections start at "The compound, axis by axis"
        for p in pats:
            if re.search(r'(?<![A-Za-z_·])' + p + r'(?![A-Za-z_·])', l): return n
    return None
def find_line(path, const):
    if not path or not const: return None
    try: lines = open(SRC + path, encoding='utf8').read().split('\n')
    except FileNotFoundError: return None
    c = re.escape(const)
    for pat in (rf'^\s*(export\s+)?(const|let|var|function|async function)\s+{c}\b', rf'^\s*(export\s+)?(const|let)\s+\[?[^=]*\b{c}\b', rf'\b{c}\b\s*[:=(]', rf'\b{c}\b'):
        for n, l in enumerate(lines, 1):
            if re.search(pat, l): return n
    return None
def default_special(kind):
    return {'computed': 'Keyed by an outcome the engine works out.', 'calendar': 'Keyed by a calendar sign, not by the chart.', 'pair': 'Its home is two charts at once.'}.get(kind)
by_id = {a['id']: a for a in AXES}
CLAIMED = {a['folder']: a['id'] for a in AXES if a.get('folder') and a['id'] != a.get('folder') and a['id'] in ('GOD_POSITION', 'TG_PAIRING')}
SPECIAL_DISPLAY = {'STEM_BAND': 'STEM·BAND', 'ELEMENT_GOD': 'ELEMENT·GOD', 'ELEMENT_PAIR': 'ELEMENT·PAIR', 'GOD_POSITION': 'GOD·POSITION', 'STEM_MONTH': 'STEM·MONTH', 'STEM_BAND_PATTERN': 'STEM·BAND·PATTERN', 'STEM_ELEMENT': 'STEM·ELEMENT', 'ELEMENT_POLARITY': 'ELEMENT·POLARITY'}
def disp(aid):
    # the id with a dot between the parts of a compound: an id that splits wholly into other axis ids is shown part by part
    if aid in SPECIAL_DISPLAY: return SPECIAL_DISPLAY[aid]
    if not by_id[aid].get('of'): return aid
    toks = aid.split('_'); segs = []; i = 0
    while i < len(toks):
        for j in range(len(toks), i, -1):
            cand = '_'.join(toks[i:j])
            if cand in by_id and cand != aid: segs.append(cand); i = j; break
        else: return aid
    return '·'.join(disp(x) for x in segs) if len(segs) > 1 else aid
out = []; moved = []; report = []
for a in AXES:
    aid = a['id']; one = A1.get(aid, {}); status = a.get('status', 'live')
    members = a.get('members', one.get('members')); rule = a.get('members_rule')
    if members is not None and len(members) and str(members[-1]).startswith('…'): rule = rule or one.get('note') or 'see count_source'; members = None
    names = a.get('member_names')
    if members and all(isinstance(m, str) and '=' in m for m in members) and not names:
        names = {m.split('=', 1)[0]: m.split('=', 1)[1] for m in members}; members = [m.split('=', 1)[0] for m in members]
    of = a.get('of')
    if members is None and of and not a.get('unreachable'):
        parts = [by_id[p].get('members', A1.get(p, {}).get('members')) for p in of]
        if all(parts):
            prod = ['_'.join(map(str, t)) for t in itertools.product(*parts)]
            if len(prod) == a['count']: members = prod
    row = {'id': aid, 'display': disp(aid), 'name': a['name'], 'kind': a['kind'], 'count': a['count']}
    if members is not None and len(members) > 30:
        rule = rule or f'{len(members)} members: ' + ' × '.join(of or [aid]); row['members_rule'] = rule; row['members_sample'] = members[:3] + [members[-1]]
    elif members is not None: row['members'] = members
    else: row['members_rule'] = rule or (' × '.join(of) + (', less the cells cut' if a.get('unreachable') else '') if of else 'see count_source')
    if names: row['member_names'] = names
    if a.get('aliases'): row['aliases'] = a['aliases']
    if a.get('alias_of'): row['alias_of'] = a['alias_of']
    row['of'] = of or []; row['unreachable'] = a.get('unreachable') or None
    row['basis'] = a['basis']
    # count_source: the line is found again in the file. The line work/1b gave is kept only when the constant still sits there
    line = find_line(a.get('path'), a.get('const')); was = one.get('line')
    if a.get('path'):
        cs = f"src/{a['path']} · {a['const']}" + (f":{line}" if line else '')
        if was and line and was != line and one.get('proof', '').endswith(a['const'] or '~'): moved.append((aid, was, line))
    else: cs = 'no constant: ' + (rule or a.get('note') or 'the station folder')
    extra = []
    if one.get('note') and aid in A1 and a['kind'] not in ('form', 'alternate'): extra.append(one['note'])
    if a.get('engine'): extra.append('Engine: ' + a['engine'])
    row['count_source'] = cs + ('. ' + '. '.join(x.rstrip('.') for x in extra) if extra else '')
    folder = a.get('folder'); has_folder = bool(folder) and os.path.isdir(ST + folder)
    own_folder = os.path.isdir(ST + aid) and aid not in CLAIMED
    row['station_folder'] = folder if has_folder else (aid if own_folder else None)
    row['status'] = status
    rl = rea01_line(aid) if not a.get('alias_of') else rea01_line(a['alias_of']) or rea01_line(aid)
    flags = []; notes = {}
    is_axis = a['kind'] not in ('form', 'alternate') and aid not in ('NONE',) and status != 'obsolete'
    in_station = has_folder or own_folder
    if is_axis and not in_station and not rl:
        flags.append('NEW_AXIS'); notes['NEW_AXIS'] = 'No folder in the station and no name in REA_01. ' + ('It must be created as a home for content.' if a['kind'] in ('primitive', 'compound', 'calendar', 'pair') else 'It is a computed set that content is keyed by.')
    sp = a.get('special') or (default_special(a['kind']) if is_axis else None)
    if sp and status != 'obsolete': flags.append('SPECIAL_FAMILY'); notes['SPECIAL_FAMILY'] = sp
    if a.get('unproven'): flags.append('COUNT_UNPROVEN'); notes['COUNT_UNPROVEN'] = a['unproven']
    if a.get('changed'): flags.append('AXIS_CHANGED'); notes['AXIS_CHANGED'] = a['changed']
    row['flags'] = flags; row['flag_note'] = notes
    row['new_axis_check'] = {'station_folder': row['station_folder'], 'rea01_line': rl}
    if a.get('note'): row['note'] = a['note']
    out.append(row)
    report.append((aid, a['kind'], a['count'], status, ','.join(flags)))
json.dump({'axes': out, 'aliases': ALIASES}, open(BASE + '/axes.json', 'w'), ensure_ascii=False, indent=2)
json.dump({'lines_moved_since_1b': moved}, open(BASE + '/scripts/axes_lines.json', 'w'), ensure_ascii=False)
import collections
print('axes', len(out), 'by kind', dict(collections.Counter(r[1] for r in report)), 'by status', dict(collections.Counter(r[3] for r in report)))
print('flags', dict(collections.Counter(f for r in out for f in r['flags'])))
print('lines moved', moved)
print('no line found:', [r['id'] for r in out if 'src/' in r['count_source'] and not re.search(r':\d+', r['count_source'])])
print('NOT new (folder or REA_01):', [(r['id'], r['new_axis_check']['station_folder'], r['new_axis_check']['rea01_line']) for r in out if r['status'] != 'obsolete' and r['kind'] not in ('form', 'alternate') and 'NEW_AXIS' not in r['flags']])
