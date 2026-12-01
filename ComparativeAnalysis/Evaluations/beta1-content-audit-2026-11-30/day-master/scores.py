# Collects the score tables and finding counts from audit/group-*.md (and cross.md) into scores.json: per page, per group
# and the section's means for A1–A5, B, C, D. There is no earlier sealed score for this section.   python3 scores.py
import re, json, glob, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
COLS = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']
out = {}; rows_all = []
for f in sorted(glob.glob(HERE + 'audit/*.md')):
    g = os.path.basename(f)[:-3]; t = open(f, encoding='utf8').read(); rows = []
    for line in t.split('\n'):
        c = [x.strip().strip('*') for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.match(r'^D\d{3}\b', c[0]) and c[0][:4] not in ('D999', 'D998'):
            try: v = [float(x) for x in c[1:9]]
            except ValueError: continue
            rows.append(dict(zip(COLS, v)) | {'page': c[0][:4]})
    sev = collections.Counter(m.group(1) for m in re.finditer(r'\|\s*(MAJOR|MINOR|TWEAK)\s*\|', t))
    mean = {k: round(sum(r[k] for r in rows) / len(rows), 2) for k in COLS} if rows else {}
    out[g] = {'pages': len(rows), 'mean': mean, 'findings': dict(sev), 'rows': rows}
    if g.startswith('group-'): rows_all += rows
pages = {p['id']: p for p in json.load(open(HERE + 'pages.json', encoding='utf8'))}
def mean_of(rs): return {k: round(sum(r[k] for r in rs) / len(rs), 2) for k in COLS} if rs else {}
by = collections.defaultdict(list)
for r in rows_all:
    p = pages.get(r['page'], {}); by['condition · ' + str(p.get('condition'))].append(r); by['Day Master · ' + str(p.get('stem'))].append(r)
sec = mean_of(rows_all)
# the cross-reader's rows: one per Day Master (four scores) and one per function
cross = {'day_masters': [], 'functions': []}
if os.path.exists(HERE + 'audit/cross.md'):
    for line in open(HERE + 'audit/cross.md', encoding='utf8'):
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) == 6 and re.match(r'^[甲乙丙丁戊己庚辛壬癸] ', c[0]):
            cross['day_masters'].append({'day_master': c[0], 'true_to_classical_image': float(c[1]), 'distinct': float(c[2]), 'same_person': float(c[3]), 'yin_yang': float(c[4]), 'verdict': c[5]})
        if len(c) == 3 and c[0] in ('Body', 'Mind', 'Expression', 'Action', 'Order'):
            cross['functions'].append({'function': c[0], 'same_thing_everywhere': float(c[1]), 'verdict': c[2]})
json.dump({'section': 'Day Master', 'audited': '2026-11-30', 'status': 'scored by the sealed auditors' if rows_all else 'NOT SCORED: the sealed auditors have not run (the lead session had no tool to spawn them; see DISPATCH.md). No score below is an audit score.', 'last_score': None, 'last_score_note': 'There is no earlier sealed audit of this section on its current text, so there is no score to compare.',
           'pages_scored': len(rows_all), 'section_mean': sec, 'section_mean_B': sec.get('B'), 'pages_below_4_on_B': sorted(r['page'] for r in rows_all if r['B'] < 4),
           'groups': {g: {k: v[k] for k in ('pages', 'mean', 'findings')} for g, v in out.items()}, 'by': {k: {'pages': len(v), 'mean': mean_of(v)} for k, v in sorted(by.items())},
           'cross_reader': cross, 'per_page': sorted(rows_all, key=lambda r: r['page'])}, open(HERE + 'scores.json', 'w'), indent=1, ensure_ascii=False)
for g, v in out.items(): print(g.ljust(10), str(v['pages']).rjust(3), 'B', v['mean'].get('B'), v['findings'])
print('section', len(rows_all), 'pages', sec)
