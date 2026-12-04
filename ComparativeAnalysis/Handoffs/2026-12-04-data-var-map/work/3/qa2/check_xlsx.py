"""Check 2: the workbook, every sheet, cell by cell for Pages, Variables, Axes and Obsolete. Read with openpyxl. Reads only."""
from common import *
import openpyxl
X = ROOT + '/Reading/Database/REA_03_generation_schema.xlsx'
wb = openpyxl.load_workbook(X)   # formulas kept as written
r = Rep('workbook: shape')
want_sheets = ['Flags', 'Pages', 'Variables', 'Axes', 'Axis members', 'By axis', 'Obsolete', 'Keys', 'Totals', '_meta']
r.eq('sheets', wb.sheetnames, want_sheets)
gen = load(DM + '_generated.json')
meta = wb['_meta']
r.eq('_meta is hidden', meta.sheet_state, 'hidden')
r.eq('hidden hash against _generated.json binary', meta['B1'].value, gen['binary']['Reading/Database/REA_03_generation_schema.xlsx'])
r.eq('source hash in _meta against _generated.json', meta['B2'].value, gen['hash'])
import hashlib
h = hashlib.sha256()
for f in ('axes.json', 'variables.json', 'pages.json', 'obsolete.json'):
    buf = open(DM + f, 'rb').read(); h.update(f.encode()); h.update(b'\0'); h.update(buf); h.update(b'\0')
    r.eq(f'_generated.json hash of {f}', gen['source'][f], hashlib.sha256(buf).hexdigest())
r.eq('_generated.json hash against the four files today', gen['hash'], h.hexdigest())
grid = {}
for ws in wb.worksheets:
    rows = [[('' if c is None else c) for c in row] for row in ws.iter_rows(values_only=True)]
    grid[ws.title] = rows
    if ws.title == '_meta': continue
    r.chk(ws.freeze_panes == 'A2', f'{ws.title}: frozen pane is {ws.freeze_panes}')
    r.chk(ws.auto_filter.ref and ws.auto_filter.ref.startswith('A1:'), f'{ws.title}: no filter ({ws.auto_filter.ref})')
    ncol = len(rows[0])
    from openpyxl.utils import get_column_letter
    last = f'{get_column_letter(ncol)}{len(rows)}'
    r.chk(ws.auto_filter.ref == f'A1:{last}', f'{ws.title}: filter {ws.auto_filter.ref} does not cover A1:{last}')
    for i in range(1, ncol + 1):
        w = ws.column_dimensions[get_column_letter(i)].width
        r.chk(w and w != 8.43 and w >= 6, f'{ws.title}: column {i} has no width set ({w})')
    # fonts: Arial 10 on a sample of cells, every cell of the first 50 rows and the last
    for row in list(ws.iter_rows(min_row=1, max_row=min(60, ws.max_row))) + list(ws.iter_rows(min_row=ws.max_row, max_row=ws.max_row)):
        for c in row:
            if c.value is None: continue
            if c.font.name != 'Arial' or c.font.sz != 10: r.bad.append(f'{ws.title}!{c.coordinate}: font {c.font.name} {c.font.sz}'); break
    # formulas and error values
    for row in ws.iter_rows():
        for c in row:
            v = c.value
            if isinstance(v, str) and (v.startswith('=') or v in ('#REF!', '#DIV/0!', '#VALUE!', '#NAME?', '#N/A', '#NUM!', '#NULL!')): r.bad.append(f'{ws.title}!{c.coordinate}: formula or error value {v[:40]}')
            if c.data_type in ('f', 'e'): r.bad.append(f'{ws.title}!{c.coordinate}: cell type {c.data_type}')
print('   rows a sheet (without the head):', {k: len(v) - 1 for k, v in grid.items()})
bad = r.done()

def cmp_sheet(name, want_head, want_rows, key=0):
    rr = Rep(f'workbook sheet {name}, cell by cell')
    rows = grid[name]
    if want_head: rr.eq('head', rows[0], want_head)
    body = rows[1:]
    rr.eq('row count', len(body), len(want_rows))
    n = 0
    for i, (g, w) in enumerate(zip(body, want_rows)):
        g = list(g) + [''] * (len(w) - len(g))
        for j, (a, b_) in enumerate(zip(g, w)):
            n += 1
            if a != b_: rr.bad.append(f'row {i + 2} ({w[key]}), column {j + 1} "{rows[0][j]}": workbook [{str(a)[:160]}] source [{str(b_)[:160]}]')
    return rr.done(f'{len(body)} rows, {n} cells compared')
yes = lambda x: 'yes' if x else ''
# ---- Pages
want = []
for p in P:
    for f in p['fields']:
        for e in f['vars']:
            v = VAR[e['var']]
            want.append([f"{f['field']} - {e['var']} - {shown_bind(e)}", AREA[p['area']], p['id'], p['name'], p['kind'], f['field'], e['var'], v['name'], e['type'], disp(e['axis']), '' if e['axis'] == 'NONE' else e['count'],
                         v.get('to_write') or '', yes(e.get('per')), TIER[f['from']], ', '.join(TIER[t] for t in f['locked_for']), yes(f['singleton']), yes(f.get('all_shown')), ', '.join(e.get('flags') or []), e.get('when') or '',
                         '' if v['type'] == 'derived' else v['units'], '' if v['type'] in ('metric', 'derived') else v['written'], v['status'], f.get('note') or '', f.get('sel') or ''])
r.eq('first column of Pages is the display form', grid['Pages'][0][0], '[UI Field] - [Var] - [AXIS] × [Count]')
bad += cmp_sheet('Pages', None, want)
# ---- Variables
pages_of = collections.defaultdict(list)
for p in P:
    for f in p['fields']:
        for e in f['vars']:
            if p['id'] not in pages_of[e['var']]: pages_of[e['var']].append(p['id'])
def outcomes(v):
    o = v.get('outcomes')
    def one(x):
        if x.get('axis'): return f"{disp(x['axis'])} × {x['count']}" + (f" ({x['of']})" if x.get('of') else '')
        return f"{x.get('range') or x.get('of') or ''}" + (f" ({x['count']} values)" if x.get('count') else '')
    return '' if not o else '. '.join(one(x) for x in o) if isinstance(o, list) else one(o)
want = []
for v in V:
    wr = v['type'] not in ('metric', 'derived'); s = v['source']; pg = pages_of[v['id']]
    want.append([v['id'], v['name'], v['type'], disp(v['axis']), '' if v['axis'] == 'NONE' else v['count'], shown_var(v), v['forms'], disp(v['form_axis']) if v.get('form_axis') else '', v['alternates'], v['units'],
                 v['written'] if wr else '', (v['units'] - v['written']) if wr and not v.get('per') else '', v.get('to_write') or '', yes(v.get('per')), ', '.join(v.get('per_signs_written') or []), v['status'], s['kind'], s.get('path') or '',
                 ', '.join(s['key']) if isinstance(s.get('key'), list) else (s.get('key') or ''), '. '.join(s.get('also') or []), len(pg), ', '.join(pg), ', '.join(v['flags']), outcomes(v), v.get('waits_behind') or '', v.get('surface') or '', v.get('ruling') or '', v.get('to_write_note') or '', v.get('notes') or ''])
bad += cmp_sheet('Variables', None, want)
# ---- Axes
vba = collections.defaultdict(list); bba = collections.Counter()
for v in V:
    vba[v['axis']].append(v)
    if v.get('per'): vba[v['per']].append(v)
for p in P:
    for f in p['fields']:
        for e in f['vars']: bba[e['axis']] += 1
TW = {'to_write': '1 to write', 'to_home': '2 to home', 'part_only': '3 part only'}
want = [[a['id'], a['display'], a['name'], a['kind'], a['count'], ' × '.join(disp(x) for x in a['of']), a.get('unreachable') or '', a['basis'], a['count_source'], a.get('station_folder') or '', a['status'], ', '.join(a['flags']), TW.get(a.get('new_axis_tier'), ''), len(vba[a['id']]), bba[a['id']], ' '.join(f'{k}: {n}' for k, n in (a.get('flag_note') or {}).items()), a.get('note') or ''] for a in A]
bad += cmp_sheet('Axes', None, want)
# ---- Obsolete
ST = ['written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'held_empty', 'axis_obsolete', 'icon_unused', 'image_unused']
nv = lambda x: '' if x is None else x
want = [[o['id'], o['status'], o['what'], o.get('type') or '', disp(o.get('axis')), nv(o.get('count')), nv(o.get('units')), nv(o.get('words')), o['lives_in'], (', '.join(o['file_names']) if isinstance(o.get('file_names'), list) else (o.get('file_names') or '')), o.get('retired') or '', o['why'], o.get('replaced_by') or '', ', '.join(o.get('flags') or []), o.get('for_the_owner') or ''] for o in sorted(O, key=lambda o: ST.index(o['status']))]
bad += cmp_sheet('Obsolete', None, want)
# ---- Axis members
want = []
for a in A:
    if a.get('members'):
        for i, m in enumerate(a['members']): want.append([a['display'], a['count'], i + 1, m, (a.get('member_names') or {}).get(m, ''), ', '.join((a.get('aliases') or {}).get(m, [])), 'member'])
    else:
        want.append([a['display'], a['count'], '', a.get('members_rule') or '', '', '', 'rule'])
        for m in a.get('members_sample') or []: want.append([a['display'], a['count'], '', m, '', '', 'sample'])
    for st in a.get('alias_sets') or []:
        for i, m in enumerate(st.get('members') or []): want.append([a['display'], a['count'], i + 1, m, st.get('name') or '', '', f"alias set {st['id']}"])
bad += cmp_sheet('Axis members', None, want)
# ---- Keys
fx = VJ['fixed']
want = [['key', k['id'], k['station_path'], disp(k['axis']), k['files'], k['steers'], k.get('why') or ''] for k in VJ['keys']] + [['fixed icon family', f['name'], f['family'], '', len(f.get('ids') or []), ', '.join(f.get('ids') or []), f.get('note') or ''] for f in fx['icons']] + [['fixed picture family', f['family'], f['path'], '', f.get('files') or 0, '', f.get('note') or ''] for f in fx['images']]
bad += cmp_sheet('Keys', None, want, key=1)
# ---- By axis
TYPES = ['text.reading', 'text.vocab', 'text.template', 'text.teaser', 'icon', 'image', 'metric', 'derived']
want = []
for a in A:
    vs = vba[a['id']]
    own = [v for v in vs if v['axis'] == a['id']]; per = [v for v in vs if v.get('per') == a['id']]
    cell = lambda t: '\n'.join(v['id'] + ('' if v['status'] == 'live' else f" ({v['status']})") for v in own if v['type'] == t)
    text = [v for v in own if v['type'] not in ('metric', 'derived') and v['status'] != 'dormant']
    want.append([a['display'], a['count'], a['kind'], a['status'], ', '.join(a['flags']), TW.get(a.get('new_axis_tier'), ''), len(own)] + [cell(t) for t in TYPES] + ['\n'.join(v['id'] for v in per), sum(v['units'] for v in text), sum(v['written'] for v in text), sum(v['units'] - v['written'] for v in text if not v.get('per'))])
bad += cmp_sheet('By axis', None, want)
# every variable is in exactly one cell of By axis
rr = Rep('By axis holds every variable once')
cnt = collections.Counter()
for row in grid['By axis'][1:]:
    for c in row[7:15]:
        for x in str(c).split('\n'):
            if x: cnt[re.sub(r' \((partial|planned|dormant)\)$', '', x)] += 1
for v in V:
    if cnt[v['id']] != 1: rr.bad.append(f"{v['id']} is in By axis {cnt[v['id']]} times")
bad += rr.done(f'{sum(cnt.values())} variable entries')
# ---- Flags sheet: tiers in order, every new axis, special fields
rr = Rep('workbook sheet Flags')
fr = grid['Flags'][1:]
tiers = [x[1] for x in fr if x[0] == 'NEW_AXIS']
rr.chk(tiers == sorted(tiers), 'the NEW_AXIS rows are not in the order to write, to home, part only'); rr.chk(fr[0][0] == 'NEW_AXIS' and fr[0][1] == '1 to write', 'the sheet does not open with a to-write axis')
new = [a for a in A if 'NEW_AXIS' in a['flags']]
ax_rows = [(x[4], x[1]) for x in fr if x[0] == 'NEW_AXIS' and x[2] == 'axis']
rr.eq('new axis rows', sorted(ax_rows), sorted((a['display'], TW[a['new_axis_tier']]) for a in new))
for flag in ('SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED', 'NOT_IN_STATION'):
    rr.eq(f'{flag} axis rows', sum(1 for x in fr if x[0] == flag and x[2] == 'axis'), sum(1 for a in A if flag in a['flags']))
    rr.eq(f'{flag} variable rows', sorted(x[8] for x in fr if x[0] == flag and x[2] == 'variable'), sorted(v['id'] for v in V if flag in v['flags']))
    rr.eq(f'{flag} field rows', sorted((x[6], x[7], x[8]) for x in fr if x[0] == flag and x[2] == 'field'), sorted((p['id'], f['field'], e['var']) for p in P for f in p['fields'] for e in f['vars'] if flag in (e.get('flags') or [])))
rr.eq('NEW_AXIS variable rows', sorted((x[4], x[8]) for x in fr if x[0] == 'NEW_AXIS' and x[2] == 'variable'), sorted((a['display'], v['id']) for a in new for v in vba[a['id']]))
rr.eq('NEW_AXIS field rows', sorted((x[4], x[6], x[7], x[8]) for x in fr if x[0] == 'NEW_AXIS' and x[2] == 'field'), sorted((a['display'], p['id'], f['field'], e['var']) for a in new for v in vba[a['id']] for p in P for f in p['fields'] for e in f['vars'] if e['var'] == v['id']))
# a field binding flagged NEW_AXIS whose axis is not new would be left out of the sheet
allnew = sorted((p['id'], f['field'], e['var']) for p in P for f in p['fields'] for e in f['vars'] if 'NEW_AXIS' in (e.get('flags') or []))
insheet = sorted(set((x[6], x[7], x[8]) for x in fr if x[0] == 'NEW_AXIS' and x[2] == 'field'))
rr.eq('bindings flagged NEW_AXIS that the sheet leaves out', [x for x in allnew if x not in set(insheet)], [])
rr.eq('NO_DOOR rows', sorted(x[8] for x in fr if x[0] == 'NO_DOOR'), sorted(o['id'] for o in O if 'NO_DOOR' in (o.get('flags') or [])))
rr.eq('flags named', sorted(set(x[0] for x in fr)), sorted(['NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED', 'NOT_IN_STATION', 'NO_DOOR']))
# the display column of every field row is the display form
for x in fr:
    if x[2] == 'field':
        p = next(p for p in P if p['id'] == x[6]); f = next(f for f in p['fields'] if f['field'] == x[7]); e = next(e for e in f['vars'] if e['var'] == x[8])
        if x[3] != f"{f['field']} - {e['var']} - {shown_bind(e)}": rr.bad.append(f'Flags display form: {x[3]}')
bad += rr.done(f'{len(fr)} rows')
# ---- Totals sheet against my own numbers
rr = Rep('workbook sheet Totals')
T = {(x[0], x[1]): x[2] for x in grid['Totals'][1:]}
C = collections.Counter
F = [f for p in P for f in p['fields']]
chk = {('Axes', 'all'): len(A), ('New axes', 'all'): len(new), ('Variables', 'all'): len(V), ('Pages', 'all'): len(P), ('Fields', 'all'): len(F), ('Fields', 'singleton'): sum(1 for f in F if f['singleton']), ('Fields', 'shown whole to every reader'): sum(1 for f in F if f.get('all_shown')), ('Obsolete rows', 'all'): len(O), ('Flags on obsolete rows', 'NO_DOOR'): sum(1 for o in O if 'NO_DOOR' in (o.get('flags') or [])), ('Source', 'hash of the four source files'): gen['hash']}
for k, n in C(a['kind'] for a in A).items(): chk[('Axes by kind', k)] = n
for k, n in C(a['status'] for a in A).items(): chk[('Axes by status', k)] = n
for k in TW: chk[('New axes by tier', TW[k])] = sum(1 for a in new if a['new_axis_tier'] == k)
for k in ('live', 'partial', 'planned', 'dormant'): chk[('Variables by status', k)] = sum(1 for v in V if v['status'] == k)
for a in AREA:
    if any(p['area'] == a for p in P): chk[('Pages by area', AREA[a])] = sum(1 for p in P if p['area'] == a)
for k, n in C(p['kind'] for p in P).items(): chk[('Pages by kind', k)] = n
for k in TYPES: chk[('Fields by type', k)] = sum(1 for f in F if f['type'] == k)
for k in ST: chk[('Obsolete by status', k)] = sum(1 for o in O if o['status'] == k)
for nm, lst in (('Flags on axes', A), ('Flags on variables', V), ('Flags on fields', F)):
    for k, n in C(f for x in lst for f in x['flags']).items(): chk[(nm, k)] = n
tot = collections.Counter()
for t in TYPES:
    vs = [v for v in V if v['type'] == t]; wr = t not in ('metric', 'derived')
    a = [v for v in vs if not v.get('per') and v['axis'] not in YEAR and v['status'] != 'dormant']; dm = [v for v in vs if v['status'] == 'dormant']; pv = [v for v in vs if v.get('per')]; cv = [v for v in vs if not v.get('per') and v['axis'] in YEAR]
    d = {'variables': len(vs), 'units on chart classes': sum(v['units'] for v in a) if wr else 0, 'never written': 0 if wr else sum(v['units'] for v in a), 'written': sum(v['written'] for v in a), 'missing': sum(v['units'] - v['written'] for v in a) if wr else 0, 'dormant units': sum(v['units'] for v in dm), 'need of one year': sum(v['units'] for v in pv) + (sum(v['forms'] * v['alternates'] for v in cv) if wr else 0), 'written over the years written': sum(v['written'] for v in pv + cv)}
    for k, n in d.items(): chk[(f'Units: {t}', k)] = n; tot[k] += n
for k, n in tot.items(): chk[('Units: all', k)] = n
for v in V:
    if v['status'] == 'planned': chk[('Planned and not written', v['id'])] = v['units'] - v['written']
    if v['status'] == 'partial': chk[('Partial', v['id'])] = v['written']
    if v.get('per'): chk[('Written again each year sign', v['id'])] = v['units']
for k, n in chk.items(): rr.eq(f'{k}', T.get(k), n)
rr.eq('rows of Totals that I did not recompute', sorted(k for k in T if k not in chk), [])
TN = {(x[0], x[1]): x[3] for x in grid['Totals'][1:]}
for v in V:
    if v['status'] == 'partial': rr.eq(f"Totals note of {v['id']}", TN.get(('Partial', v['id'])), f"{waits(v)} · {shown_var(v)}")
for x in grid['Flags'][1:]:
    if x[2] == 'variable' and x[8] in VAR and VAR[x[8]]['status'] in ('planned', 'partial') and x[0] != 'NOT_IN_STATION':
        v = VAR[x[8]]; rr.eq(f"Flags, what waits of {v['id']}", x[10], waits(v) + (f" ({v['ruling']})" if v.get('ruling') else ''))
bad += rr.done(f'{len(T)} rows, {len(chk)} recomputed')
# long cells cut?
rr = Rep('workbook: no cell was cut at 32,000 characters')
for name, rows in grid.items():
    for row in rows:
        for c in row:
            if isinstance(c, str) and c.endswith(' (cut)'): rr.bad.append(f'{name}: a cut cell: {c[:80]}')
bad += rr.done()
sys.exit(1 if bad else 0)
