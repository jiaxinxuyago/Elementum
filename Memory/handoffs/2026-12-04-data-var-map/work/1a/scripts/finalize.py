# 1A outputs: pages.json, fields_raw.json, walk_log.txt, summary_numbers.json from the staged fields.
# usage: python3 finalize.py <stage dir> <work dir>
import sys, json, os, re, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import registry, naming
STAGE, WORK = sys.argv[1:3]
F = json.load(open(os.path.join(STAGE, 'fields_stage.json'))); S = json.load(open(os.path.join(STAGE, 'stats.json')))
APP = '/home/user/elementum/Elementum_App/'
def component_at(file, line):
    try: L = open(APP + file, encoding='utf8').read().split('\n')
    except Exception: return ''
    for i in range(min(line, len(L)) - 1, -1, -1):
        m = re.match(r'\s*(?:export\s+)?(?:default\s+)?(?:function\s+([A-Z]\w*)|const\s+([A-Z]\w*)\s*=\s*(?:React\.)?(?:memo\(|forwardRef\()?\s*(?:function|\(|[a-z{]))', L[i])
        if m: return m.group(1) or m.group(2)
    return ''
byp = collections.defaultdict(list)
for r in F: byp[r['page']].append(r)
SHARED = re.compile(r'(V5Reader|InkMarks|inkDot|paperFit|ReadingSprite|icons/|App\.jsx|shared/)')
pages = []
for pid, P in S['pages'].items():
    name, kind, reach = registry.lookup(pid)
    fl = byp.get(pid, [])
    votes = collections.Counter(); lines = collections.defaultdict(list)
    for r in fl:
        c = r.get('code')
        if not c: continue
        f, ln = c.rsplit(':', 1)
        if SHARED.search(f): continue
        votes[f] += 1; lines[f].append(int(ln))
    files = [f for f, _ in votes.most_common(3)]
    comp = ''
    if files:
        cs = collections.Counter(component_at(files[0], ln) for ln in lines[files[0]]); cs.pop('', None)
        comp = ', '.join(c for c, _ in cs.most_common(3))
    ov = registry.file_override(pid)
    if ov and (not files or ov[0] not in files[:1]):
        files = [ov[0]] + [f for f in files if f != ov[0]]; comp = ov[1]
    elif ov and not comp: comp = ov[1]
    tiers = [t for t in ('free', 'seeker', 'advisor') if P['tiers'].get(t)]
    kc = collections.Counter(r['kind'] for r in fl)
    pages.append({'id': pid, 'name': name, 'kind': kind, 'component': comp, 'file': files[0] if files else '', 'other_files': files[1:], 'reach': reach, 'tiers': tiers, 'walked': {'snapshots': P['snaps'], 'by_tier': P['tiers'], 'charts': P['charts'], 'dates': len(P['dates']), 'subs': P['subs'], 'states': P['states']}, 'fields': dict(kc)})
order = ['firstrun', 'revelation', 'reading', 'guidance', 'codex', 'almanac', 'compat', 'profile', 'upgrade', 'app', 'legacy']
pages.sort(key=lambda p: (order.index(p['id'].split('.')[0]) if p['id'].split('.')[0] in order else 99, p['id']))
json.dump({'made': 'work/1a/scripts (walk.mjs, build.py, finalize.py)', 'design': 'new (switch on)', 'pages': pages}, open(os.path.join(WORK, 'pages.json'), 'w'), ensure_ascii=False, indent=1)
# fields: compact records
out = []
for r in F:
    o = {'page': r['page'], 'field': naming.field_name(r), 'kind': r['kind'], 'ord': r['ord'], 'sel': r['sel'], 'y': r['y'], 'cls': r['cls'], 'tiers': r['tiers'], 'seen': [r['snaps'], r['of']], 'nvals': r['nvals'], 'samples': r['samples']}
    for k in ('mix', 'station', 'station_part', 'station_hint', 'labels', 'label_src', 'code', 'frame', 'patterns', 'npat', 'via', 'aria', 'evidence', 'pct', 'tap'):
        if r.get(k) not in (None, [], {}): o[k] = r[k]
    if o.get('mix') and len(o['mix']) == 1: del o['mix']
    out.append(o)
blob = json.dumps({'note': 'One record per field: a distinct slot of a page template. sel is the DOM evidence (class path, nearest classes first from the right). cls for text: STATION, LABEL, DERIVED, CODE-BUILT (frame found in source), CODE-DRAWN (only the drawing line found), UNCLASSIFIED. cls for icon, image, mark: FIXED or VARIES across the walk. seen is [snapshots that show it, snapshots of the page]. station lists [family, distinct values matched, one example file#key].', 'fields': out}, ensure_ascii=False, separators=(',', ':'))
if len(blob.encode()) > 1_950_000:
    for o in out:
        o['samples'] = [s[:90] for s in o['samples'][:2]]
        if 'station' in o: o['station'] = [[a, b, c[:70]] for a, b, c in o['station'][:5]]
        for k in ('evidence', 'aria', 'patterns', 'labels'):
            if k in o: o[k] = [str(x)[:70] for x in o[k][:4]]
    blob = json.dumps({'note': 'One record per field. See SUMMARY.md for the keys.', 'fields': out}, ensure_ascii=False, separators=(',', ':'))
open(os.path.join(WORK, 'fields_raw.json'), 'w').write(blob)
# walk log
L = []
L.append('1A WALK LOG'); L.append(''); L.append('== per run ==')
tot = 0
for job, R in sorted(S['runs'].items()):
    tot += R['snaps']; L.append(f"{job.ljust(34)} snapshots {str(R['snaps']).rjust(4)}  finished {'yes' if R['done'] else 'NO'}  missed {len(R['missed'])}  page errors {len(R['errs'])}")
    for m in R['missed'][:6]: L.append('    missed: ' + m[:200])
    for m in R['errs'][:4]: L.append('    page error: ' + m[:200])
L.append(f"TOTAL snapshots {tot} in {len(S['runs'])} runs"); L.append(''); L.append('== per page ==')
for p in pages:
    w = p['walked']; L.append(f"{p['id'].ljust(40)} snapshots {str(w['snapshots']).rjust(4)}  free {str(w['by_tier'].get('free', 0)).rjust(3)} seeker {str(w['by_tier'].get('seeker', 0)).rjust(3)} advisor {str(w['by_tier'].get('advisor', 0)).rjust(3)}  charts {len(w['charts'])}  dates {w['dates']}  fields {sum(p['fields'].values())}")
L.append(''); L.append('== reader page counts and notes, per run ==')
for job, R in sorted(S['runs'].items()):
    for x in R['log']: L.append(f"{job.ljust(30)} {x[:170]}")
L.append(''); L.append('== doors found by tapping (label | button | effect | where it leads) ==')
seen = set()
for job, R in sorted(S['runs'].items()):
    for d in R['doors']:
        k = (d['label'], d['p'].split(' > ')[-1], d.get('eff'))
        if k in seen: continue
        seen.add(k); L.append(f"{d['label'].ljust(26)} | {d['p'].split(' > ')[-1][:44].ljust(44)} | {str(d.get('eff')).ljust(8)} | {(d.get('ov') or d.get('to') or d.get('t') or '')[:90]}")
open(os.path.join(WORK, 'walk_log.txt'), 'w').write('\n'.join(L) + '\n')
# numbers for the summary
kinds = collections.Counter(p['kind'] for p in pages)
fk = collections.Counter(r['kind'] for r in out); fc = collections.Counter(r['cls'] for r in out)
tk = collections.Counter(r['cls'] for r in out if r['kind'] == 'text')
vals = collections.Counter()
for r in F:
    if r['kind'] == 'text':
        for k, v in (r.get('mix') or {r['cls']: r['nvals']}).items(): vals[k] += v
json.dump({'pages': len(pages), 'pages_by_kind': kinds, 'fields': len(out), 'fields_by_kind': fk, 'fields_by_cls': fc, 'text_fields_by_cls': tk, 'text_values_by_cls': vals, 'snapshots': tot, 'runs': len(S['runs']), 'runs_unfinished': [j for j, R in S['runs'].items() if not R['done']], 'missed': sum(len(R['missed']) for R in S['runs'].values()), 'page_errors': sum(len(R['errs']) for R in S['runs'].values()), 'n_unclassified': S['n_unclassified_distinct'], 'n_noframe': S['n_noframe_distinct'], 'top_unclassified': S['unclassified'][:20], 'top_noframe': S['noframe'][:20], 'where': S['uncl_where'], 'index': S['index'], 'bytes': len(blob.encode()), 'disclosures': S.get('disclosures', []), 'families': len({a for r in F for a, b, c in r.get('station', [])}), 'families_station': len({a for r in F for a, b, c in r.get('station', []) if not a.startswith('code:')}), 'pages_list': [[p['id'], p['kind'], p['walked']['snapshots'], len(p['tiers']), len(p['walked']['charts'])] for p in pages]}, open(os.path.join(STAGE, 'summary_numbers.json'), 'w'), ensure_ascii=False, indent=1)
print('pages', len(pages), dict(kinds), '| fields', len(out), dict(fk), '| bytes', len(blob.encode()))
