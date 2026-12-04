# Stars re-score (2026-12-03 audit, consolidated 2026-12-04): the four sealed reports (audit/group-SA.md to group-SD.md)
# into scores.json (per page, per group, section, beside the first audit's ../scores.json) and findings.json (systemic
# findings, then every other finding merged by station key, each with what the corrective batch did about it).
#   python3 batch_build.py && python3 consolidate.py
# Every raw finding lands in exactly one place (asserted).
import json, re, os, glob, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
live = json.load(open(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json', encoding='utf8'))['candidates']['units']
K = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D']

# ── scores ──
pages, groups, raw = {}, {}, []
for f in sorted(glob.glob(HERE + 'audit/group-*.md')):
    g = os.path.basename(f)[6:8]; rows = []
    for line in open(f, encoding='utf8'):
        c = [x.strip().strip('*') for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.match(r'^T\d{3}$', c[0]):
            try: v = [float(x) for x in c[1:9]]
            except ValueError: continue
            r = dict(zip(K, v)); r.update(page=c[0], group=g, verdict=c[-1]); rows.append(r); pages[c[0]] = r
        if re.match(r'^\| R[A-D]-\d{3} ', line):
            raw.append(dict(zip(['id', 'severity', 'criterion', 'pages', 'key', 'quote', 'what', 'fix'], c[:7] + ['|'.join(c[7:])]), auditor=g))
    groups[g] = {'pages': len(rows), 'mean': {k: round(sum(r[k] for r in rows) / len(rows), 2) for k in K},
                 'findings': dict(collections.Counter(x['severity'] for x in raw if x['auditor'] == g))}
first = json.load(open(HERE + '../scores.json', encoding='utf8'))
fp = {r['page']: r for r in first['pages']}
ft = {p['id']: p['title'] for p in json.load(open(HERE + '../pages.json', encoding='utf8'))}
rt = {p['id']: p['title'] for p in json.load(open(HERE + 'pages.json', encoding='utf8'))}
rs = sorted(pages.values(), key=lambda r: r['page'])
mean = {k: round(sum(r[k] for r in rs) / len(rs), 2) for k in K}
same = [r['page'] for r in rs if ft.get(r['page']) == rt.get(r['page'])]
same_mean = {k: [round(sum(fp[p][k] for p in same) / len(same), 2), round(sum(pages[p][k] for p in same) / len(same), 2)] for k in K}
for r in rs:
    r['first_audit'] = {k: fp[r['page']][k] for k in K} if r['page'] in fp else None
    r['same_chart_as_first_audit'] = r['page'] in same
scores = {'section': 'Stars', 'audit': 're-score after the 2026-12-03 rewrite batch', 'date': '2026-12-03', 'consolidated': '2026-12-04',
          'pages_scored': len(rs), 'pages_read_not_scored': ['T999'],
          'section_mean': mean, 'first_audit_section_mean': first['section_mean'],
          'change': {k: round(mean[k] - first['section_mean'][k], 2) for k in K},
          'groups': {g: dict(v, first_audit_mean=first['groups']['group-S' + g[1]]['mean']) for g, v in groups.items()},
          'group_note': 'Groups are page-id ranges (SA T001-T030, SB T031-T060, SC T061-T090, SD T091-T120, SD with the eight readers under sixteen) in both audits. The assembler picks charts greedily from the text, so the same id is the same chart on only ' + f'{len(same)} of {len(rs)} pages; group and section means compare like with like in kind, not chart by chart.',
          'same_chart_pages': same, 'same_chart_means_first_then_rescore': same_mean,
          'mean_B_readers_18_to_80': round(sum(r['B'] for r in rs if int(r['page'][1:]) <= 112) / sum(1 for r in rs if int(r['page'][1:]) <= 112), 2),
          'mean_B_readers_under_16': round(sum(r['B'] for r in rs if int(r['page'][1:]) > 112) / sum(1 for r in rs if int(r['page'][1:]) > 112), 2),
          'first_audit_mean_B_readers_18_to_80': first['mean_B_readers_18_to_80'], 'first_audit_mean_B_readers_under_16': first['mean_B_readers_under_16'],
          'pages_below_4_on_B': [r['page'] for r in rs if r['B'] < 4], 'first_audit_pages_below_4_on_B': len(first['pages_below_4_on_B']),
          'pass_rule': 'RULINGS.md: pass is mean B 3.5 with no MAJOR open.',
          'pages': rs}
json.dump(scores, open(HERE + 'scores.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

# ── findings ──
batch = json.load(open(HERE + 'batch.json', encoding='utf8'))
by_finding = collections.defaultdict(list)
for r in batch:
    for f in r['finding'].split(): by_finding[f].append(r)
def keys_of(s):
    out = []
    for m in re.finditer(r'(?:STAR )?\b([a-z_]+) · ((?:reading|arriving|line|star_void)(?:[a-z_.]*[a-z])?)', s):
        k = ('TEMPLATED tpl_stars · ' if m.group(1) == 'tpl_stars' else 'STAR ' + m.group(1) + ' · ') + m.group(2)
        if k in live and k not in out: out.append(k)
    return out
RULE_OF = {'RC-001': 'rule 1', 'RB-001': 'rule 2', 'RC-003': 'rule 3', 'RD-001': 'rule 3', 'RC-002': 'rule 5'}
SYSTEMIC = [  # (theme, members, summary, disposition)
 ('The joint ", and you"', ['RC-001'], 'About a third of all sentences were "clause, and you clause" (SA 32%, SB 35%, SC 35%); 46 of 50 decade and year units had it, 16 in both sentences. All four auditors name it as the cause of the low C.', 'batch, rule 1'),
 ('Year units on four time openers', ['RB-001'], '17 of 18 year units opened "During that time", "In a year it visits", "In a year like this" or "Over those months".', 'batch, rule 2'),
 ('Forecasts left in decade and year units and chips', ['RD-001', 'RC-003'], 'A third person or a thing is the subject of a clause in 10 of 18 year units, 6 decade units and 2 decade chips; "it visits" opens four year units.', 'batch, rule 3'),
 ('Lived readings that report an event or another person', ['RC-002'], '13 of 42 lived readings carry an event, a possession or a third person in the middle sentence.', 'batch, rule 5'),
 ('The Joyful Herald beside the Quiet Hermit or the Lone Watcher', ['RA-001'], '天喜 shares a branch with 寡宿 (巳, 亥 years) and with 孤辰 (辰, 戌 years), so about one reader in three gets the pair in one gate, decade or year, and the texts state opposite facts. 13 of 30 pages in SA.', 'needs a ruling (REPORT, C1)'),
 ('One guest printed as a decade row and a year row', ['RB-002', 'RD-002'], '52 doubles on 25 of 30 pages (SB), 35 pairs on 19 of 30 (SD); the two texts say one gift and one cost, often in the same words.', 'needs the engine (REPORT, C2)'),
]
in_sys = {m for _, ms, _, _ in SYSTEMIC for m in ms}
LEFT = {  # dispositions for findings the batch does not fix
 'RA-033': 'needs the engine or a ruling: "This decade" under a label of two decades (REPORT, C3)', 'RC-025': 'needs the engine or a ruling (REPORT, C3)',
 'RB-022': 'needs a ruling: a blur between two guests on one page (REPORT, C1)', 'RB-023': 'needs a ruling: a blur between two guests on one page (REPORT, C1)',
 'RB-024': 'needs a ruling: a blur between two guests on one page (REPORT, C1)',
 'RA-022': 'left: owner-approved line, and the fix falls under no rule 1 to 7 (offered to the owner, REPORT section 4)', 'RC-018': 'left: owner-approved line (REPORT section 4)',
 'RA-037': 'left: owner-approved line (REPORT section 4)', 'RB-042': 'left: owner-approved line (REPORT section 4)', 'RC-027': 'left: owner-approved line (REPORT section 4)',
 'RD-004': 'left: owner-approved line; the "a partner" ruling is not among rules 1 to 7 (REPORT section 4)',
 'RD-035': 'part: the Masked Actor close changed; the Red Matchmaker close is an owner-approved line (REPORT section 4)',
 'RC-019': 'left: sample line the owner saw (REPORT section 4)', 'RB-009': 'part: "in your fifties" taken out (rule 4); the rest of the unit is owner-approved (REPORT section 4)',
 'RD-029': 'left: all three units are owner-approved lines (REPORT section 4)', 'RB-031': 'part: four decade units no longer repeat their chip; the Post Rider unit is a sample line (REPORT section 4)',
 'RD-030': 'declined: rule 2 of this pass takes the time anchor off every year unit; the unit now reads like the other seventeen',
 'RD-036': 'no change: across all 18 Day Gate lived readings no opener leads more than 5 and "You still" closes 5 (the ruling allows 6)',
 'RB-032': 'part: the Rice Planter close changed; the Blossom Charmer close is kept (three auditors list it among the best lines)',
}
units = collections.OrderedDict(); placed = collections.Counter()
systemic = []
for theme, ms, summary, disp in SYSTEMIC:
    rows = sorted({r['id'] for m in ms for r in by_finding.get(m, [])})
    systemic.append({'theme': theme, 'severity': 'MAJOR', 'raw_ids': ms, 'auditors': sorted({x['auditor'] for x in raw if x['id'] in ms}),
                     'summary': summary, 'disposition': disp, 'batch_rows': len(rows), 'members': [x for x in raw if x['id'] in ms]})
    for m in ms: placed[m] += 1
for x in raw:
    if x['id'] in in_sys: continue
    ks = keys_of(x['key']) or ['(several units of one gate and tense)']
    units.setdefault(ks[0], []).append(x); placed[x['id']] += 1
assert all(placed[x['id']] == 1 for x in raw), [x['id'] for x in raw if placed[x['id']] != 1]
SEV = {'MAJOR': 3, 'MINOR': 2, 'TWEAK': 1}
out_units = []
for k, xs in units.items():
    rows = [r for r in batch if r['key'] == k]
    fixed = [r['id'] for r in rows if set(r['finding'].split()) & {x['id'] for x in xs}]
    left = {x['id']: LEFT[x['id']] for x in xs if x['id'] in LEFT}
    disp = 'fixed in the batch' if fixed and not left else 'part fixed' if fixed else 'left, with the reason' if left else 'not fixed'
    if not fixed and not left:  # a finding whose key is only a comparator: the fix sits on another unit of the same finding
        other = sorted({r['id'] + ' ' + r['key'] for x in xs for r in by_finding.get(x['id'], [])})
        disp = 'fixed on the other unit it names: ' + '; '.join(other) if other else 'not fixed'
    out_units.append({'key': k, 'severity': max((x['severity'] for x in xs), key=SEV.get), 'auditors': sorted({x['auditor'] for x in xs}),
                      'raw_ids': [x['id'] for x in xs], 'batch_rows': [r['id'] for r in rows], 'disposition': disp, 'left': left or None,
                      'old': live.get(k), 'new': rows[0]['new'] if rows else None, 'findings': xs})
out_units.sort(key=lambda u: (-SEV[u['severity']], -len(u['auditors']), u['key']))
unfixed = [u['key'] for u in out_units if u['disposition'] == 'not fixed']
findings = {'section': 'Stars', 'audit': 're-score of 2026-12-03', 'consolidated': '2026-12-04',
            'raw_counts': {g: dict(collections.Counter(x['severity'] for x in raw if x['auditor'] == g)) for g in 'SA SB SC SD'.split()},
            'raw_total': dict(collections.Counter(x['severity'] for x in raw)), 'raw_findings': len(raw),
            'systemic': systemic, 'units': out_units, 'units_with_findings': len(out_units), 'units_not_fixed': unfixed}
json.dump(findings, open(HERE + 'findings.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('scores:', mean, 'first', first['section_mean'])
for g, v in groups.items(): print(g, v['mean'], v['findings'])
print('same chart pages', len(same), same_mean['B'])
print('findings', len(raw), findings['raw_total'], '| systemic', len(systemic), '| units', len(out_units), '| dispositions', collections.Counter(u['disposition'].split(':')[0] for u in out_units))
print('not fixed:', unfixed)
