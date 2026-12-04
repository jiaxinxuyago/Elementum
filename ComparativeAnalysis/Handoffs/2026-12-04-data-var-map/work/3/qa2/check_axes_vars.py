"""Check 1: the axes, variables and obsolete blocks of REA_03 against the JSON, row by row."""
from common import *
t3 = open(REA03, encoding='utf-8').read()
TW = {'to_write': 'to write', 'to_home': 'to home', 'part_only': 'part only'}
KIND = {'Primitive': 'primitive', 'Compound': 'compound', 'Computed': 'computed', 'Calendar': 'calendar', 'Pair': 'pair', 'Form': 'form', 'Alternate': 'alternate'}
vars_by_axis = collections.defaultdict(list); binds_by_axis = collections.Counter(); pages_by_var = collections.defaultdict(list)
for v in V:
    vars_by_axis[v['axis']].append(v)
    if v.get('per'): vars_by_axis[v['per']].append(v)
for p in P:
    for f in p['fields']:
        for e in f['vars']:
            binds_by_axis[e['axis']] += 1
            if p['id'] not in pages_by_var[e['var']]: pages_by_var[e['var']].append(p['id'])
def flags_axis(a): return ', '.join(f"NEW_AXIS ({TW[a['new_axis_tier']]})" if f == 'NEW_AXIS' else f for f in a['flags'])

# ================= axes
r = Rep('REA_03 M3 axes against axes.json')
b = block(t3, 'axes').split('\n')
seen = {}
cur = None
empty_list = []
tabs = tables(b)
def label_before(i):
    j = i - 1
    while j >= 0 and not b[j].strip(): j -= 1
    return b[j]
n_cat = 0
for i, head, rows in tabs:
    lab = label_before(i)
    m = re.match(r'^\*\*(\w+) \((\d+)\)\.\*\*', lab)
    if m and m.group(1) in KIND:
        kind = KIND[m.group(1)]
        r.eq(f'{kind} count in heading', int(m.group(2)), len(rows))
        for row in rows:
            c = dict(zip(head, row)); d = uncode(c['Axis'])
            a = next((x for x in A if x['display'] == d), None)
            if not a: r.bad.append(f'catalogue row {d}: no such axis'); continue
            if a['id'] in seen: r.bad.append(f'axis {a["id"]} doubled in the catalogue')
            seen[a['id']] = 1; n_cat += 1
            r.eq(f"{a['id']} kind", kind, a['kind']); r.chk(a['status'] != 'obsolete', f"{a['id']}: obsolete axis in a live table")
            r.eq(f"{a['id']} name", c['Name'], norm(a['name'])); r.eq(f"{a['id']} count", c['Count'], num(a['count']))
            r.eq(f"{a['id']} made of", c.get('Made of', ''), ' × '.join(disp(x) for x in a['of']))
            r.eq(f"{a['id']} folder", uncode(c['Station folder']), a['station_folder'] or '')
            r.eq(f"{a['id']} variables", c['Variables'], num(len(vars_by_axis[a['id']])))
            r.eq(f"{a['id']} bindings", c['Bindings'], num(binds_by_axis[a['id']]))
            r.eq(f"{a['id']} flags", c['Flags'], flags_axis(a))
    elif lab.startswith('**Obsolete ('):
        r.eq('obsolete count in heading', int(re.match(r'^\*\*Obsolete \((\d+)\)', lab).group(1)), len(rows))
        for row in rows:
            c = dict(zip(head, row)); d = uncode(c['Axis']); a = next((x for x in A if x['display'] == d), None)
            if not a: r.bad.append(f'obsolete axis row {d}: no such axis'); continue
            if a['id'] in seen: r.bad.append(f'axis {a["id"]} doubled in the catalogue')
            seen[a['id']] = 1; n_cat += 1
            r.eq(f"{a['id']} status", 'obsolete', a['status'])
            r.eq(f"{a['id']} cells", [c['Name'], c['Count'], c['Made of'], uncode(c['Station folder']), c['Flags']], [norm(a['name']), num(a['count']), ' × '.join(disp(x) for x in a['of']), a['station_folder'] or '', flags_axis(a)])
    elif lab.startswith('**Ids that are not axes'):
        al = AJ['aliases']
        r.eq('alias rows', len(rows), len(al))
        for row, (k, t) in zip(rows, al.items()):
            r.eq(f'alias {k}', [uncode(row[0]), uncode(row[1]), uncode(row[2])], [k, f"{disp(t['axis'])} × {AX[t['axis']]['count']}", t.get('per') or ''])
    elif head == ['Axis', 'Basis', 'Proof of the count']:
        r.eq('basis rows', len(rows), len(A))
        for row, a in zip(rows, A):
            r.eq(f"{a['id']} basis head", uncode(row[0]), f"{a['display']} × {a['count']}")
            want = norm(a['basis']) + (f" Cells cut: {norm(a['unreachable'])}." if a.get('unreachable') else '')
            r.eq(f"{a['id']} basis", row[1], want)
            r.eq(f"{a['id']} proof", row[2], norm(a['count_source']))
    elif head == ['Axis', 'Members']:
        r.eq('member rows', len(rows), len(A))
        for row, a in zip(rows, A):
            r.eq(f"{a['id']} members head", uncode(row[0]), f"{a['display']} × {a['count']}")
            cell = row[1]
            if listed(a):
                want = ', '.join(a['members'])
                r.chk(cell.split('<br>')[0] == norm(want), f"{a['id']} members: [{cell[:200]}] against [{want[:200]}]")
            else:
                first = cell.split('<br>')[0]; sm = four(a)
                rule = norm(a.get('members_rule') or (f"{len(a['members'])} members" if a.get('members') else ''))
                want = rule + ((('' if rule.endswith('.') or not rule else '.') + f" For example: {', '.join(sm[:-1])} to {sm[-1]}.") if sm else '')
                if a.get('members') == [] and first == '0 members': empty_list.append(a['id'])   # NONE: an empty list, printed as "0 members"
                else: r.eq(f"{a['id']} rule and four samples", first, norm(want))
                if a.get('members'): r.chk(len(a['members']) > 30 and a['members'][3] not in first, f"{a['id']}: a class over thirty is printed whole")
            if a.get('member_names'):
                want = 'Names: ' + norm(', '.join(f'{k} = {v}' for k, v in a['member_names'].items()))
                r.chk(want in cell, f"{a['id']} member names differ")
            if a.get('aliases'):
                for k, vs in a['aliases'].items():
                    r.chk(f"{k} = {' = '.join(vs)}" in cell, f"{a['id']} alias of {k} not in the members cell")
            for st in a.get('alias_sets') or []:
                r.chk(f"Alias set `{st['id']}`: {norm(', '.join(st.get('members') or []))}" in cell, f"{a['id']} alias set {st['id']}")
    else: r.bad.append(f'a table I cannot place: {head} after {lab[:60]}')
r.eq('axes in the catalogue tables', n_cat, len(A))
for a in A: r.chk(a['id'] in seen, f"axis {a['id']} missing from the catalogue")
m = re.search(r'^([\d,]+) axes: ([\d,]+) live and ([\d,]+) obsolete', '\n'.join(b), re.M)
r.eq('head counts', (m.group(1), m.group(2), m.group(3)), (num(len(A)), num(sum(1 for a in A if a['status'] != 'obsolete')), num(sum(1 for a in A if a['status'] == 'obsolete'))))
# members_count vs count sanity of what a reader would count
bad = r.done(f'{n_cat} catalogue rows. Printed as "0 members": {empty_list}')

# ================= variables
r = Rep('REA_03 M4 variables against variables.json')
b = block(t3, 'variables').split('\n')
TYPE_HEAD = {}
seenv = collections.Counter()
def src_line(s, with_also=False):
    key = ', '.join(s['key']) if isinstance(s.get('key'), list) else s.get('key')
    parts = [x for x in (s.get('kind'), s.get('path'), key) if x not in (None, '')]
    return ' · '.join(str(x) for x in parts)
def units_cell(v):
    shape = []
    if v['forms'] > 1: shape.append(f"{v['forms']} forms" + (f" by {disp(v['form_axis'])}" if v.get('form_axis') and v['form_axis'] != 'PART' else ''))
    if v['alternates'] > 1: shape.append(f"{v['alternates']} alternates")
    tail = f" ({', '.join(shape)})" if shape else ''
    if v.get('per'): return f"{num(v['units'])} a sign{tail}. {num(v['written'])} written over {v['per_written']} sign{'' if v['per_written'] == 1 else 's'}"
    return f"{num(v['written'])} of {num(v['units'])}{tail}"
def flag_cell(v): return ', '.join(v['flags']) + ((', ' if v['flags'] else '') + f"surface: {v['surface']}" if v.get('surface') else '')
def src_cell(v):
    s = v['source']; out = norm(src_line(s))
    n = len(s.get('also') or [])
    if n: out += f" (and {n} more home{'' if n == 1 else 's'}, listed below)"
    if s.get('twin'): out += ' Station twin: ' + norm(s['twin'] if isinstance(s['twin'], str) else src_line(s['twin']))
    return out
def outcomes(v):
    o = v.get('outcomes')
    def one(x):
        if x.get('axis'): return f"{disp(x['axis'])} × {x['count']}" + (f" ({x['of']})" if x.get('of') else '')
        return f"{x.get('range') or x.get('of') or ''}" + (f" ({x['count']} values)" if x.get('count') else '')
    return norm('. '.join(one(x) for x in o) if isinstance(o, list) else one(o) if o else '')
tabs = tables(b)
def heading_before(i):
    j = i
    while j >= 0 and not b[j].startswith('### '): j -= 1
    return b[j]
order = {a['id']: i for i, a in enumerate(A)}
for i, head, rows in tabs:
    h = heading_before(i)
    m = re.match(r'^### .* · `([a-z.]+)` · ([\d,]+) variables?$', h)
    if m:
        t = m.group(1); r.eq(f'{t} heading count', int(m.group(2).replace(',', '')), len(rows))
        want_list = sorted([v for v in V if v['type'] == t and v['status'] != 'dormant'], key=lambda v: order[v['axis']])
        r.eq(f'{t} rows', len(rows), len(want_list))
        r.eq(f'{t} order of ids', [uncode(x[0]) for x in rows], [v['id'] for v in want_list])
        for row in rows:
            c = dict(zip(head, row)); v = VAR.get(uncode(c['Variable']))
            if not v: r.bad.append(f"variable row {c['Variable']}: not in the source"); continue
            seenv[v['id']] += 1
            r.eq(f"{v['id']} type", t, v['type']); r.eq(f"{v['id']} name", c['Name'], norm(v['name']))
            r.eq(f"{v['id']} axis × count", uncode(c['Axis × count']), shown_var(v)); r.eq(f"{v['id']} stored shown_as", v['shown_as'], shown_var(v))
            r.eq(f"{v['id']} status", c['Status'], v['status']); r.eq(f"{v['id']} flags", c['Flags'], flag_cell(v))
            r.eq(f"{v['id']} source", c['Source'], src_cell(v))
            if t == 'metric': r.eq(f"{v['id']} outcomes", c['What the mark can show'], outcomes(v))
            elif t != 'derived': r.eq(f"{v['id']} units", c['Units'], units_cell(v))
    elif h.startswith('### Dormant'):
        want_list = sorted([v for v in V if v['status'] == 'dormant'], key=lambda v: order[v['axis']])
        r.eq('dormant heading', h, f"### Dormant · {len(want_list)} variables"); r.eq('dormant rows', [uncode(x[0]) for x in rows], [v['id'] for v in want_list])
        for row in rows:
            c = dict(zip(head, row)); v = VAR.get(uncode(c['Variable']))
            if not v: continue
            seenv[v['id']] += 1
            r.eq(f"{v['id']} dormant cells", [uncode(c['Type']), c['Name'], uncode(c['Axis × count']), c['Units'], c['What it waits behind'], c['Flags']], [v['type'], norm(v['name']), shown_var(v), units_cell(v), norm(v.get('waits_behind')), flag_cell(v)])
    elif h.startswith('### Met outside a page'):
        want_list = [v for v in V if v.get('surface') or (v['pages'] and all(q == 'guidance.mentor' for q in v['pages']))]
        r.eq('outside rows', [uncode(x[0]) for x in rows], [v['id'] for v in want_list])
        for row, v in zip(rows, want_list): r.eq(f"{v['id']} outside", [row[1], uncode(row[2]), row[3]], [norm(v['name']), shown_var(v), 'a push notification' if v.get('surface') == 'push' else 'the Mentor is sent it'])
    elif h.startswith('### Words typed in more than one place'):
        want_list = [v for v in V if v['source'].get('also')]
        r.eq('also rows', [uncode(x[0]) for x in rows], [v['id'] for v in want_list])
        for row, v in zip(rows, want_list): r.eq(f"{v['id']} also", [row[1], row[2]], [norm(src_line(v['source'])), norm('. '.join(v['source']['also']))])
    elif h.startswith('### Keys, not content'):
        K = VJ['keys']; r.eq('key rows', len(rows), len(K))
        for row, k in zip(rows, K): r.eq(f"key {k['id']}", [uncode(row[0]), row[1], uncode(row[2]), row[3], row[4]], [k['id'], norm(k['station_path']), disp(k['axis']), num(k['files']), norm(k['steers'])])
    elif h.startswith('### Fixed icons and pictures'):
        fx = VJ['fixed']; want = [[norm(f['name']), 'icon', num(len(f.get('ids') or [])), f['family']] for f in fx['icons']] + [[norm(f['family']), 'picture', num(f.get('files') or 0), f['path']] for f in fx['images']]
        r.eq('fixed rows', [[x[0], x[1], x[2], uncode(x[3])] for x in rows], want)
    else: r.bad.append(f'a table I cannot place under {h}')
for v in V:
    if seenv[v['id']] != 1: r.bad.append(f"variable {v['id']} is in the type tables {seenv[v['id']]} times")
m = re.search(r'^([\d,]+) variables: one table', '\n'.join(b), re.M); r.eq('head count', m.group(1), num(len(V)))
bad += r.done(f'{sum(seenv.values())} variable rows for {len(V)} variables')

# ================= obsolete
r = Rep('REA_03 M6 obsolete against obsolete.json')
b = block(t3, 'obsolete').split('\n'); tabs = tables(b)
ST = ['written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'held_empty', 'axis_obsolete', 'icon_unused', 'image_unused']
seen = collections.Counter()
def axis_of(o):
    if not o.get('axis'): return ''
    d = disp(o['axis']); return f"{d} × {o['count']}" if o.get('count') is not None else d
for i, head, rows in tabs:
    if head == ['Status', 'Rows', 'What it means']:
        r.eq('status table', [(uncode(x[0]), x[1]) for x in rows], [(k, num(sum(1 for o in O if o['status'] == k))) for k in ST]); continue
    j = i
    while not b[j].startswith('### '): j -= 1
    m = re.match(r'^### `(\w+)` · ([\d,]+) rows?$', b[j]); st = m.group(1)
    lst = [o for o in O if o['status'] == st]
    r.eq(f'{st} heading', int(m.group(2).replace(',', '')), len(lst)); r.eq(f'{st} ids in order', [uncode(x[0]) for x in rows], [o['id'] for o in lst])
    every = next((l for l in b[j:i] if l.startswith('Every row: ')), None)
    whys = set(o['why'] for o in lst)
    for row in rows:
        c = dict(zip(head, row)); o = next((x for x in lst if x['id'] == uncode(c['Id'])), None)
        if not o: r.bad.append(f"obsolete row {c['Id']} not in the source under {st}"); continue
        seen[o['id']] += 1
        r.eq(f"{o['id']} what", c['What'], f"{o['what']}, {o['type']}" if o.get('type') else o['what'])
        r.eq(f"{o['id']} axis", uncode(c['Axis × count']), axis_of(o)); r.eq(f"{o['id']} units", c['Units'], num(o['units']) if o.get('units') is not None else '')
        fn = o.get('file_names'); r.eq(f"{o['id']} lives in", c['Lives in'], norm(o['lives_in']) + (('<br>Files: ' + norm(', '.join(fn) if isinstance(fn, list) else fn)) if fn else ''))
        why_col = [k for k in c if k.startswith('Why') or k.startswith('Retired')][0]
        tail = (f" Retired {norm(o['retired'])}." if o.get('retired') else '') + (f" Replaced by: {norm(o['replaced_by'])}." if o.get('replaced_by') else '') + (f" For the owner: {norm(o['for_the_owner'])}" if o.get('for_the_owner') else '')
        if every:
            r.eq(f"{o['id']} shared reason", unesc(every[len('Every row: '):]), norm(o['why'])); r.eq(f"{o['id']} why cell", c[why_col], tail.strip())
        else: r.eq(f"{o['id']} why", c[why_col], norm(norm(o['why']) + tail))
        r.eq(f"{o['id']} flags", c.get('Flags', ''), ', '.join(o.get('flags') or []))
for o in O:
    if seen[o['id']] != 1: r.bad.append(f"obsolete row {o['id']} is printed {seen[o['id']]} times")
m = re.search(r'^([\d,]+) rows: what the app holds', '\n'.join(b), re.M); r.eq('head count', m.group(1), num(len(O)))
fp = PJ.get('folded_pages') or []
fl = [l for l in b if l.startswith('- `')]
r.eq('folded pages', len(fl), len(fp))
for l, f in zip(fl, fp): r.eq('folded line', unesc(l), f"- `{f['id']}` is bound once, on `{f['into']}`. {norm(f['why'])}")
bad += r.done(f'{sum(seen.values())} rows for {len(O)} obsolete rows')
sys.exit(1 if bad else 0)
