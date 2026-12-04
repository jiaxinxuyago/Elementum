"""Check 5: the rules of work/2/validate.py that tools/datamap/load.mjs does not hold, tried on the source with the four files only.
Shows which could be held by the permanent gate without the decisions file."""
from common import *
RANK = {'free': 0, 'seeker': 1, 'advisor': 2}
# 1 compound arithmetic
n = 0; bad = []; noword = []
for a in A:
    if len(a['of']) >= 2 and all(p in AX for p in a['of']):
        prod = 1
        for p in a['of']: prod *= AX[p]['count']
        if a['count'] < prod:
            n += 1; m = re.search(r'(\d+) cut', a.get('unreachable') or '')
            if not m: noword.append(a['id'])
            elif prod - int(m.group(1)) != a['count']: bad.append((a['id'], prod, m.group(1), a['count']))
print(f'1. compound under the product: {n}. With "N cut" named: {n - len(noword)}, arithmetic wrong: {bad}. No "N cut" (counted by the engine): {noword}')
# 8 locked_for under from
x = [(p['id'], f['field'], f['from'], f['locked_for']) for p in P for f in p['fields'] for t in f['locked_for'] if RANK[t] >= RANK[f['from']]]
print(f'8. locked_for at or above from: {len(x)}: {x}')
# 9 binding flags exactly the flags of the variable less AXIS_CHANGED
y = [(p['id'], f['field'], e['var'], e['flags'], VAR[e['var']]['flags']) for p in P for f in p['fields'] for e in f['vars'] if e.get('flags') != [q for q in VAR[e['var']]['flags'] if q != 'AXIS_CHANGED']]
print(f'9. bindings whose flags are not exactly those of the variable (less AXIS_CHANGED): {len(y)}'); [print('    ', r) for r in y[:6]]
# 2 to_write gap
z = [v['id'] for v in V if v['status'] == 'live' and v['type'] not in ('metric', 'derived') and not v.get('per') and v['forms'] * v['alternates'] == 1 and v['units'] < v['count'] and v.get('to_write') is None and v['axis'] not in ('JIAZI', 'WORLD_YEAR')]
print(f'2. live variable with fewer units than its count and no to_write: {len(z)}: {z[:8]}')
# source shared
src = collections.defaultdict(list)
for v in V:
    s = v['source']; src[(s.get('kind'), s.get('path'), json.dumps(s.get('key'), ensure_ascii=False))].append(v['id'])
print(f"5. sources shared by two variables: {sum(1 for k, i in src.items() if len(i) > 1)} (the decisions file says why for each)")
