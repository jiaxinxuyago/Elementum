# Your Almanac · Beta 1 content audit. Collects the score tables and finding counts from audit/group-*.md (and cross.md) into
# scores.json: per page, per group, per surface (Day, Month, Year) and the section's means for A1–A5, B, C, D, beside the
# last sealed score (2026-11-14 re-audit, mean B 3.38).   python3 scores.py
import re, json, glob, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
COLS = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']
out = {}; rows_all = []
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    g = os.path.basename(f)[:-3]; t = open(f, encoding='utf8').read(); rows = []
    for line in t.split('\n'):
        c = [x.strip().strip('*') for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.match(r'^[DMY]\d{3}\b', c[0]):
            try: v = [float(x) for x in c[1:9]]
            except ValueError: continue
            rows.append(dict(zip(COLS, v)) | {'page': c[0][:4]})
    sev = collections.Counter(m.group(1) for m in re.finditer(r'\|\s*(MAJOR|MINOR|TWEAK)\s*\|', t))
    out[g] = {'pages': len(rows), 'findings': dict(sev), 'rows': rows}
    if g.startswith('group-'): rows_all += rows
def mean_of(rs): return {k: round(sum(r[k] for r in rs) / len(rs), 2) for k in COLS} if rs else {}
pages = {p['id']: p for p in json.load(open(HERE + 'pages.json', encoding='utf8'))}
by = collections.defaultdict(list)
for r in rows_all:
    t = pages.get(r['page'], {}).get('title', ''); by['surface · ' + {'D': 'Day', 'M': 'Month', 'Y': 'Year'}[r['page'][0]]].append(r)
    m = re.search(r'age (\d+) · Day Master (\S+) \w+ · (\w+)', t)
    if m: by['condition · ' + m.group(3)].append(r); by['Day Master · ' + m.group(2)].append(r)
    if m and (int(m.group(1)) < 16 or int(m.group(1)) > 75): by['reader under 16 or over 75'].append(r)
    if 'no birth hour' in t: by['no birth hour'].append(r)
sec = mean_of(rows_all)
json.dump({'section': 'Your Almanac', 'audited': '2026-11-30', 'status': 'scored by the sealed auditors' if rows_all else 'NOT SCORED: the sealed auditors have not run (the lead session had no tool to spawn them; see DISPATCH.md). No score below is an audit score.',
           'last_score': {'date': '2026-11-14', 'mean_B': 3.38, 'pages': 119, 'mean_B_by_surface': {'Day': 3.36, 'Month': 3.6, 'Year': 3.0}, 'mean_all_criteria_118_scored_pages': {'A1': 4.56, 'A2': 4.64, 'A3': 4.01, 'A4': 4.5, 'A5': 3.66, 'B': 3.39, 'C': 3.77, 'D': 3.84}, 'source': 'section-audit-2026-10-21/almanac/reaudit/scores.json', 'note': 'Not like for like: 156 pages now (the action line, the hub tiles and screen text, four added readers) against 119 then, and this brief adds the third content pillar as an accuracy check.'},
           'pages_scored': len(rows_all), 'section_mean': sec, 'section_mean_B': sec.get('B'), 'pages_below_4_on_B': sorted(r['page'] for r in rows_all if r['B'] < 4),
           'groups': {g: {'pages': v['pages'], 'mean': mean_of(v['rows']), 'findings': v['findings']} for g, v in out.items()},
           'by': {k: {'pages': len(v), 'mean': mean_of(v)} for k, v in sorted(by.items())}, 'per_page': sorted(rows_all, key=lambda r: r['page'])},
          open(HERE + 'scores.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
for g, v in out.items(): print(g.ljust(10), str(v['pages']).rjust(3), 'B', mean_of(v['rows']).get('B'), v['findings'])
print('section', len(rows_all), 'pages', sec)
