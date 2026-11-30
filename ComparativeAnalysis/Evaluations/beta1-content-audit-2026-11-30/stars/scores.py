# Collects the score tables and finding counts from audit/group-*.md (and cross.md) into scores.json: per page, per
# group and for the section. Stars has no earlier sealed audit, so there is no last score to set beside it.  python3 scores.py
import re, json, glob, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
K = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']
groups = {}; pages = {}
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    g = os.path.basename(f)[:-3]; t = open(f, encoding='utf8').read(); rows = []
    for line in t.split('\n'):
        c = [x.strip().strip('*') for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.match(r'^T\d{3}\b', c[0]) and c[0][:4] != 'T999':
            try: v = [float(x) for x in c[1:9]]
            except ValueError: continue
            r = dict(zip(K, v)); r['page'] = c[0][:4]; r['group'] = g; rows.append(r); pages[r['page']] = r
    sev = collections.Counter(m.group(1) for m in re.finditer(r'\|\s*\**(MAJOR|MINOR|TWEAK)\**\s*\|', t))
    groups[g] = {'pages': len(rows), 'mean': {k: round(sum(r[k] for r in rows) / len(rows), 2) for k in K} if rows else {}, 'findings_raw': dict(sev)}
rs = list(pages.values()); mean = {k: round(sum(r[k] for r in rs) / len(rs), 2) for k in K} if rs else {}
adult = [r for r in rs if int(r['page'][1:]) <= 112]; young = [r for r in rs if int(r['page'][1:]) > 112]
out = {'section': 'Stars', 'date': '2026-11-30', 'last_score': None,
       'last_score_note': 'No earlier score: Stars has never had a sealed audit (the planned R3 of the 2026-10-21 section audit was not run).',
       'pages_scored': len(rs), 'section_mean': mean, 'section_mean_B': mean.get('B'),
       'mean_B_readers_18_to_80': round(sum(r['B'] for r in adult) / len(adult), 2) if adult else None,
       'mean_B_readers_under_16': round(sum(r['B'] for r in young) / len(young), 2) if young else None,
       'pages_below_4_on_B': sorted(r['page'] for r in rs if r['B'] < 4), 'pages_below_4_on_A1': sorted(r['page'] for r in rs if r['A1'] < 4),
       'groups': groups, 'pages': sorted(rs, key=lambda r: r['page'])}
json.dump(out, open(HERE + 'scores.json', 'w'), indent=1, ensure_ascii=False)
for g, v in groups.items(): print(g.ljust(10), str(v['pages']).rjust(3), v['mean'], v['findings_raw'])
print('section', len(rs), mean, 'below 4 on B:', len(out['pages_below_4_on_B']))
