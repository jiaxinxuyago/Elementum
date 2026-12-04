"""Check 4: every variable named in the first column of the old REA_03's tables (§3, §4, §5, §6, §8) is a variable of the new map,
an alias, a key, or a row of the obsolete list. Printed by where it went. Reads the archive copy."""
from common import *
old = open(ROOT + '/Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md', encoding='utf-8').read().split('\n')
def sect(start, stop):
    i = next(k for k, l in enumerate(old) if l.startswith(start)); j = next(k for k, l in enumerate(old) if k > i and l.startswith(stop)); return old[i:j]
names = collections.OrderedDict()
for start, stop, tag in (('## §3 ', '## §4 ', '§3'), ('## §4 ', '### §4b', '§4'), ('## §5 ', '## §6 ', '§5'), ('## §6 ', '## §7 ', '§6'), ('## §8 ', '## §9 ', '§8')):
    for l in sect(start, stop):
        if not l.startswith('| ') or l.startswith('| Var') or l.startswith('|---'): continue
        first = l.split('|')[1]
        for m in re.findall(r'`([A-Za-z_][\w.]*)`', first): names.setdefault(m, tag)
hay_var = {v['id']: v for v in V}
def find(n):
    hits = []
    for v in V:
        tail = v['id'].split('.')[-1].split(' · ')[-1]
        if n == v['id'] or n == tail or n in (v.get('aliases') or []) or any(n == a.split('.')[-1] for a in (v.get('aliases') or [])) or v['id'].startswith(n + ' ·') or v['id'] == n: hits.append('variable ' + v['id'])
    for k in VJ['keys']:
        if n == k['id'] or n == k['id'].split('.')[-1]: hits.append('key ' + k['id'])
    for o in O:
        tail = o['id'].split('.')[-1]
        if n == o['id'] or n == tail or o['id'].startswith(n + ' ·') or re.search(r'(?<![\w])' + re.escape(n) + r'(?![\w])', o['id']): hits.append(f"obsolete {o['id']} ({o['status']})")
    if not hits:
        # looser: the name inside a source key, a note or a lives_in
        for v in V:
            blob = json.dumps(v['source'], ensure_ascii=False) + (v.get('notes') or '')
            if re.search(r'(?<![\w])' + re.escape(n) + r'(?![\w])', blob): hits.append('named in the source or notes of ' + v['id'])
        for o in O:
            blob = (o.get('lives_in') or '') + ' ' + (o.get('why') or '') + ' ' + (o.get('replaced_by') or '')
            if re.search(r'(?<![\w])' + re.escape(n) + r'(?![\w])', blob): hits.append('named in the obsolete row ' + o['id'])
    return hits
lost = []; c = collections.Counter()
for n, tag in names.items():
    h = find(n)
    kind = 'variable' if any(x.startswith('variable') for x in h) else 'key' if any(x.startswith('key') for x in h) else 'obsolete' if any(x.startswith('obsolete') for x in h) else 'named only' if h else 'NOT FOUND'
    c[kind] += 1
    if kind in ('NOT FOUND', 'named only'): lost.append((tag, n, h[:2]))
print(f'old variable names in the first column of the tables of §3, §4, §5, §6, §8: {len(names)}'); print('  where they are now:', dict(c))
for x in lost: print('  ', x)
