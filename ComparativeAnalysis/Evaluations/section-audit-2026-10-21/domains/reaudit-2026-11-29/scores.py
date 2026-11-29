# Collects the score tables and finding counts from audit/group-*.md (and cross.md) into scores.json, with means per
# group and per surface, beside the 2026-10-21 means (B 3.01: Domains 3.23, Blueprint 2.68). python3 scores.py
import re, json, glob, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
out = {}; rows_all = collections.defaultdict(list)
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    g = os.path.basename(f)[:-3]; t = open(f, encoding='utf8').read()
    rows = []
    for line in t.split('\n'):
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.match(r'^[DBS]\d{3}\b', c[0]):
            c[0] = c[0][:4]
            try: v = [float(x) for x in c[1:9]]
            except ValueError: continue
            rows.append(dict(zip(['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D'], v)) | {'page': c[0]})
    sev = collections.Counter(m.group(1) for m in re.finditer(r'\|\s*(MAJOR|MINOR|TWEAK)\s*\|', t))
    mean = {k: round(sum(r[k] for r in rows) / len(rows), 2) for k in ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']} if rows else {}
    out[g] = {'pages': len(rows), 'mean': mean, 'findings': dict(sev)}
    surf = 'Domains' if g.startswith('group-D') else 'Blueprint' if g.startswith('group-B') else 'Seat readings' if g.startswith('group-S') else 'cross'
    rows_all[surf] += [r for r in rows if r['page'] not in ('D999', 'B999')]
tot = {s: {'pages': len(rs), 'B': round(sum(r['B'] for r in rs) / len(rs), 2), 'A1': round(sum(r['A1'] for r in rs) / len(rs), 2)} for s, rs in rows_all.items() if rs}
dbr = rows_all['Domains'] + rows_all['Blueprint']
tot['Domains + Blueprint'] = {'pages': len(dbr), 'B': round(sum(r['B'] for r in dbr) / len(dbr), 2)} if dbr else {}
json.dump({'groups': out, 'surfaces': tot, 'october': {'all': 3.01, 'Domains': 3.23, 'Blueprint': 2.68}}, open(HERE + 'scores.json', 'w'), indent=1, ensure_ascii=False)
for g, v in out.items(): print(g.ljust(10), str(v['pages']).rjust(3), 'B', v['mean'].get('B'), v['findings'])
print(json.dumps(tot, indent=1))
