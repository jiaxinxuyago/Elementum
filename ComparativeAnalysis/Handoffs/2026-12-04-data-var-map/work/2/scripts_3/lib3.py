# 2P3 bookkeeping (the Almanac hub, day and month, and compatibility).
# Page definitions call P(), F(), N(), ROUTE(). build() writes every output of builder 3 again from them.
# A field claims raw census rows by matcher (R), not by number, so shared sections are defined once.
import json, os, glob, re, datetime
W = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/'
OUT = W + '2/'
RAW = json.load(open(W + '1a/fields_raw.json'))['fields']
PG = json.load(open(W + '1a/pages.json'))
MINE = ('almanac.hub', 'almanac.day', 'almanac.month', 'compat.')
META = {p['id']: p for p in PG['pages']}
ORDER = [p['id'] for p in PG['pages'] if p['id'].startswith(MINE)]
ROWS = [r for r in RAW if r['page'].startswith(MINE)]
BASEV = {x['id']: x for x in json.load(open(OUT + 'base/variables.json'))['variables']}
AXES = {x['id']: x for x in json.load(open(OUT + 'base/axes.json'))['axes']}
OTHERS = {}
for f in sorted(glob.glob(OUT + 'vars_needed_*.json')):
    if f.endswith('_3.json'): continue
    try:
        j = json.load(open(f))
        for x in (j.get('variables') if isinstance(j, dict) else j): OTHERS.setdefault(x['id'], x)
    except Exception as e: print('could not read', f, e)
NEED = {}; AXNEED = {}; PAGES = {}; ROUTES = []; FOLDED = []
DATA_CLS = ('VARIES', 'STATION', 'DERIVED', 'CODE-BUILT', 'CODE-DRAWN', 'UNPROVEN')

def AX(id, name, kind, count, members, basis, count_source, flags, flag_note, of=None):
    AXNEED[id] = {'id': id, 'display': id, 'name': name, 'kind': kind, 'count': count, 'members': members, 'of': of or [], 'basis': basis,
                  'count_source': count_source, 'station_folder': None, 'status': 'live', 'flags': flags, 'flag_note': flag_note}
def axis(id): return AXES.get(id) or AXNEED.get(id)
def N(id, type, name, ax, source, proof, forms=1, form_axis=None, alternates=1, units=None, written=None, status='live', outcomes=None, flags=None, flag_note=None, notes=''):
    if id in BASEV: raise SystemExit('already in base: ' + id)
    if id in OTHERS: raise SystemExit('another builder already proposes it, reuse: ' + id)
    a = axis(ax)
    if a is None: raise SystemExit('axis not known: ' + ax)
    count = a['count']
    u = units if units is not None else count * forms * alternates
    fl = list(flags or []); fn = dict(flag_note or {})
    for x in a.get('flags', []):
        if x not in fl: fl.append(x); fn.setdefault(x, ax + ': ' + (a.get('flag_note') or {}).get(x, ''))
    r = {'id': id, 'type': type, 'name': name, 'axis': ax, 'count': count, 'forms': forms, 'form_axis': form_axis, 'alternates': alternates, 'units': u,
         'written': (u if written is None else written), 'status': status, 'source': source}
    if outcomes is not None: r['outcomes'] = outcomes
    r.update({'pages': [], 'flags': fl, 'flag_note': fn, 'notes': notes, 'proof': proof})
    NEED[id] = r
def var(id): return BASEV.get(id) or NEED.get(id) or OTHERS.get(id)

def R(sel=None, kind=None, cls=None, st=None, smp=None, src=None, opt=False, notcls=None):
    return dict(sel=sel, kind=kind, cls=cls, st=st, smp=smp, src=src, opt=opt, notcls=notcls)
def hit(m, r):
    if m['src'] and r['page'] != m['src']: return False
    if m['sel'] and not re.search(m['sel'], r['sel']): return False
    if m['kind'] and r['kind'] not in ((m['kind'],) if isinstance(m['kind'], str) else m['kind']): return False
    if m['cls'] and r.get('cls') not in ((m['cls'],) if isinstance(m['cls'], str) else m['cls']): return False
    if m['notcls'] and r.get('cls') in ((m['notcls'],) if isinstance(m['notcls'], str) else m['notcls']): return False
    if m['st'] and not re.search(m['st'], ' '.join(x[0] for x in (r.get('station') or []))): return False
    if m['smp']:
        vals = [x if isinstance(x, str) else json.dumps(x, ensure_ascii=False) for x in (r.get('labels') or []) + (r.get('samples') or [])]
        if not any(re.search(m['smp'], v) for v in vals): return False
    return True
def F(name, type, vars, match, frm='free', locked=None, singleton=False, note='', flags=None, first=False, share=False):
    return dict(first=first, share=share, name=name, type=type, vars=vars, match=match if isinstance(match, list) else [match], frm=frm, locked=locked or [], singleton=singleton, note=note, flags=flags or [])
def FX(match, lst=None, name=None):
    """a row that goes to a fixed list by decision (a data class that is in truth fixed), with a name if the raw value is not fit to print"""
    return dict(match=match if isinstance(match, list) else [match], lst=lst, name=name)
def P(id, signal, fields, fx=(), note=None, tiers=None, labels_extra=(), name=None):
    if id in PAGES: raise SystemExit('page twice: ' + id)
    PAGES[id] = dict(signal=signal, fields=fields, fx=list(fx), note=note, tiers=tiers, labels_extra=list(labels_extra), name=name)
def ROUTE(raw_page, match, target):
    ROUTES.append((raw_page, match, target))
def FOLD(raw_page, into, why):
    FOLDED.append({'id': raw_page, 'into': into, 'why': why}); ROUTES.append((raw_page, None, into))

def clean(s): return s.replace('—', ',').replace(';', ',') if isinstance(s, str) else s
MARK_NAMES = [(r'lf-prog', 'Reader progress dots'), (r'ink-thread', 'Thread line (the track a bead sits on)'), (r'ink-level$', 'Stroke track of a level mark'),
              (r'ink-ring', 'Brush ring'), (r'ink-count', 'Bead row')]
ICON_NAMES = {'svg:1hrjplv': 'inline: the Advice brush', 'svg:1wffoma': 'sign-void', 'svg:igsspd': 'inline: the wheel window of a scroll picker', 'cm-': 'cm-chemistry, cm-comfort, cm-trust, cm-growth, cm-lasting, cm-gives, cm-leads'}

def build(write=True):
    errs = []; target = {}
    for r in ROWS:
        t = r['page']
        for rp, m, tg in ROUTES:
            if rp == r['page'] and (m is None or hit(m, r)): t = tg; break
        target.setdefault(t, []).append(r)
    pages = []; trace = []; ledger = []
    for pid in ORDER:
        if pid not in PAGES:
            continue
        d = PAGES[pid]; meta = META[pid]; rows = sorted(target.get(pid, []), key=lambda r: (r['page'] != pid, r['page'], r['ord']))
        used = {}; fields = []; names = set(); shared = {}
        claimed = {}
        for f in sorted(d['fields'], key=lambda f: (f['share'], not f['first'])):
            mine = []
            for m in f['match']:
                got = [r for r in rows if (f['share'] or (r['page'], r['ord']) not in used) and hit(m, r)]
                if not got and not m['opt']: errs.append(f'{pid} / {f["name"]}: a matcher finds no raw row: {json.dumps({k: v for k, v in m.items() if v}, ensure_ascii=False)}')
                for r in got:
                    if not f['share']: used[(r['page'], r['ord'])] = f['name']
                    mine.append(r)
            claimed[f['name']] = mine
        for f in d['fields']:
            if f['name'] in names: errs.append(f'{pid}: field name twice: {f["name"]}')
            names.add(f['name'])
            mine = sorted(claimed[f['name']], key=lambda r: (r['page'] != pid, r['page'], r['ord']))
            vs = []; flags = list(f['flags']); fnotes = []
            for item in f['vars']:
                it = {'var': item} if isinstance(item, str) else dict(item)
                v = var(it['var'])
                if not v: errs.append(f'{pid} / {f["name"]}: unknown var {it["var"]}'); continue
                axid = it.get('axis') or v['axis']; a = axis(axid)
                if a is None: errs.append(f'{pid} / {f["name"]}: axis {axid} not known'); continue
                e = {'var': it['var'], 'axis': axid, 'count': a['count']}
                for k in ('when', 'part'):
                    if it.get(k): e[k] = clean(it[k])
                if v.get('status') == 'planned': e['status'] = 'planned'
                vs.append(e)
                for fl in list(v.get('flags', [])) + list(a.get('flags', [])):
                    if fl not in flags: flags.append(fl)
                    if not any(l.startswith(fl + ':') for l in fnotes):
                        t = (v.get('flag_note') or {}).get(fl) or (a.get('flag_note') or {}).get(fl) or ''
                        t = t.split('. ')[0].strip().rstrip('.')
                        fnotes.append(fl + ': ' + t if t else fl + ':')
            for fl in f['flags']:
                if not any(l.startswith(fl + ':') for l in fnotes) and fl + ':' not in f['note']: errs.append(f'{pid} / {f["name"]}: flag {fl} has no reason in the note')
            if not mine: errs.append(f'{pid} / {f["name"]}: no raw row'); continue
            if not vs: errs.append(f'{pid} / {f["name"]}: no vars')
            own = [r for r in mine if r['page'] == pid] or mine
            note = f['note']
            if fnotes: note = (note + ' ' if note else '') + ' '.join(x.rstrip('.') + '.' for x in fnotes)
            rec = {'field': f['name'], 'vars': vs, 'type': f['type'], 'from': f['frm']}
            if f['locked']: rec['locked_for'] = f['locked']
            rec.update({'singleton': f['singleton'], 'sel': own[0]['sel'], 'flags': flags, 'note': clean(note)})
            fields.append(rec)
            if f['share']:
                for r in mine: shared.setdefault((r['page'], r['ord']), []).append(f['name'])
                continue
            for r in mine:
                t = {'page': r['page'], 'ord': r['ord'], 'to': 'field', 'field': f['name'], 'folded': len(mine) > 1}
                if r['page'] != pid: t['at'] = pid
                trace.append(t)
        for t in trace:
            if t.get('to') == 'field' and (t.get('at') or t['page']) == pid and (t['page'], t['ord']) in shared: t['also'] = shared[(t['page'], t['ord'])]
        fixed = {'labels': [], 'icons': [], 'images': [], 'marks': []}
        def add(lst, v):
            if v not in fixed[lst]: fixed[lst].append(v)   # an interface string is kept as the page prints it
        fxused = {}
        for x in d['fx']:
            for m in x['match']:
                got = [r for r in rows if (r['page'], r['ord']) not in used and (r['page'], r['ord']) not in fxused and hit(m, r)]
                if not got and not m['opt']: errs.append(f'{pid}: a fixed matcher finds no raw row: {json.dumps({k: v for k, v in m.items() if v}, ensure_ascii=False)}')
                for r in got: fxused[(r['page'], r['ord'])] = x
        for r in rows:
            k = (r['page'], r['ord'])
            if k in used: continue
            x = fxused.get(k)
            if r.get('cls') in DATA_CLS and not x:
                errs.append(f'{pid}: raw {r["page"]} ord {r["ord"]} is {r["cls"]}, has no field and no fixed decision: {r["sel"][-60:]} {str(r.get("samples"))[:70]}')
            lst = (x or {}).get('lst') or {'text': 'labels', 'icon': 'icons', 'image': 'images', 'mark': 'marks'}[r['kind']]
            if x and x.get('name'): vals = x['name'] if isinstance(x['name'], list) else [x['name']]
            elif r['kind'] == 'mark':
                vals = [next((n for rx, n in MARK_NAMES if re.search(rx, r['sel'])), None)]
                if not vals[0]: errs.append(f'{pid}: fixed mark with no name: {r["page"]} ord {r["ord"]} {r["sel"][-60:]}'); vals = []
            else:
                vals = r.get('labels') or r.get('samples') or []
                pats = r.get('patterns') or []
                if r['kind'] in ('icon', 'image') and pats:
                    if all('{' not in p and '#' not in p for p in pats) and len(pats) >= len(vals): vals = pats
                    elif len(pats) == 1 and '{el}' in pats[0] and '#' not in pats[0]: vals = [pats[0].replace('{el}', e) for e in ('wood', 'fire', 'earth', 'metal', 'water')]
                vals = [ICON_NAMES.get(v, v) for v in vals]
            for v in vals: add(lst, v)
            t = {'page': r['page'], 'ord': r['ord'], 'to': 'fixed', 'list': lst}
            if r['page'] != pid: t['at'] = pid
            trace.append(t)
        for l in d['labels_extra']: add('labels', l)
        rec = {'id': pid, 'name': d['name'] or meta['name'], 'area': pid.split('.')[0], 'kind': meta['kind'], 'component': meta['component'], 'file': meta['file'],
               'reach': meta['reach'], 'tiers': d['tiers'] or meta['tiers'], 'signal': d['signal'], 'fields': fields, 'fixed': fixed}
        if d['note']: rec['note'] = clean(d['note'])
        pages.append(rec); ledger.append((pid, len(fields), len(rows)))
    # every raw row has a place
    seen = {(t['page'], t['ord']) for t in trace}
    done_raw = set(PAGES) | {x['id'] for x in FOLDED}
    for r in ROWS:
        if r['page'] in done_raw and (r['page'], r['ord']) not in seen:
            tg = next((tgx for rp, m, tgx in ROUTES if rp == r['page'] and (m is None or hit(m, r))), r['page'])
            if tg in PAGES: errs.append(f'no place: {r["page"]} ord {r["ord"]}')
    if write:
        json.dump({'pages': pages, 'folded_pages': FOLDED}, open(OUT + 'pages_3.json', 'w'), ensure_ascii=False, indent=2)
        json.dump({'trace': trace}, open(OUT + 'trace_3.json', 'w'), ensure_ascii=False, indent=1)
        json.dump({'variables': list(NEED.values()), 'axes_needed': list(AXNEED.values())}, open(OUT + 'vars_needed_3.json', 'w'), ensure_ascii=False, indent=2)
        stamp = datetime.datetime.utcnow().strftime('%H:%M'); old = {}
        if os.path.exists(OUT + 'PROGRESS_3.md'):
            for l in open(OUT + 'PROGRESS_3.md'):
                mm = re.match(r'- (\S+) done (\S+)', l)
                if mm: old[mm.group(1)] = mm.group(2)
        with open(OUT + 'PROGRESS_3.md', 'w') as fh:
            fh.write('# 2P3 progress\n\nOne line a page, in the order of work/1a/pages.json. The page definitions are scripts in work/2/scripts_3 (lib3.py, defs_vars.py, p_almanac.py, p_compat.py). `python3 build3.py` writes every output again from them, and `python3 ../check_3.py` tests them.\n\n')
            for pid, nf, nr in ledger: fh.write(f'- {pid} done {old.get(pid, stamp)} ({nf} fields, {nr} raw rows)\n')
            for x in FOLDED: fh.write(f'- {x["id"]} folded into {x["into"]} (no page of its own, QA2 note 10)\n')
            left = [p for p in ORDER if p not in PAGES and p not in {x["id"] for x in FOLDED}]
            fh.write('\nLeft: ' + (', '.join(left) if left else 'none') + '\n')
    return errs, pages, trace
