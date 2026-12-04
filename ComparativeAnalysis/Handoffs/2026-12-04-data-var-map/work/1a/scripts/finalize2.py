# 1A outputs, second build: pages.json, fields_raw.json, walk_log.txt, summary_numbers.json
# usage: python3 finalize2.py <stage dir> <work dir>
import sys, json, os, re, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import registry, naming, fromcode
STAGE, WORK = sys.argv[1:3]
F = json.load(open(os.path.join(STAGE, 'fields_stage.json'))); S = json.load(open(os.path.join(STAGE, 'stats.json')))
APP = '/home/user/elementum/Elementum_App/'
FC = fromcode.fields(); F += FC
def component_at(file, line):
    try: L = open(APP + file, encoding='utf8').read().split('\n')
    except Exception: return ''
    for i in range(min(line, len(L)) - 1, -1, -1):
        m = re.match(r'\s*(?:export\s+)?(?:default\s+)?(?:function\s+([A-Z]\w*)|const\s+([A-Z]\w*)\s*=\s*(?:React\.)?(?:memo\(|forwardRef\()?\s*(?:function|\(|[a-z{]))', L[i])
        if m: return m.group(1) or m.group(2)
    return ''
obsolete = []; keep = []
byp = collections.defaultdict(list)
for r in F: byp[r['page']].append(r)
for pid, why in registry.OBSOLETE.items():
    P = S['pages'].get(pid)
    if P or byp.get(pid):
        ov = registry.file_override(pid) or ('', '')
        obsolete.append({'id': pid, 'name': registry.lookup(pid)[0], 'why': why, 'file': ov[0], 'component': ov[1], 'snapshots': (P or {}).get('snaps', 0), 'fields_dropped': len(byp.get(pid, []))})
F = [r for r in F if r['page'] not in registry.OBSOLETE]
byp = collections.defaultdict(list)
for r in F: byp[r['page']].append(r)
SHARED = re.compile(r'(V5Reader|InkMarks|inkDot|paperFit|ReadingSprite|icons/|App\.jsx|shared/)')
pages = []
ids = [p for p in S['pages'] if p not in registry.OBSOLETE] + [p for p in byp if p not in S['pages']]
for pid in ids:
    P = S['pages'].get(pid, {'snaps': 0, 'tiers': {}, 'charts': [], 'dates': [], 'subs': [], 'states': {}, 'sections_by_tier': {}})
    name, kind, reach = registry.lookup(pid); fl = byp.get(pid, [])
    votes = collections.Counter(); lines = collections.defaultdict(list)
    for r in fl:
        c = r.get('code')
        if not c or r.get('from_code'): continue
        f, ln = c.rsplit(':', 1)
        if SHARED.search(f): continue
        votes[f] += 1; lines[f].append(int(ln))
    files = [f for f, _ in votes.most_common(4)]; comp = ''
    ov = registry.file_override(pid)
    if ov: comp = ov[1]; files = [ov[0]] + [f for f in files if f != ov[0]]
    elif files:
        cs = collections.Counter(component_at(files[0], ln) for ln in lines[files[0]]); cs.pop('', None); comp = ', '.join(c for c, _ in cs.most_common(2))
    tiers = [t for t in ('free', 'seeker', 'advisor') if P['tiers'].get(t)]
    rec = {'id': pid, 'name': name, 'kind': kind, 'component': comp, 'file': files[0] if files else '', 'other_files': files[1:4], 'reach': reach, 'tiers': tiers, 'walked': {'snapshots': P['snaps'], 'by_tier': P['tiers'], 'charts': P['charts'], 'dates': len(P['dates']), 'subs': P['subs'], 'states': P['states']}, 'fields': dict(collections.Counter(r['kind'] for r in fl))}
    if pid.startswith('almanac.') and P.get('sections_by_tier'): rec['sections_by_tier'] = P['sections_by_tier']
    if not P['snaps']: rec['from_code'] = True
    elif any(r.get('from_code') for r in fl): rec['from_code'] = 'some fields'
    if pid.startswith('almanac.year.fallback'): rec['flag'] = 'FOR THE DIRECTOR: the older year page, shown with the switch on when the picked year has no reading'
    pages.append(rec)
order = ['firstrun', 'revelation', 'reading', 'guidance', 'codex', 'almanac', 'compat', 'profile', 'upgrade', 'app']
pages.sort(key=lambda p: (order.index(p['id'].split('.')[0]) if p['id'].split('.')[0] in order else 99, p['id']))
json.dump({'made': 'work/1a/scripts (walk.mjs, build2.py, finalize2.py)', 'design': 'new (switch on)', 'pages': pages, 'obsolete_pages': obsolete}, open(os.path.join(WORK, 'pages.json'), 'w'), ensure_ascii=False, indent=1)
SRCW = {'STATION': 'station', 'LABEL': 'label', 'DERIVED': 'derived', 'CODE-BUILT': 'built in code', 'CODE-DRAWN': 'code, frame not found', 'UNPROVEN': 'unproven', 'UNCLASSIFIED': 'unclassified'}
out = []
F.sort(key=lambda r: (r['page'], r['y'], r['x'], r['sel'], r['cls'], json.dumps(r.get('station') or r.get('station_candidates') or r.get('vocab') or '', ensure_ascii=False)))
cur = None; i = 0
for r in F:
    if r['page'] != cur: cur = r['page']; i = 0
    i += 1
    if r.get('from_code'): nm = 'from code: "' + r['samples'][0][:50] + '"'
    else:
        nm = naming.field_name(r)
        if r.get('part_of'):
            nm += ' [' + (r['station'][0][0] if r.get('station') else (r.get('vocab', '').split(' (')[0] if r.get('vocab') else SRCW.get(r['cls'], r['cls']))) + ']'
    o = {'page': r['page'], 'field': nm, 'kind': r['kind'], 'ord': i, 'sel': r['sel'], 'y': r['y'], 'cls': r['cls'], 'tiers': r['tiers'], 'seen': [r['snaps'], r['of']], 'charts': r.get('charts', 0), 'nvals': r['nvals'], 'samples': r['samples']}
    for k in ('station', 'station_candidates', 'station_part', 'part_of', 'vocab', 'labels', 'label_src', 'code', 'frame', 'driven_by', 'measure', 'patterns', 'npat', 'via', 'aria', 'evidence', 'pct', 'tap', 'unproven', 'from_code'):
        if r.get(k) not in (None, [], {}): o[k] = r[k]
    out.append(o)
NOTE = 'One record per field: one source in one slot of a page template. sel is the DOM evidence. cls for text: STATION (station holds one source, or station_candidates where the script cannot tell which key), LABEL (one string in one slot instance on every chart, date, tier and input walked), DERIVED (vocab names the axis word), CODE-BUILT (frame is a guess, code is the drawing line), CODE-DRAWN, UNPROVEN (seen on fewer than two charts). cls for icon, image, mark: FIXED, VARIES (driven_by says what drives a composite figure, measure names the measure), UNPROVEN. part_of: the slot this field shares with other sources. from_code: read from the source, not walked. seen is [snapshots that show it, snapshots of the page].'
def dump(): return json.dumps({'note': NOTE, 'fields': out}, ensure_ascii=False, separators=(',', ':'))
blob = dump()
if len(blob.encode()) > 1_950_000:
    for o in out:
        o['samples'] = [s[:100] for s in o['samples'][:2]]
        for k in ('evidence', 'aria', 'patterns', 'labels', 'measure'):
            if k in o: o[k] = [str(x)[:70] for x in o[k][:4]]
        for k in ('station', 'station_candidates'):
            if k in o: o[k] = [[a, b, c[:70]] for a, b, c in o[k][:4]]
    blob = dump()
if len(blob.encode()) > 1_950_000:
    for o in out:
        o['samples'] = [s[:70] for s in o['samples'][:2]]; o.pop('evidence', None); o.pop('y', None)
    blob = dump()
open(os.path.join(WORK, 'fields_raw.json'), 'w').write(blob)
# walk log
L = ['1A WALK LOG (second build, after the buddy check)', '', '== per run ==']; tot = 0
for job, R in sorted(S['runs'].items()):
    tot += R['snaps']; L.append(f"{job.ljust(40)} snapshots {str(R['snaps']).rjust(4)}  finished {'yes' if R['done'] else 'NO'}  missed {len(R['missed'])}  page errors {len(R['errs'])}")
    for m in R['missed'][:6]: L.append('    missed: ' + m[:200])
    for m in R['errs'][:4]: L.append('    page error: ' + m[:200])
L += [f"TOTAL snapshots used {tot} in {len(S['runs'])} runs", '', '== per page ==']
for p in pages:
    w = p['walked']; L.append(f"{p['id'].ljust(40)} snapshots {str(w['snapshots']).rjust(4)}  free {str(w['by_tier'].get('free', 0)).rjust(3)} seeker {str(w['by_tier'].get('seeker', 0)).rjust(3)} advisor {str(w['by_tier'].get('advisor', 0)).rjust(3)}  charts {len(w['charts'])}  dates {w['dates']}  fields {sum(p['fields'].values())}")
L += ['', '== reader page counts and notes, per run ==']
for job, R in sorted(S['runs'].items()):
    for x in R['log']: L.append(f"{job.ljust(34)} {x[:170]}")
L += ['', '== doors found by tapping (label | button | effect | where it leads) ==']; seen = set()
for job, R in sorted(S['runs'].items()):
    for d in R['doors']:
        k = (d['label'], d['p'].split(' > ')[-1], d.get('eff'))
        if k in seen: continue
        seen.add(k); L.append(f"{d['label'].ljust(26)} | {d['p'].split(' > ')[-1][:44].ljust(44)} | {str(d.get('eff')).ljust(8)} | {(d.get('ov') or d.get('to') or d.get('t') or '')[:90]}")
open(os.path.join(WORK, 'walk_log.txt'), 'w').write('\n'.join(L) + '\n')
tx = [r for r in out if r['kind'] == 'text']; nt = [r for r in out if r['kind'] != 'text']
N = {'pages': len(pages), 'pages_by_kind': collections.Counter(p['kind'] for p in pages), 'pages_from_code': [p['id'] for p in pages if p.get('from_code') is True], 'obsolete': obsolete, 'fields': len(out), 'fields_by_kind': collections.Counter(r['kind'] for r in out), 'text_by_cls': collections.Counter(r['cls'] for r in tx), 'other_by_cls': collections.Counter(r['cls'] for r in nt),
     'station_one': sum(1 for r in out if r.get('station')), 'station_cand': sum(1 for r in out if r.get('station_candidates')), 'families': len({r['station'][0][0] for r in out if r.get('station')}), 'part_of': sum(1 for r in out if r.get('part_of')), 'slots_split': S['slots_split'], 'driven_by': sum(1 for r in out if r.get('driven_by')), 'marks': sum(1 for r in out if r['kind'] == 'mark'), 'marks_named': sum(1 for r in out if r['kind'] == 'mark' and (r.get('measure') or r.get('aria') or r.get('driven_by'))), 'cm_icons': sorted({s for r in out if r['kind'] == 'icon' for s in (r.get('patterns') or []) + r['samples'] if s.startswith('cm-') and len(s) > 3}), 'unproven': sum(1 for r in out if r.get('unproven')), 'from_code': collections.Counter(r['page'] for r in out if r.get('from_code')),
     'door_pages': {p['id']: [p['walked']['snapshots'], sum(p['fields'].values()), len(p['walked']['charts'])] for p in pages if '.work.' in p['id'] or '.why.' in p['id']}, 'fallback_pages': {p['id']: [p['walked']['snapshots'], sum(p['fields'].values())] for p in pages if 'fallback' in p['id']}, 'year_pages': {p['id']: [p['walked']['snapshots'], sum(p['fields'].values())] for p in pages if p['id'].startswith('almanac.year') and 'fallback' not in p['id']},
     'sections': {p['id']: p.get('sections_by_tier') for p in pages if p['id'].startswith(('almanac.day.', 'almanac.month.')) and p.get('sections_by_tier')},
     'snapshots': tot, 'runs': len(S['runs']), 'runs_unfinished': [j for j, R in S['runs'].items() if not R['done']], 'missed': sum(len(R['missed']) for R in S['runs'].values()), 'page_errors': sum(len(R['errs']) for R in S['runs'].values()), 'n_unclassified': S['n_unclassified_distinct'], 'n_noframe': S['n_noframe_distinct'], 'top_noframe': (S['unclassified'] + S['noframe'])[:20], 'where': S['uncl_where'], 'index': S['index'], 'bytes': len(blob.encode()), 'disclosures': S.get('disclosures', []), 'pages_under2': [p['id'] for p in pages if p['walked']['snapshots'] and len(p['walked']['charts']) < 2]}
json.dump(N, open(os.path.join(STAGE, 'summary_numbers.json'), 'w'), ensure_ascii=False, indent=1)
print('pages', len(pages), dict(N['pages_by_kind']), '| obsolete', len(obsolete), '| fields', len(out), dict(N['fields_by_kind']), '| bytes', N['bytes'])
print('text', dict(N['text_by_cls']), '| other', dict(N['other_by_cls']))
