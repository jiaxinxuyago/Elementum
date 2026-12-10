# Builder 2P2: the page records of guidance.* and codex.*.
# Each page file in this folder calls page(...). build.py runs them all and writes the outputs.
import json, re, os, glob
HERE = os.path.dirname(os.path.abspath(__file__))
W = os.path.dirname(HERE)                       # work/2
W1 = os.path.join(os.path.dirname(W), '1a')
RAWALL = json.load(open(os.path.join(W1, 'fields_raw.json')))['fields']
PAGES1 = {p['id']: p for p in json.load(open(os.path.join(W1, 'pages.json')))['pages']}
MINE = [pid for pid in PAGES1 if pid.startswith(('guidance.', 'codex.'))]
RAW = {}
for r in RAWALL:
    if r['page'] in PAGES1 and r['page'].startswith(('guidance.', 'codex.')):
        RAW.setdefault(r['page'], {})[r['ord']] = r
_b = json.load(open(os.path.join(W, 'base', 'variables.json')))
BASE = {v['id']: v for v in _b['variables']}
AXES = {a['id']: a for a in json.load(open(os.path.join(W, 'base', 'axes.json')))['axes']}
NEEDED = {}
OTHERS = {}
for _n in (1, 3, 4):
    _f = os.path.join(W, 'vars_needed_%d.json' % _n)
    if os.path.exists(_f):
        try:
            _d = json.load(open(_f))
            for _v in _d['variables']: OTHERS[_v['id']] = _v
            for _a in _d.get('axes_needed') or []: AXES.setdefault(_a['id'], dict(_a, proposed_by=_n))
        except Exception as e: print('could not read', _f, e)
OUT = {}      # page id -> record
TRACE = []
TIER_ORDER = ['free', 'seeker', 'advisor']

def need(id, type, name, axis, count, source, proof, forms=1, form_axis=None, alternates=1, units=None, written=None, status='live', flags=None, notes='', outcomes=None, new_axis=None):
    """A variable the base does not hold."""
    if id in BASE: raise SystemExit('already in base: ' + id)
    if axis not in AXES and not new_axis: raise SystemExit('axis not in base: %s (%s)' % (axis, id))
    fl = list(flags or [])
    for f in (AXES.get(axis, {}).get('flags') or []):
        if f not in fl: fl.append(f)
    if source.get('kind') == 'code' and type.startswith('text') and 'NOT_IN_STATION' not in fl: fl.append('NOT_IN_STATION')
    u = units if units is not None else count * forms * alternates
    v = {'id': id, 'type': type, 'name': name, 'axis': axis, 'count': count, 'forms': forms, 'form_axis': form_axis, 'alternates': alternates,
         'units': u, 'written': (written if written is not None else (0 if type in ('metric', 'derived') else u)), 'status': status, 'source': source}
    if outcomes: v['outcomes'] = outcomes
    fn = {}
    for f in fl:
        fn[f] = (AXES.get(axis, {}).get('flag_note') or {}).get(f) or {'NOT_IN_STATION': 'The text lives in code and has no station file (ruling 12)'}.get(f, '')
    v.update({'pages': [], 'flags': fl, 'flag_note': fn, 'notes': notes, 'proof': proof})
    if new_axis: v['proposed_axis'] = new_axis
    NEEDED[id] = v
    return id

def var(id):
    return BASE.get(id) or NEEDED.get(id) or OTHERS.get(id)

def V(id, when=None, axis=None, count=None):
    v = var(id)
    if not v: raise SystemExit('unknown var: ' + id)
    d = {'var': id, 'axis': axis or v['axis'], 'count': count if count is not None else v['count']}
    if when: d['when'] = when
    return d

FLAG_WHY = {}
def _flags(vars_):
    fl = []; why = {}
    for d in vars_:
        v = var(d['var'])
        for f in (v.get('flags') or []) + (AXES.get(d['axis'], {}).get('flags') or []):
            if f not in fl: fl.append(f)
            if f not in why:
                why[f] = (v.get('flag_note') or {}).get(f) or (AXES.get(d['axis'], {}).get('flag_note') or {}).get(f) or ''
    return fl, why

def F(name, vars, type, ords=(), frm=None, locked_for=None, singleton=False, sel=None, note='', flags=None, why=None):
    return {'field': name, 'vars': [V(x) if isinstance(x, str) else x for x in vars], 'type': type, 'ords': list(ords), 'from': frm, 'locked_for': locked_for or [],
            'singleton': singleton, 'sel': sel, 'note': note, 'xflags': flags or [], 'why': why or {}}

def R(a, b):
    return list(range(a, b + 1))

def tail(sel, n=2):
    return ' > '.join(sel.split(' > ')[-n:])

# the reader's chrome, the same on every page a card reader turns
def chrome_rules(r):
    s = r['sel']; t = tail(s, 2); k = r['kind']
    if 'plateimg' in t: return ('fixed', 'images')
    if 'span.bico > svg' in t: return ('fixed', 'icons')
    if 'button.backrow' in t: return ('fixed', 'labels')
    if 'div.lf-prog' in t or 'div.lf-meta' in t: return ('field', 'Reader progress (page k of n, minutes)')
    if 'button.lf-nav' in t: return ('fixed', 'icons')
    if 'span.lf-hint' in t: return ('fixed', 'labels')
    if 'button.dpp-codex' in t: return ('fixed', 'icons' if k == 'icon' else 'labels')
    if 'dpp-lockbtn' in t: return ('fixed', 'labels')
    if 'span.lf-ney' in t: return ('fixed', 'labels')
    if 'span.lf-nart' in t: return ('fixed', 'images')
    if 'span.readcirc' in t: return ('fixed', 'icons')
    return None

def signal_text(sg):
    """One sentence for the page finder, from the parts."""
    if not isinstance(sg, dict): return sg
    out = ['route %s' % sg['route']]
    if sg.get('journey_screen'): out.append('journey screen div.jscreen.active[data-screen="%s"]' % sg['journey_screen'])
    if sg.get('reader'): out.append('reader div.lf[data-leaf="%s"]' % sg['reader'])
    if sg.get('page_unit'): out.append('the page in view is one %s' % sg['page_unit'])
    if sg.get('tab'): out.append('with the tab "%s" on' % sg['tab'])
    if sg.get('eyebrow'): out.append('whose eyebrow (span.paper-ey) reads "%s"' % sg['eyebrow'])
    if sg.get('selector'): out.append('told by %s' % sg['selector'])
    t = '. '.join(out) + '.'
    if sg.get('route_note'): t += ' ' + sg['route_note'].rstrip('.') + '.'
    return t

def page(id, fields, fixed=(), signal=None, name=None, kind=None, extra_fixed=None, chrome=True, notes=None, fixed_note=None, rules=None, keep=(), declared=False):
    p1 = PAGES1[id]; raw = RAW.get(id, {})
    import copy
    fields = [copy.deepcopy(f) for f in fields]; fixed = list(fixed)
    if rules:
        taken = set(o for f in fields for o in f['ords']) | set(fixed)
        byname = {f['field']: f for f in fields}
        for o in sorted(raw):
            if o in taken: continue
            r = raw[o]
            for rule in rules:
                rx, target = rule[0], rule[1]; pred = rule[2] if len(rule) > 2 else None
                if not re.search(rx, r['sel']): continue
                if pred and not pred(r): continue
                if target == 'fixed': fixed.append(o)
                elif target is None: pass
                else:
                    if target not in byname: raise SystemExit('%s: rule names no field: %s' % (id, target))
                    byname[target]['ords'].append(o)
                break
        fields = [f for f in fields if f['ords'] or f['field'] in keep]
    assigned = {}
    for f in fields:
        for o in f['ords']:
            if o in assigned: raise SystemExit('%s ord %s assigned twice (%s, %s)' % (id, o, assigned[o], f['field']))
            if o not in raw: raise SystemExit('%s: no raw ord %s' % (id, o))
            assigned[o] = ('field', f['field'])
    for o in fixed:
        if o in assigned: raise SystemExit('%s ord %s assigned twice (fixed)' % (id, o))
        if o not in raw: raise SystemExit('%s: no raw ord %s' % (id, o))
        r = raw[o]; assigned[o] = ('fixed', {'text': 'labels', 'icon': 'icons', 'image': 'images', 'mark': 'marks'}[r['kind']])
    chrome_fields = {}
    if chrome:
        for o, r in raw.items():
            if o in assigned: continue
            c = chrome_rules(r)
            if not c: continue
            assigned[o] = c
            if c[0] == 'field': chrome_fields.setdefault(c[1], []).append(o)
    fields = list(fields)
    for nm, ords in chrome_fields.items():
        if nm.startswith('Reader progress'):
            fields.append(F(nm, ['derived.reader_progress'], 'derived', ords, note='The dots and the line "k of n · m min" of the card reader. The page count and the minutes change with the chart and the tier.'))
    missing = [o for o in sorted(raw) if o not in assigned]
    if missing:
        print('UNASSIGNED on %s: %s' % (id, missing))
    names = [f['field'] for f in fields]
    dup = set(n for n in names if names.count(n) > 1)
    if dup: raise SystemExit('%s: field name twice: %s' % (id, dup))
    fx = {'labels': [], 'icons': [], 'images': [], 'marks': []}
    def add(lst, x):
        if x not in fx[lst]: fx[lst].append(x)
    for o in sorted(raw):
        a = assigned.get(o)
        if not a: continue
        r = raw[o]
        if a[0] == 'fixed':
            vals = r.get('labels') or r.get('patterns') or r['samples']
            if r['kind'] == 'mark': vals = [r['field']]
            if r['kind'] == 'image': vals = [('ground plate (inline jpeg)' if str(x).startswith('data:') else x) for x in (r['samples'] if r.get('nvals') == 1 else vals)]
            for x in vals:
                add(a[1], x)
                if isinstance(x, str) and x.startswith('YOUR READING · ') and 'button.backrow' in r['sel']: add(a[1], 'GUIDANCE · ' + x[len('YOUR READING · '):])
            TRACE.append({'page': id, 'ord': o, 'to': 'fixed', 'list': a[1]})
        else:
            TRACE.append({'page': id, 'ord': o, 'to': 'field', 'field': a[1], 'folded': sum(1 for x in assigned.values() if x == a) > 1})
    for lst, vals in (extra_fixed or {}).items():
        for x in vals: add(lst, x)
    out_fields = []
    order = []
    for f in fields:
        ords = sorted(f['ords'])
        y = min([raw[o]['y'] for o in ords]) if ords else 10 ** 6
        order.append((y, len(order), f))
    for _, _, f in (order if declared else sorted(order, key=lambda t: (t[0], t[1]))):
        ords = sorted(f['ords'])
        tiers = set()
        for o in ords:
            tiers |= set(k for k, v in raw[o]['tiers'].items() if v)
        frm = f['from'] or next((t for t in TIER_ORDER if t in tiers), None) or p1['tiers'][0]
        sel = f['sel'] or (raw[ords[0]]['sel'] if ords else None)
        fl, why = _flags(f['vars'])
        for x in f['xflags']:
            if x not in fl: fl.append(x)
        why.update(f['why'])
        note = f['note']
        fw = ' '.join('%s: %s' % (k, why[k].rstrip('.') + '.') for k in fl if why.get(k))
        rec = {'field': f['field'], 'vars': f['vars'], 'type': f['type'], 'from': frm, 'locked_for': f['locked_for'], 'singleton': bool(f['singleton']), 'sel': sel, 'flags': fl,
               'note': (note + (' ' if note and fw else '') + fw).strip()}
        out_fields.append(rec)
    rec = {'id': id, 'name': name or p1['name'], 'area': id.split('.')[0], 'kind': kind or p1['kind'], 'component': p1.get('component'), 'file': p1.get('file'),
           'reach': p1.get('reach'), 'tiers': p1.get('tiers'), 'signal': signal_text(signal), 'fields': out_fields, 'fixed': fx}
    if isinstance(signal, dict): rec['signal_parts'] = signal
    if notes: rec['note'] = notes
    OUT[id] = rec
    return rec
