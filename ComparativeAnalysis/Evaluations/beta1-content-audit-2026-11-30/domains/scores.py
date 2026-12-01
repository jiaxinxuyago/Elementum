# Collects the score tables and finding counts from audit/sample-{D,B,S}.md and audit/cross.md into scores.json: every
# page's scores, the means per group (sample) and per surface, beside the 2026-11-29 re-audit (Domains 3.44, Blueprint
# 2.84, seat readings 3.33 over the full set) and, like for like, the 2026-11-29 mean over the same charts where the
# sampled page existed then (sample-lead.json). The sample holds the pages that scored lowest last time on purpose, so
# the like-for-like figure is the fair comparison.   python3 scores.py
import re, json, glob, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
K = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']
lead = json.load(open(HERE + 'sample-lead.json', encoding='utf8'))
SURF = {'D': 'Domains', 'B': 'Blueprint', 'S': 'Seat readings'}
groups = {}; pages = {}; by = collections.defaultdict(list)
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    g = os.path.basename(f)[:-3]; t = open(f, encoding='utf8').read(); rows = []
    for line in t.split('\n'):
        c = [x.strip().strip('*') for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.match(r'^[DBS]\d{3}\b', c[0]):
            pid = c[0][:4]
            try: v = [float(x) for x in c[1:9]]
            except ValueError: continue
            if pid in ('D999', 'B999') or pid in pages: continue
            r = dict(zip(K, v)); l = lead.get(pid, {}).get('last')
            pages[pid] = r | {'group': g, 'verdict': c[9] if len(c) > 9 else '', 'last_B': l['B'] if l else None, 'last_A1': l['A1'] if l else None}
            rows.append(r); by[SURF[pid[0]]].append(pid)
    sev = collections.Counter(m.group(1) for m in re.finditer(r'\|\s*\**(MAJOR|MINOR|TWEAK)\**\s*\|', t))
    groups[g] = {'pages': len(rows), 'mean': {k: round(sum(r[k] for r in rows) / len(rows), 2) for k in K} if rows else {}, 'findings': dict(sev)}
LAST = {'Domains': 3.44, 'Blueprint': 2.84, 'Seat readings': 3.33}
m = lambda xs: round(sum(xs) / len(xs), 2) if xs else None
surf = {}
for s, ids in by.items():
    matched = [i for i in ids if pages[i]['last_B'] is not None]
    surf[s] = {'pages': len(ids), **{k: m([pages[i][k] for i in ids]) for k in K}, 'last_B_full_set': LAST[s],
               'matched_pages': len(matched), 'B_on_matched': m([pages[i]['B'] for i in matched]), 'last_B_on_matched': m([pages[i]['last_B'] for i in matched]),
               'A1_on_matched': m([pages[i]['A1'] for i in matched]), 'last_A1_on_matched': m([pages[i]['last_A1'] for i in matched])}
allp = list(pages); db = by['Domains'] + by['Blueprint']
section = {'pages': len(allp), 'mean_B': m([pages[i]['B'] for i in allp]), 'mean_B_domains_blueprint': m([pages[i]['B'] for i in db]), 'last_mean_B_domains_blueprint_full_set': 3.2,
           'mean_B_on_matched': m([pages[i]['B'] for i in allp if pages[i]['last_B'] is not None]), 'last_mean_B_on_matched': m([pages[i]['last_B'] for i in allp if pages[i]['last_B'] is not None])}
json.dump({'section': section, 'surfaces': surf, 'groups': groups, 'pages': pages, 'last': {'run': '2026-11-29', **LAST, 'Domains + Blueprint': 3.2}}, open(HERE + 'scores.json', 'w'), indent=1, ensure_ascii=False)
for g, v in groups.items(): print(g.ljust(10), str(v['pages']).rjust(3), 'B', v['mean'].get('B'), v['findings'])
print(json.dumps({'section': section, 'surfaces': surf}, indent=1))
