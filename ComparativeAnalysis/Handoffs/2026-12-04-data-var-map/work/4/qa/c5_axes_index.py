#!/usr/bin/env python3
# Check 5: _AXES.md. All 133 axes, each once, in taxonomy order, every link resolves, the six state counts add up.
import json, os, re
from collections import Counter
R = '/home/user/elementum'
BA = f'{R}/Reading/Database/templates/by_axis/json'
axes = json.load(open(f'{R}/Reading/Database/datamap/axes.json'))['axes']; AX = {a['id']: a for a in axes}
variables = json.load(open(f'{R}/Reading/Database/datamap/variables.json'))['variables']
t = open(f'{BA}/_AXES.md', encoding='utf8').read()
print('md view identical:', t == open(f'{BA.replace("/json", "/md")}/_AXES.md', encoding='utf8').read())
def cells(line): return [p.strip() for p in re.split(r'(?<!\\)\|', line.strip())[1:-1]]
secs = {}; cur = None
for line in t.split('\n'):
    if line.startswith('#'): cur = line; secs[cur] = []
    elif line.startswith('|') and cur is not None: secs[cur].append(cells(line))
    elif cur is None and line.startswith('|'): secs.setdefault('TOP', []).append(cells(line))
for k, v in secs.items(): print(len(v), k[:80])
# state table: it sits before the first numbered heading, under the title
top = secs[[k for k in secs if k.startswith('# ')][0]]
states = {r[0]: int(r[2]) for r in top[2:]}
print('state counts', states, 'sum', sum(states.values()), 'axes', len(axes))
new = lambda a: 'NEW_AXIS' in a['flags']
mine = Counter()
for a in axes:
    if a['status'] == 'obsolete': mine['OBSOLETE'] += 1
    elif new(a): mine[{'to_write': 'NEW, to write', 'to_home': 'NEW, to home', 'part_only': 'NEW, part or set'}[a['new_axis_tier']]] += 1
    elif a.get('station_folder'): mine['EXISTS'] += 1
    else: mine['named, no folder'] += 1
print('my recount   ', dict(mine), 'equal:', dict(mine) == states)
print('an obsolete axis that is also NEW or has a folder:', [(a['id'], a['flags'], a.get('station_folder')) for a in axes if a['status'] == 'obsolete' and (new(a) or a.get('station_folder'))])
# section 4: every axis once, in order
s4 = [r for k, v in secs.items() if k.startswith('## 4.') for r in v][2:]
ids = [re.findall(r'`([^`]+)`', r[1])[0] for r in s4]
print('section 4 rows', len(ids), 'in taxonomy order:', ids == [a['id'] for a in axes], 'distinct', len(set(ids)))
bad = []
for r, a in zip(s4, axes):
    if r[0] != str(axes.index(a) + 1): bad.append(('NUMBER', a['id']))
    if r[3] != f"{a['count']:,}": bad.append(('COUNT', a['id'], r[3], a['count']))
    if r[4] != a['kind']: bad.append(('KIND', a['id']))
    if int(r[6]) != sum(1 for v in variables if v['axis'] == a['id']): bad.append(('VARS', a['id'], r[6]))
    exp_flags = ', '.join(f for f in a['flags'] if f != 'NEW_AXIS')
    if r[7] != exp_flags: bad.append(('FLAGS', a['id'], r[7], exp_flags))
    st = r[5]
    exp = 'OBSOLETE' if a['status'] == 'obsolete' else None
    if a['status'] == 'obsolete' and st != 'OBSOLETE': bad.append(('STATE', a['id'], st))
    if new(a) and a['status'] != 'obsolete' and not st.startswith('NEW, '): bad.append(('STATE', a['id'], st))
    if not new(a) and a['status'] != 'obsolete' and a.get('station_folder') and not st.startswith('EXISTS'): bad.append(('STATE', a['id'], st))
    has_card = bool(a.get('station_folder')) or new(a)
    if has_card != (r[8] != 'no card'): bad.append(('CARD CELL', a['id'], r[8]))
# every link resolves
links = re.findall(r'\]\(([^)]+)\)', t)
dead = [l for l in links if not os.path.exists(os.path.normpath(os.path.join(BA, l)))]
print('links', len(links), 'dead', len(dead), dead[:5])
# a link goes to the card that holds that axis
for r, a in zip(s4, axes):
    m = re.search(r'\]\(([^)]+)\)', r[8])
    if m:
        card = open(os.path.join(BA, m.group(1)), encoding='utf8').read()
        if f"| Axis | `{a['id']}`, shown as" not in card: bad.append(('LINK GOES TO A CARD WITHOUT THIS AXIS', a['id'], m.group(1)))
# sections 1 to 3 and 5
for n, tier in (('1', 'to_write'), ('2', 'to_home'), ('3', 'part_only')):
    rows = [r for k, v in secs.items() if k.startswith(f'## {n}.') for r in v][2:]
    exp = [a['id'] for a in axes if new(a) and a['new_axis_tier'] == tier]
    got = [re.findall(r'`([^`]+)`', r[0])[0] for r in rows]
    hd = [k for k in secs if k.startswith(f'## {n}.')][0]
    if got != exp or f'({len(exp)})' not in hd: bad.append(('SECTION', n, len(got), len(exp)))
    print('section', n, len(got), 'rows, expected', len(exp))
    if n == '1':
        for r in rows:
            aid = re.findall(r'`([^`]+)`', r[0])[0]
            wait = [v for v in variables if v['axis'] == aid and v['status'] in ('planned', 'partial')]
            for v in wait:
                s = f"`{v['id']}` ({v['status']}"
                if s not in r[4] or f"{max(0, v['units'] - v['written']):,} of {v['units']:,} units missing" not in r[4]: bad.append(('WHAT WAITS', aid, v['id']))
            if not wait: print('   a to_write axis with nothing planned or partial of its own:', aid, '|', r[4][:120])
obs = [r for k, v in secs.items() if k.startswith('## 5.') for r in v][2:]
print('section 5 rows', len(obs), 'obsolete axes', sum(1 for a in axes if a['status'] == 'obsolete'))
fold = [r for k, v in secs.items() if k.startswith('## 6.') for r in v][2:]
print('section 6 rows', len(fold))
print('BAD', len(bad)); [print('  ', b) for b in bad[:30]]
print(t.split('\n')[4][:400])
