#!/usr/bin/env python3
# Check 6: the by-variable records and _INDEX.md, against the map and against the station.
import json, os, re, subprocess, glob, random
from collections import Counter
R = '/home/user/elementum'
DM = f'{R}/Reading/Database/datamap'
T = f'{R}/Reading/Database/templates'
BV = f'{T}/by_variable'; ST = f'{T}/by_axis/json'
axes = json.load(open(f'{DM}/axes.json'))['axes']; AX = {a['id']: a for a in axes}
variables = json.load(open(f'{DM}/variables.json'))['variables']; VAR = {v['id']: v for v in variables}
obsolete = json.load(open(f'{DM}/obsolete.json'))['obsolete']; OBS = {o['id'] for o in obsolete}
bad = []
def B(*a): bad.append(a)
def esc(s): return re.sub(r'\s*\n\s*', ' ', str('' if s is None else s).replace('|', '\\|'))
head = subprocess.run(['git', '-C', R, 'ls-files', '-z', 'Reading/Database/templates/by_variable/json'], capture_output=True, text=True).stdout.split('\0')[:-1]
pivots = {os.path.basename(p)[:-5] for p in head}
now = {f[:-5] for f in os.listdir(f'{BV}/json')}
recs = sorted(now - pivots)
print('pivots at HEAD', len(pivots), 'json files now', len(now), 'new record files', len(recs), '| md files', len(os.listdir(f'{BV}/md')), 'same names:', now == {f[:-3] for f in os.listdir(f'{BV}/md')})
# which variables have a pivot, by my own rule: a station source (or its twin) that is one registry key of a folder other than TEMPLATED
def reg_key(s):
    if not s or s.get('kind') != 'station': return None
    m = re.match(r'^([A-Z_]+)/', s.get('path') or ''); k = re.match(r'^candidates\.([A-Za-z0-9_]+)$', s.get('key') or '')
    return k.group(1) if m and k and m.group(1) != 'TEMPLATED' else None
with_pivot = {}
for v in variables:
    k = reg_key(v['source']) or reg_key((v['source'] or {}).get('twin'))
    if k: with_pivot[v['id']] = k
print('variables with a pivot', len(with_pivot), 'without', len(variables) - len(with_pivot))
for vid, k in with_pivot.items():
    if k not in pivots: B('VARIABLE POINTS AT A PIVOT THAT IS NOT THERE', vid, k)
# every record: one variable, right name
by_var = {}
for name in recs:
    j = json.load(open(f'{BV}/json/{name}.json', encoding='utf8'))
    vid = j.get('$variable')
    if vid in by_var: B('TWO RECORDS FOR ONE VARIABLE', vid)
    by_var[vid] = (name, j)
    if vid not in VAR: B('RECORD FOR AN UNKNOWN VARIABLE', name, vid, 'OBSOLETE' if vid in OBS else ''); continue
    if vid in OBS: B('RECORD FOR AN OBSOLETE ID', vid)
    if re.sub(r'[^A-Za-z0-9._-]', '_', vid.replace(' · ', '.')) != name: B('RECORD FILE NAME', name, vid)
want = {v['id'] for v in variables if v['id'] not in with_pivot}
print('records', len(by_var), 'variables that need one', len(want), 'missing', len(want - set(by_var)), 'extra', len(set(by_var) - want))
for x in sorted(want - set(by_var)): B('NO RECORD', x)
for x in sorted(set(by_var) - want): B('EXTRA RECORD', x)
# the record repeats the map
KEYS = ['type', 'name', 'axis', 'count', 'shown_as', 'forms', 'alternates', 'units', 'written', 'status', 'flags', 'pages', 'source', 'to_write', 'per', 'per_count', 'per_written']
for vid, (name, j) in by_var.items():
    v = VAR.get(vid)
    if not v: continue
    for k in KEYS:
        if (k in v) != (k in j['map']) or (k in v and v[k] != j['map'][k]): B('RECORD FIELD', vid, k)
    exp_missing = None if (v['type'] in ('metric', 'derived') or v.get('per')) else max(0, v['units'] - v['written'])
    if j['map'].get('missing') != exp_missing: B('RECORD MISSING', vid, j['map'].get('missing'), exp_missing)
# members
shape = Counter(); station_recs = []
stems = {}; gods = {}
for f in glob.glob(f'{ST}/STEM/*.json'): stems[os.path.basename(f)[:-5]] = json.load(open(f, encoding='utf8'))['key']
for f in glob.glob(f'{ST}/GOD/*.json'): gods[os.path.basename(f)[:-5]] = json.load(open(f, encoding='utf8'))['key']
for vid, (name, j) in by_var.items():
    v = VAR.get(vid)
    if not v: continue
    md = open(f'{BV}/md/{name}.md', encoding='utf8').read()
    a = AX.get(v['axis'])
    if v['axis'] == 'NONE':
        shape['no axis'] += 1
        if 'members' in j: B('MEMBERS ON A NO-AXIS RECORD', vid)
        continue
    if not a: B('RECORD AXIS UNKNOWN', vid, v['axis']); continue
    if j['axis']['count'] != a['count']: B('RECORD AXIS COUNT', vid)
    if 'members' in j:
        got = [m['member'] for m in j['members']]
        if isinstance(a.get('members'), list):
            shape['one row a member (list)'] += 1
            if got != [str(x) for x in a['members']]: B('MEMBER ROWS ARE NOT THE AXIS MEMBERS', vid, len(got), len(a['members']))
        else:
            shape['one row a member (from a rule)'] += 1
            if len(got) != a['count'] or len(set(got)) != len(got): B('MEMBER ROWS FROM A RULE: NOT THE COUNT', vid, len(got), a['count'])
        for m in got:
            if f'`{m}`' not in md: B('MEMBER NOT IN THE MD', vid, m); break
    else:
        if isinstance(a.get('members'), list):
            shape['no member rows, members named in a line'] += 1
            line = 'Members: ' + ', '.join(f'`{m}`' for m in a['members']) + '.'
            if line not in md: B('MEMBER LIST NOT IN THE MD', vid)
        else:
            shape['no member rows, the rule'] += 1
            if esc(a.get('members_rule') or '') not in md or not a.get('members_rule'): B('RULE NOT IN THE MD', vid)
    if 'members' in j and any(m.get('lines') for m in j['members']) or 'station_rows' in j: station_recs.append(vid)
print('shapes', dict(shape))
print('records that repeat station text', len(station_recs))
# the repeated text is the station's, exactly. And nothing of the family is left out.
cache = {}
def cand(file):
    if file not in cache: cache[file] = json.load(open(f'{ST}/TEMPLATED/{file}.json', encoding='utf8'))['candidates']
    return cache[file]
def lookup(c, key):
    if isinstance(c.get('units'), dict): return c['units'].get(key)
    cur = c
    for seg in key.split('.'):
        if isinstance(cur, list):
            try: cur = cur[int(seg) - 1]
            except Exception: return None
        elif isinstance(cur, dict) and seg in cur: cur = cur[seg]
        else: return None
    return cur
nlines = 0; claimed = {}
for vid in station_recs:
    name, j = by_var[vid]; v = VAR[vid]
    file = re.match(r'^TEMPLATED/([A-Za-z0-9_]+)\.json$', v['source']['path']).group(1)
    c = cand(file)
    md = open(f'{BV}/md/{name}.md', encoding='utf8').read()
    lines = [l for m in j.get('members', []) for l in m.get('lines', [])] + j.get('station_rows', [])
    for l in lines:
        nlines += 1
        t = lookup(c, l['key'])
        if t is None: B('STATION KEY NOT FOUND', vid, l['key'])
        elif str(t) != l['text']: B('TEXT DIFFERS FROM THE STATION', vid, l['key'])
        if esc(l['text']) not in md: B('TEXT NOT IN THE MD', vid, l['key'])
        claimed.setdefault((file, l['key']), []).append(vid)
    j['_n'] = len(lines)
print('station lines repeated', nlines, '| a line repeated in two records:', sum(1 for k, l in claimed.items() if len(l) > 1))
# station units no record repeats (of files that hold live variables)
for file in sorted({k[0] for k in claimed}):
    c = cand(file)
    if isinstance(c.get('units'), dict):
        left = [k for k in c['units'] if (file, k) not in claimed]
        if left: print(f'   {file}: {len(c["units"])} units, {len(left)} in no record, e.g. {left[:3]}')
# written against the lines listed
print('--- map `written` against the station lines the record lists')
diffs = []
for vid in station_recs:
    name, j = by_var[vid]; v = VAR[vid]
    n = j['_n']; w = v['written']; un = v.get('written_unreachable') or 0
    if n != w and n != w + un: diffs.append((vid, 'lines', n, 'written', w, 'unreachable', un, 'station_units', v.get('station_units'), 'split_of', v.get('split_of')))
print('records whose listed lines are neither `written` nor `written` + `written_unreachable`:', len(diffs))
for d in diffs: print('  ', d)
# member state agrees with lines
for vid in station_recs:
    name, j = by_var[vid]
    for m in j.get('members', []):
        if (m['state'] == 'written') != bool(m.get('lines')): B('MEMBER STATE', vid, m['member'], m['state'])
# _INDEX.md
idx = open(f'{BV}/_INDEX.md', encoding='utf8').read()
rows = re.findall(r'^\| `(.+?)` \|.*\[md\]\((.+?)\) · \[json\]\((.+?)\)', idx, re.M)
ids = [r[0] for r in rows]
c = Counter(ids)
var_rows = [r for r in rows if r[0] in VAR]
print('_INDEX rows with links', len(rows), 'variable rows', len(var_rows), 'distinct', len({r[0] for r in var_rows}), 'variables missing from the index', len(set(VAR) - set(ids)), 'listed twice', [k for k, n in c.items() if n > 1 and k in VAR][:5])
dead = [r for r in rows if not os.path.exists(f'{BV}/{r[1]}') or not os.path.exists(f'{BV}/{r[2]}')]
print('dead links in _INDEX', len(dead), dead[:3])
for r in var_rows:
    vid = r[0]; exp = with_pivot.get(vid) or by_var.get(vid, ('?',))[0]
    if r[1] != f'md/{exp}.md' or r[2] != f'json/{exp}.json': B('INDEX LINK POINTS ELSEWHERE', vid, r[1], exp)
all_links = re.findall(r'\]\(([^)]+)\)', idx)
print('all links in _INDEX', len(all_links), 'dead', sum(1 for l in all_links if not os.path.exists(f'{BV}/{l}')))
# every link in every record md
deadl = 0; nl = 0
for f in glob.glob(f'{BV}/md/*.md'):
    for l in re.findall(r'\]\(((?!http)[^)#]+)\)', open(f, encoding='utf8').read()):
        nl += 1
        if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(f), l))): deadl += 1
print('links inside by_variable/md files', nl, 'dead', deadl)
print('BAD', len(bad))
for b in bad[:50]: print('  ', b)
json.dump(station_recs, open('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa4/station_recs.json', 'w'), ensure_ascii=False)
