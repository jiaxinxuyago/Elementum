# Life Chapters re-score (2026-12-04): consolidates the four sealed re-score reports (rescore/audit/group-G1..G4.md)
# into rescore/findings.json and rescore/scores.json, beside the first audit's ../scores.json. Reads only; writes those two.
#   python3 tools/consolidate.py
import json, re, os
HERE = os.path.dirname(os.path.abspath(__file__)); RS = os.path.dirname(HERE); LC = os.path.dirname(RS)
CRIT = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']
meta = json.load(open(os.path.join(RS, 'mechanical.json')))['meta']
first = json.load(open(os.path.join(LC, 'scores.json')))

def cells(line):
    return [c.strip() for c in line.strip().strip('|').split('|')]

def num(x):
    try: return float(x)
    except ValueError: return None

pages, findings, stated, notes = [], [], {}, []
STATED = {  # the means each report states in its head (G3's table is not its own, see below)
    'G1': {'A1': 4.07, 'B': 3.58, 'C': 2.85, 'B_under16': 3.38, 'C_under16': 2.62},
    'G2': {'A1': 3.87, 'A2': 3.97, 'A3': 3.75, 'A4': 4.42, 'A5': 3.78, 'B': 3.55, 'C': 2.65, 'D': 3.57, 'B_under16': 3.10, 'C_under16': 2.50, 'A1_under16': 3.30, 'B_16plus': 3.64},
    'G3': {'A1': 3.93, 'B': 3.55, 'C': 2.73, 'B_under16': 3.30},
    'G4': {'A1': 4.17, 'A2': 3.88, 'A3': 3.37, 'A4': 4.50, 'A5': 3.45, 'B': 3.23, 'C': 2.90, 'D': 3.43, 'B_under16': 2.90, 'B_16plus': 3.30},
}
tables = {}
for g in ['G1', 'G2', 'G3', 'G4']:
    txt = open(os.path.join(RS, 'audit', f'group-{g}.md'), encoding='utf8').read()
    rows = [l for l in txt.splitlines() if re.match(r'^\| L\d{3} \|', l)]
    score_rows = [r for r in rows if len(cells(r)) >= 10 and all(num(x) is not None for x in cells(r)[1:9])]
    tables[g] = '\n'.join(score_rows)
    for r in score_rows:
        c = cells(r); pages.append({'group': g, 'page': c[0], **{k: num(v) for k, v in zip(CRIT, c[1:9])}, 'verdict': c[9] if len(c) > 9 else ''})
    for l in txt.splitlines():
        m = re.match(r'^\| (R\d-\d{3}) \|', l)
        if not m: continue
        c = cells(l)
        findings.append({'id': c[0], 'group': g, 'severity': c[1], 'criterion': c[2], 'pages': c[3], 'key': c[4], 'quote': c[5], 'problem': c[6], 'fix': c[7] if len(c) > 7 else ''})

# G3's score table is a byte-for-byte copy of G4's (same page ids L004..L120, same verdicts), so G3's own per-page scores
# are not in its report. Its findings and its stated means are its own. Its rows are dropped from the per-page set.
if tables['G3'] == tables['G4']:
    notes.append("group-G3.md's score table is identical to group-G4.md's (page ids L004 to L120, same scores and verdicts); G3's own pages are L003 to L119. G3's per-page scores are therefore missing. G3's stated means (A1 3.93, B 3.55, C 2.73, B under 16 3.30) are used where a mean over all 120 pages is given; every other criterion is over the 90 pages of G1, G2 and G4.")
    pages = [p for p in pages if p['group'] != 'G3']

def mean(rows, k):
    v = [r[k] for r in rows if r.get(k) is not None]
    return round(sum(v) / len(v), 2) if v else None

for p in pages:
    p['age'] = meta[p['page']]['age']; p['condition'] = meta[p['page']]['condition']; p['hourUnknown'] = meta[p['page']]['hourUnknown']
under = [p for p in pages if p['age'] < 16]; over = [p for p in pages if p['age'] >= 16]
groups = {}
for g in ['G1', 'G2', 'G3', 'G4']:
    rows = [p for p in pages if p['group'] == g]
    groups[g] = {'pages': 30, 'pagesScored': len(rows), 'mean': {k: mean(rows, k) for k in CRIT} if rows else None, 'stated': STATED[g],
                 'under16': {'pages': len([p for p in rows if p['age'] < 16]), 'mean': {k: mean([p for p in rows if p['age'] < 16], k) for k in CRIT}} if rows else None,
                 'findings': {s: len([f for f in findings if f['group'] == g and f['severity'] == s]) for s in ['MAJOR', 'MINOR', 'TWEAK']}}
# B, A1 and C over all 120 pages: the 90 scored pages plus G3's stated group means (30 pages, 5 of them under 16)
def with_g3(k, rows, g3_mean, g3_n):
    v = [r[k] for r in rows]; return round((sum(v) + g3_mean * g3_n) / (len(v) + g3_n), 2)
g3 = STATED['G3']; g3_over_B = round((g3['B'] * 30 - g3['B_under16'] * 5) / 25, 2)
section = {
    'pages': 120, 'pagesScored': len(pages),
    'mean90': {k: mean(pages, k) for k in CRIT},
    'mean120': {'B': with_g3('B', pages, g3['B'], 30), 'A1': with_g3('A1', pages, g3['A1'], 30), 'C': with_g3('C', pages, g3['C'], 30)},
    'meanOfGroupMeansB': round(sum(STATED[g]['B'] for g in STATED) / 4, 2),
    'under16': {'pages90': len(under), 'mean90': {k: mean(under, k) for k in CRIT}, 'B120': with_g3('B', under, g3['B_under16'], 5), 'pages120': len(under) + 5},
    'over16': {'pages90': len(over), 'mean90': {k: mean(over, k) for k in CRIT}, 'B120': with_g3('B', over, g3_over_B, 25), 'pages120': len(over) + 25},
    'pagesBelow4onB90': len([p for p in pages if p['B'] < 4]), 'pagesAt4onB90': [p['page'] for p in pages if p['B'] >= 4],
    'passLine': 'mean B 3.5 with no MAJOR open (RULINGS.md, how the rulings are carried out, 3)',
}
fa = first['section']; fu = first['cuts']['byAge']['under 16']
compare = {k: {'first': fa['mean'][k], 'rescore90': section['mean90'][k], **({'rescore120': section['mean120'][k]} if k in section['mean120'] else {})} for k in CRIT}
compare_age = {'under16': {'first': {'pages': fu['pages'], 'B': fu['B'], 'A1': fu['A1'], 'C': fu['C']}, 'rescore': {'pages90': len(under), 'B90': section['under16']['mean90']['B'], 'A1_90': section['under16']['mean90']['A1'], 'C90': section['under16']['mean90']['C'], 'B120': section['under16']['B120']}},
               '16plus': {'first': {'pages': fa['adults16plus']['pages'], **fa['adults16plus']['mean']}, 'rescore': {'pages90': len(over), **section['over16']['mean90'], 'B120': section['over16']['B120']}}}
bands = [('under 16', 0, 15), ('16 to 34', 16, 34), ('35 to 47', 35, 47), ('48 to 68', 48, 68), ('69 to 80', 69, 200)]
byAge = {n: {'pages': len(r), 'B': mean(r, 'B'), 'A1': mean(r, 'A1'), 'C': mean(r, 'C'), 'firstB': first['cuts']['byAge'][n]['B']} for n, lo, hi in bands for r in [[p for p in pages if lo <= p['age'] <= hi]]}
byCond = {c: {'pages': len(r), 'B': mean(r, 'B'), 'A1': mean(r, 'A1'), 'C': mean(r, 'C'), 'firstB': first['cuts']['byCondition'][c]['B']} for c in ['Underfueled', 'Overfueled', 'Balanced'] for r in [[p for p in pages if p['condition'] == c]]}
sev = {s: len([f for f in findings if f['severity'] == s]) for s in ['MAJOR', 'MINOR', 'TWEAK']}
scores = {'audit': 'Life Chapters re-score of 2026-12-03 (rescore/audit/group-G1..G4.md), consolidated 2026-12-04',
          'notes': notes, 'section': section, 'compareWithFirstAudit': compare, 'compareByAge': compare_age, 'cuts': {'byAge90': byAge, 'byCondition90': byCond},
          'groups': groups, 'firstAudit': {'section': fa, 'groups': first['groups'], 'cuts': first['cuts']}, 'findingsFiled': sev, 'pages': pages}
json.dump(scores, open(os.path.join(RS, 'scores.json'), 'w'), indent=1, ensure_ascii=False)

# findings, with the station keys each row names, so they can be merged by unit
KEYRE = re.compile(r'(?:(ENERGY) (\w+|\*|<fn>|\(any function\)) · |(TEMPLATED) (?:tpl_almanac|tpl_chapters) · )?((?:chapter|chapter_domain|chapter_manual|decade|favours|year|land|ground)\.[A-Za-z_.<>*/]+[A-Za-z>*])')
for f in findings:
    ks = []; last = None
    for m in KEYRE.finditer(f['key']):
        fn = m.group(2); k = m.group(4)
        if fn: last = fn
        if m.group(3) or k.startswith(('land.', 'ground.')): last = None if m.group(3) else last
        use = fn or (last if not k.startswith(('land.', 'ground.')) else None)
        ks.append((f'ENERGY {use} · ' if use else '') + k)
    f['units'] = sorted(set(ks))
merged = {}
for f in findings:
    for u in f['units'] or [f['key']]:
        merged.setdefault(u, []).append(f['id'])
json.dump({'filed': sev, 'byGroup': {g: groups[g]['findings'] for g in groups}, 'rows': findings, 'byUnit': merged}, open(os.path.join(RS, 'findings.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps({'sev': sev, 'notes': notes, 'section': section, 'compare': compare, 'age': compare_age, 'byAge': byAge, 'groups': {g: (groups[g]['mean'], groups[g]['under16']) for g in groups}}, indent=0))
