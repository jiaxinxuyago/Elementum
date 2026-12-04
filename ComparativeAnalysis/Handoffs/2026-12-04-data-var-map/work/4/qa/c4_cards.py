#!/usr/bin/env python3
# Check 4: every axis card against the source (axes.json, variables.json, obsolete.json).
# Parses the generated markdown. Does not import the builder's code.
import json, os, re, sys, glob
R = '/home/user/elementum'
DM = f'{R}/Reading/Database/datamap'
BA = f'{R}/Reading/Database/templates/by_axis/json'
BM = f'{R}/Reading/Database/templates/by_axis/md'
axes = json.load(open(f'{DM}/axes.json'))['axes']
vj = json.load(open(f'{DM}/variables.json'))
variables = vj['variables']; keys = vj['keys']
obsolete = json.load(open(f'{DM}/obsolete.json'))['obsolete']
AX = {a['id']: a for a in axes}; VAR = {v['id']: v for v in variables}
OBS_IDS = {o['id'] for o in obsolete}
TIER_DIR = {'to_write': '1_TO_WRITE', 'to_home': '2_TO_HOME', 'part_only': '3_PART_ONLY'}
MARK = {'to_write': 'NEW AXIS, CONTENT TO WRITE', 'to_home': 'NEW AXIS, WRITTEN, NEEDS A HOME', 'part_only': 'NEW AXIS, A PART OR A SET'}
bad = []
def B(*a): bad.append(a)
def esc(s): return re.sub(r'\s*\n\s*', ' ', str('' if s is None else s).replace('|', '\\|'))
def num(n): return f'{n:,}'
def cells(line):
    parts = re.split(r'(?<!\\)\|', line.strip())
    return [p.strip() for p in parts[1:-1]]
def ticks(s): return re.findall(r'`([^`]*)`', s)

HEAD = re.compile(r'^(#{1,3}) (AXIS|NEW AXIS, CONTENT TO WRITE|NEW AXIS, WRITTEN, NEEDS A HOME|NEW AXIS, A PART OR A SET|OBSOLETE AXIS) · (.+?) × ([\d,]+): (.*)$')
def parse(path):
    """-> list of sections {axis heading fields, record{}, tables{mode: [rows]}, counts{mode: n}} and folder-level tables"""
    secs = []; cur = None; mode = None; folder = {'held': [], 'guests': [], 'otherobs': [], 'keys': [], 'counts': {}}
    hdr = None
    for line in open(path, encoding='utf8').read().split('\n'):
        m = HEAD.match(line)
        if m:
            cur = {'level': len(m.group(1)), 'mark': m.group(2), 'display': m.group(3), 'count': m.group(4), 'name': m.group(5), 'record': {}, 'tables': {}, 'counts': {}, 'text': []}
            secs.append(cur); mode = 'record'; hdr = None; continue
        if line.startswith('#'):
            t = line.lstrip('#').strip(); hdr = None
            mm = re.match(r'^(.*?) \((\d[\d,]*)\)$', t)
            title, n = (mm.group(1), int(mm.group(2).replace(',', ''))) if mm else (t, None)
            if title == 'Still to write': mode = 'wait'
            elif title == 'Variables homed here': mode = 'vars'
            elif title == 'Written again for each member of this class': mode = 'per'
            elif title == 'New since the Beta 1 design': mode = 'new'
            elif title == 'Obsolete here': mode = 'obs'
            elif title == 'Classes held inside this folder': mode = 'held'; cur = None
            elif title.startswith("Other classes with content in this folder's files"): mode = 'guests'; cur = None
            elif title.startswith("Obsolete rows of other classes in this folder's files"): mode = 'otherobs'; cur = None
            elif title.startswith("Keys in this folder's files"): mode = 'keys'; cur = None
            elif title in ('Earlier note', 'Where this card goes next', 'Retired sets'): mode = 'tail'; cur = None
            elif title in ('Text', 'Metrics', 'Icons', 'Pictures', 'Derived facts') and mode == 'vars':
                cur['counts'].setdefault('groups', []).append((title, n)); continue
            else: B('UNKNOWN HEADING', path, line)
            if mode in ('wait', 'vars', 'per', 'new', 'obs') and cur is not None: cur['counts'][mode] = n
            elif mode in ('held', 'guests', 'otherobs', 'keys'): folder['counts'][mode] = n
            continue
        if line.startswith('|'):
            c = cells(line)
            if all(re.fullmatch(r'-+', x) for x in c): continue
            if hdr is None: hdr = c; continue
            if mode == 'record' and cur is not None: cur['record'][c[0]] = c[1]
            elif mode in ('held', 'guests', 'otherobs', 'keys'): folder[mode].append(dict(zip(hdr, c)))
            elif cur is not None: cur['tables'].setdefault(mode, []).append(dict(zip(hdr, c)))
        else:
            if line.strip() == '': hdr = hdr  # a table ends at a blank line
            if not line.startswith('|') and line.strip() and not line.startswith('>'):
                hdr = None
                if cur is not None:
                    cur['text'].append((mode, line))
                    if mode == 'new' and line.startswith('- ['): cur['tables'].setdefault('new', []).append(line)
            if line.strip() == '': hdr = None
    return secs, folder

def written_cell(v):
    if v['type'] == 'metric': return 'computed'
    if v['type'] == 'derived': return 'worked out'
    if v.get('per'): return f"{num(v['written'])} over {num(v['per_written'])} year sign{'' if v['per_written'] == 1 else 's'}"
    return num(v['written'])
def missing_cell(v):
    if v.get('per'): return f"one sign a year ({v['per_written']} of {v['per_count']} written)"
    if v['type'] in ('metric', 'derived'): return ''
    return num(max(0, v['units'] - v['written']))
def pages_cell(v):
    p = v.get('pages') or []
    if not p: return f"no page (surface: {v['surface']})" if v.get('surface') else 'no page'
    return ', '.join(p[:6]) + (f' and {len(p)-6} more' if len(p) > 6 else '')

seen_vars = {}   # id -> [(card, axis)]
seen_axes = {}
per_seen = {}
def check_section(path, s, expect_axis=None):
    disp = s['display']
    a = next((x for x in axes if x['display'] == disp), None)
    if not a: B('NO AXIS WITH DISPLAY', path, disp); return None
    rel = os.path.relpath(path, BA)
    seen_axes.setdefault(a['id'], []).append(rel)
    rec = s['record']
    if s['count'] != num(a['count']): B('HEAD COUNT', rel, a['id'], s['count'], a['count'])
    if s['name'] != a['name']: B('HEAD NAME', rel, a['id'])
    if rec.get('Count') != num(a['count']): B('COUNT', rel, a['id'], rec.get('Count'), a['count'])
    if rec.get('Kind') != a['kind']: B('KIND', rel, a['id'], rec.get('Kind'), a['kind'])
    if rec.get('Name') != esc(a['name']): B('NAME', rel, a['id'])
    if rec.get('Axis') != f"`{a['id']}`, shown as {a['display']}": B('AXIS ROW', rel, a['id'], rec.get('Axis'))
    if rec.get('Status') != a['status']: B('STATUS', rel, a['id'], rec.get('Status'), a['status'])
    if rec.get('Basis') != esc(a['basis']): B('BASIS', rel, a['id'])
    if rec.get('Proof of the count') != esc(a['count_source']): B('PROOF', rel, a['id'])
    # members
    mc = rec.get('Members', '')
    if isinstance(a.get('members'), list):
        names = a.get('member_names') or {}
        exp = ', '.join(f"`{m}`" + (f" {esc(names[m])}" if names.get(m) else '') for m in a['members'])
        if mc != exp: B('MEMBERS', rel, a['id'], mc[:80], exp[:80])
        if len(a['members']) != a['count']: B('SOURCE: members list length is not the count (card repeats it)', rel, a['id'], len(a['members']), a['count'])
    else:
        rule = esc(a.get('members_rule') or '')
        if not rule: B('NO MEMBERS AND NO RULE', rel, a['id'])
        if not mc.startswith(rule): B('MEMBERS RULE', rel, a['id'], mc[:80])
        samp = a.get('members_sample') or []
        if samp and mc != rule + '. Samples: ' + ', '.join(f'`{m}`' for m in samp): B('MEMBERS SAMPLE', rel, a['id'])
    # made of
    if a.get('of'):
        exp = ', '.join(f"`{p}`" + (f" × {AX[p]['count']}" if p in AX else '') for p in a['of'])
        if rec.get('Made of') != exp: B('MADE OF', rel, a['id'], rec.get('Made of'), exp)
    elif 'Made of' in rec: B('MADE OF present with no parts', rel, a['id'])
    if a.get('unreachable') and rec.get('Cells cut') != esc(a['unreachable']): B('CELLS CUT', rel, a['id'])
    # flags
    fl = a.get('flags') or []
    fc = rec.get('Flags', '')
    if not fl:
        if fc != 'none': B('FLAGS', rel, a['id'], fc)
    else:
        exp = '<br>'.join(f"`{f}`: {esc((a.get('flag_note') or {}).get(f, ''))}" for f in fl)
        if fc != exp: B('FLAGS', rel, a['id'], fc[:100], exp[:100])
    # tier
    if 'NEW_AXIS' in fl:
        t = a.get('new_axis_tier')
        if not rec.get('New axis tier', '').startswith(f'{t}: '): B('TIER', rel, a['id'], rec.get('New axis tier'), t)
        if s['mark'] != MARK[t]: B('MARK', rel, a['id'], s['mark'])
    else:
        if 'New axis tier' in rec: B('TIER on a non-new axis', rel, a['id'])
        if s['mark'] != ('OBSOLETE AXIS' if a['status'] == 'obsolete' else 'AXIS'): B('MARK', rel, a['id'], s['mark'])
    exp_folder = f"`by_axis/json/{a['station_folder']}/`" if a.get('station_folder') else 'none yet'
    if rec.get('Station folder') != exp_folder: B('STATION FOLDER', rel, a['id'], rec.get('Station folder'))
    part = (a.get('used_by') or {}).get('part_of') or []
    if part and rec.get('Part of') != ', '.join(f'`{p}`' for p in part): B('PART OF', rel, a['id'])
    if a.get('note') and rec.get('Note') != esc(a['note']): B('NOTE', rel, a['id'])
    # variables homed here
    mine = [v for v in variables if v['axis'] == a['id']]
    rows = s['tables'].get('vars', [])
    if s['counts'].get('vars') != len(mine): B('VARS COUNT IN HEADING', rel, a['id'], s['counts'].get('vars'), len(mine))
    if len(rows) != len(mine): B('VARS ROWS', rel, a['id'], len(rows), len(mine))
    gsum = sum(n for _, n in s['counts'].get('groups', []))
    if gsum != len(mine): B('GROUP COUNTS', rel, a['id'], gsum, len(mine))
    for r in rows:
        m = re.match(r'^\[`(.+?)`\]\((.+?)\)$', r['Variable'])
        if not m: B('VAR CELL', rel, r['Variable']); continue
        vid, link = m.group(1), m.group(2)
        seen_vars.setdefault(vid, []).append((rel, a['id']))
        v = VAR.get(vid)
        if not v: B('UNKNOWN VARIABLE ON CARD', rel, vid, '(obsolete id)' if vid in OBS_IDS else ''); continue
        if v['axis'] != a['id']: B('VARIABLE ON THE WRONG AXIS', rel, vid, v['axis'], a['id'])
        if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(path), link))): B('VAR LINK DEAD', rel, vid, link)
        exp = {'Name': esc(v['name']), 'Type': v['type'], 'Axis and count': esc(v['shown_as']), 'Forms': str(v['forms']), 'Alternates': str(v['alternates']), 'Units': num(v['units']),
               'Written': written_cell(v), 'Missing': missing_cell(v), 'Status': v['status'], 'Pages that draw it': esc(pages_cell(v))}
        for k, e in exp.items():
            if r.get(k) != e: B('VAR FIELD', rel, vid, k, r.get(k), e)
        if 'to_write' in v and f"({v['to_write']} to write)" not in r['Axis and count']: B('TO_WRITE NOT SHOWN', rel, vid)
        if v.get('per') and 'each year sign' not in r['Axis and count']: B('PER NOT SHOWN', rel, vid)
        # where it lives: the source path must be named
        sp = (v.get('source') or {}).get('path') or ''
        if sp and sp not in r['Lives today'].replace('\\|', '|') and not sp.startswith('(not in the station)'): B('LIVES TODAY lacks the source path', rel, vid, sp, r['Lives today'][:80])
    # still to write
    wait = [v for v in mine if v['status'] in ('planned', 'partial')]
    wr = s['tables'].get('wait', [])
    if len(wr) != len(wait) or (wait and s['counts'].get('wait') != len(wait)): B('STILL TO WRITE', rel, a['id'], len(wr), len(wait))
    for r in wr:
        vid = re.match(r'^\[`(.+?)`\]', r['Variable']).group(1); v = VAR.get(vid)
        if not v or v not in wait: B('WAIT ROW', rel, vid); continue
        for k, e in {'Status': v['status'], 'Units': num(v['units']), 'Written': written_cell(v), 'Missing': missing_cell(v)}.items():
            if r.get(k) != e: B('WAIT FIELD', rel, vid, k, r.get(k), e)
    # per
    per = [v for v in variables if v.get('per') == a['id']]
    pr = s['tables'].get('per', [])
    if len(pr) != len(per): B('PER TABLE', rel, a['id'], len(pr), len(per))
    for r in pr:
        vid = re.match(r'^\[`(.+?)`\]', r['Variable']).group(1); v = VAR.get(vid)
        per_seen.setdefault(vid, []).append(rel)
        if not v: B('PER ROW', rel, vid); continue
        for k, e in {'Axis and count': esc(v['shown_as']), 'Units a sign': num(v['units']), 'Written': num(v['written']), 'Signs written': ', '.join(v.get('per_signs_written') or []), 'Status': v['status']}.items():
            if r.get(k) != e: B('PER FIELD', rel, vid, k, r.get(k), e)
    # obsolete here
    obs = [o for o in obsolete if o.get('axis') == a['id']]
    orows = s['tables'].get('obs', [])
    if len(orows) != len(obs) or s['counts'].get('obs') != len(obs): B('OBSOLETE HERE', rel, a['id'], len(orows), len(obs), s['counts'].get('obs'))
    for r, o in zip(orows, obs):
        if r['Id'] != f"`{o['id']}`" or r['Status'] != o['status'] or r['Lives in'] != esc(o['lives_in']): B('OBS ROW', rel, o['id'])
    # new since: every listed id is a variable of this axis
    for line in s['tables'].get('new', []):
        vid = re.match(r'^- \[`(.+?)`\]', line).group(1)
        if vid not in VAR or VAR[vid]['axis'] != a['id']: B('NEW SINCE ROW', rel, vid)
    if s['counts'].get('new') != len(s['tables'].get('new', [])): B('NEW SINCE COUNT', rel, a['id'])
    return a

# --- the 13 folder cards
folders = sorted({a['station_folder'] for a in axes if a.get('station_folder')})
on_disk_folders = sorted(d for d in os.listdir(BA) if os.path.isdir(f'{BA}/{d}') and not d.startswith('_'))
print('station folders in the map', len(folders), 'on disk', len(on_disk_folders), 'same', folders == on_disk_folders)
ncards = 0
from collections import Counter as _C
TOT = _C()
for f in folders:
    p = f'{BA}/{f}/README.md'
    if not os.path.exists(p): B('NO FOLDER CARD', f); continue
    ncards += 1
    secs, fold = parse(p)
    got = [check_section(p, s) for s in secs]
    ids = [a['id'] for a in got if a]
    exp = [a['id'] for a in axes if a.get('station_folder') == f]
    if sorted(ids) != sorted(exp): B('FOLDER CARD AXES', f, ids, exp)
    if secs and secs[0]['level'] != 1: B('FIRST SECTION LEVEL', f)
    # held table
    if len(fold['held']) != len(exp) - 1: B('HELD TABLE', f, len(fold['held']), len(exp) - 1)
    for r in fold['held']:
        aid = ticks(r['Axis'])[0]
        if r['Count'] != num(AX[aid]['count']): B('HELD COUNT', f, aid, r['Count'])
        if int(r['Variables']) != sum(1 for v in variables if v['axis'] == aid): B('HELD VARS', f, aid)
    # guests: variables of another axis whose station source is in this folder
    def homes(v):
        out = []
        for s_ in (v.get('source') or {}, (v.get('source') or {}).get('twin') or {}):
            if s_.get('kind') == 'station' and (s_.get('path') or '').startswith(f + '/'): out.append(s_)
        return out
    expg = [v for v in variables if v['axis'] not in exp and homes(v)]
    if len(fold['guests']) != len(expg): B('GUESTS', f, len(fold['guests']), len(expg))
    for r in fold['guests']:
        vid = re.match(r'^\[`(.+?)`\]', r['Variable']).group(1); v = VAR.get(vid)
        if not v: B('GUEST UNKNOWN', f, vid); continue
        for k, e in {'Type': v['type'], 'Axis and count': esc(v['shown_as']), 'Units': num(v['units']), 'Written': written_cell(v), 'Missing': missing_cell(v), 'Status': v['status']}.items():
            if r.get(k) != e: B('GUEST FIELD', f, vid, k, r.get(k), e)
    # re-check: every row of the source with a home in this folder is named on this card
    def lives(text):
        m = re.match(r'^([A-Z_]+)/', text or ''); return m.group(1) if m else None
    obs_here = [o for o in obsolete if lives(o.get('lives_in')) == f]
    own = [o for o in obs_here if o.get('axis') in exp]; other = [o for o in obs_here if o.get('axis') not in exp]
    if len(fold['otherobs']) != len(other) or (other and fold['counts'].get('otherobs') != len(other)): B('OTHER OBSOLETE ROWS', f, len(fold['otherobs']), len(other))
    for r, o in zip(fold['otherobs'], other):
        if r['Id'] != f"`{o['id']}`" or r['Status'] != o['status'] or r['Lives in'] != esc(o['lives_in']) or r['Units'] != ('' if o['units'] is None else num(o['units'])): B('OTHER OBS ROW', f, o['id'])
    card_text = open(p, encoding='utf8').read()
    for o in obs_here:
        if f"| `{o['id']}` |" not in card_text: B('OBSOLETE ROW WITH A HOME HERE IS NOT ON THE CARD', f, o['id'])
    keys_here = [k for k in keys if lives(k.get('station_path')) == f]
    if len(fold['keys']) != len(keys_here): B('KEYS', f, len(fold['keys']), len(keys_here))
    for r, k in zip(fold['keys'], keys_here):
        if r['Key'] != f"`{k['id']}`" or r['Axis'] != f"`{k['axis']}`" or str(r['Files']) != str(k['files']): B('KEY ROW', f, k['id'])
    for v in variables:
        if homes(v) and f"[`{v['id']}`]" not in card_text: B('VARIABLE WITH A HOME HERE IS NOT ON THE CARD', f, v['id'])
    TOT['obs'] += len(obs_here); TOT['keys'] += len(keys_here); TOT['vars'] += sum(1 for v in variables if homes(v))
    if open(p, 'rb').read() != open(f'{BM}/{f}/README.md', 'rb').read(): B('MD VIEW CARD DIFFERS', f)
print('folder cards', ncards, '| rows of the source with a home in a station folder: variables', TOT['vars'], 'obsolete', TOT['obs'], 'keys', TOT['keys'])
# --- the new axis cards
new_no_folder = [a for a in axes if 'NEW_AXIS' in a['flags'] and not a.get('station_folder')]
found = sorted(glob.glob(f'{BA}/_NEW_AXES/*/*/README.md'))
print('new axes with no folder in the map', len(new_no_folder), 'cards on disk', len(found))
exp_paths = sorted(f"{BA}/_NEW_AXES/{TIER_DIR[a['new_axis_tier']]}/{a['id']}/README.md" for a in new_no_folder)
if exp_paths != found: B('NEW AXIS CARD PATHS', set(exp_paths) ^ set(found))
from collections import Counter
print('by tier', Counter(os.path.basename(os.path.dirname(os.path.dirname(p))) for p in found))
for p in found:
    secs, fold = parse(p)
    if len(secs) != 1: B('NEW CARD SECTIONS', p, len(secs)); continue
    a = check_section(p, secs[0])
    if a and a['id'] != os.path.basename(os.path.dirname(p)): B('NEW CARD IN WRONG FOLDER', p, a['id'])
    other = os.listdir(os.path.dirname(p))
    if other != ['README.md']: B('NEW AXIS FOLDER HOLDS MORE', p, other)
    if open(p, 'rb').read() != open(p.replace(BA, BM), 'rb').read(): B('MD VIEW CARD DIFFERS', p)
# --- across all cards
print('axis sections seen', len(seen_axes), 'of', len(axes), '(axes with a card expected:', sum(1 for a in axes if a.get('station_folder') or 'NEW_AXIS' in a['flags']), ')')
for k, l in seen_axes.items():
    if len(l) != 1: B('AXIS ON MORE THAN ONE CARD', k, l)
for a in axes:
    if (a.get('station_folder') or 'NEW_AXIS' in a['flags']) and a['id'] not in seen_axes: B('AXIS HAS NO CARD', a['id'])
miss = [v['id'] for v in variables if v['id'] not in seen_vars]
print('variables', len(variables), 'seen on a card', len(seen_vars), 'not on any card', len(miss))
for vid in miss: print('   not on a card:', vid, '| axis', VAR[vid]['axis'], '|', VAR[vid]['type'], VAR[vid]['status'])
for k, l in seen_vars.items():
    if len(l) != 1: B('VARIABLE LISTED MORE THAN ONCE', k, l)
    if k in OBS_IDS: B('OBSOLETE ID LISTED AS LIVE', k, l)
for v in variables:
    if v.get('per') and len(per_seen.get(v['id'], [])) != 1: B('PER VARIABLE NOT ONCE ON THE CARD OF ITS YEAR CLASS', v['id'], per_seen.get(v['id']))
# ruling 55
for aid, f in [('ELEMENT_GOD_DIRECTION', 'ELEMENT_GOD'), ('ELEMENT_PAIR_CARRY_STATE', 'ELEMENT_PAIR'), ('GOD_DOMAIN_PERIOD_SIDE', 'GOD'), ('GOD_POSITION_DOMAIN', 'POSITION'), ('TG_PAIRING_DOMAIN', 'TG_PATTERN')]:
    print('ruling 55:', aid, AX[aid]['count'], 'card in', seen_axes.get(aid), 'tier', AX[aid].get('new_axis_tier'), 'vars', sum(1 for v in variables if v['axis'] == aid))
    if seen_axes.get(aid) != [f'{f}/README.md']: B('RULING 55 CARD', aid, seen_axes.get(aid))
# station keys of each folder against what its card names
print('--- station keys of a folder that its card does not name')
order = json.load(open(f'{BA}/_ORDER.json'))
for f in folders:
    card = open(f'{BA}/{f}/README.md', encoding='utf8').read() if os.path.exists(f'{BA}/{f}/README.md') else ''
    ks = Counter()
    for fn in glob.glob(f'{BA}/{f}/*.json'):
        t = json.load(open(fn, encoding='utf8'))
        for k in (t.get('candidates') or {}):
            if k != '__ore': ks[k] += 1
    if f == 'TEMPLATED': 
        files = sorted(os.path.basename(x)[:-5] for x in glob.glob(f'{BA}/{f}/*.json'))
        unnamed = [x for x in files if f'TEMPLATED/{x}.json' not in card]
        print(f'  {f}: {len(files)} files, not named on the card: {len(unnamed)} {unnamed}')
        continue
    unnamed = [k for k in ks if f'candidates.{k}' not in card and f'key `{k}`' not in card]
    kk = [k['id'] for k in keys]
    print(f'  {f}: {len(ks)} keys in its files, not named on the card: {unnamed}', '(map keys: ' + ', '.join(x for x in kk if x.split('.')[0] == f) + ')' if unnamed else '')
print('BAD', len(bad))
for b in bad[:60]: print('  ', b)
