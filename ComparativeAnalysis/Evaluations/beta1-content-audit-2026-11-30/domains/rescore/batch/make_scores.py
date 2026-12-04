"""scores.json: the three re-score reports' page scores, per page and per surface, beside the first audit's (domains/scores.json)."""
import json, re, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H); D = os.path.dirname(R)
CR = ['A1','A2','A3','A4','A5','B','C','D']
first = json.load(open(os.path.join(D, 'scores.json')))
s1 = json.load(open(os.path.join(D, 'sample.json'))); s2 = json.load(open(os.path.join(R, 'sample.json')))
t1 = {x['id']: x['title'] for k in 'DBS' for x in s1[k]}; t2 = {x['id']: x['title'] for k in 'DBS' for x in s2[k]}
SURF = {'D': 'Domains', 'B': 'Blueprint', 'S': 'Seat readings'}
pages = {}
for f in ['sample-D.md', 'sample-B.md', 'sample-S.md']:
    for line in open(os.path.join(R, 'audit', f)):
        m = re.match(r'^\| ([DBS]\d{3}) \| (\d) \| (\d) \| (\d) \| (\d) \| (\d) \| (\d) \| (\d) \| (\d) \| (.*) \|\s*$', line)
        if not m: continue
        pid = m.group(1); sc = dict(zip(CR, map(float, m.groups()[1:9])))
        old = first['pages'].get(pid); same = old is not None and t1.get(pid) == t2.get(pid)
        pages[pid] = {**sc, 'surface': SURF[pid[0]], 'title': t2.get(pid), 'verdict': m.group(10).strip(),
                      'first_audit': ({c: old[c] for c in CR} if same else None),
                      'first_audit_note': None if same else ('a different chart under this id in the first sample' if old else 'not in the first sample')}
def mean(xs): return round(sum(xs) / len(xs), 2) if xs else None
surfaces = {}
for s, name in SURF.items():
    ps = [p for p in pages.values() if p['surface'] == name]
    matched = [p for p in ps if p['first_audit']]
    surfaces[name] = {'pages': len(ps), **{c: mean([p[c] for p in ps]) for c in CR},
                      'first_audit': {c: first['surfaces'][name][c] for c in CR},
                      'matched_pages': len(matched),
                      'on_matched_now': {c: mean([p[c] for p in matched]) for c in CR},
                      'on_matched_first': {c: mean([p['first_audit'][c] for p in matched]) for c in CR}}
allp = list(pages.values())
out = {'note': 'Re-score of 2026-12-04 (sealed auditors on a different model from the first audit; small differences are not evidence either way). Page scores parsed from rescore/audit/sample-*.md; first audit from domains/scores.json. A page is matched only where the id carries the same chart in both samples.',
       'section': {'pages': len(allp), **{c: mean([p[c] for p in allp]) for c in CR}, 'first_audit_B': first['section']['mean_B']},
       'surfaces': surfaces, 'pages': dict(sorted(pages.items()))}
json.dump(out, open(os.path.join(R, 'scores.json'), 'w'), indent=1, ensure_ascii=False)
for n, v in surfaces.items(): print(n, v['pages'], {c: v[c] for c in CR}, 'first', v['first_audit'], 'matched', v['matched_pages'], v['on_matched_now']['B'], v['on_matched_first']['B'])
print('section', out['section'])
