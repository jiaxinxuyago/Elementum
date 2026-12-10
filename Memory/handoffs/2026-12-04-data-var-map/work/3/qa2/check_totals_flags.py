"""Check 1: the totals block and the flags block of REA_03, every number taken again from the JSON. Then the flags block against work/2/FLAGS.md."""
from common import *
C = collections.Counter
t3 = open(REA03, encoding='utf-8').read()
TYPES = ['text.reading', 'text.vocab', 'text.template', 'text.teaser', 'icon', 'image', 'metric', 'derived']
ST = ['written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'held_empty', 'axis_obsolete', 'icon_unused', 'image_unused']
F = [f for p in P for f in p['fields']]
def line_of(counter, order=None): return ', '.join(f'{k} {num(counter[k])}' for k in (order or list(counter)) if counter.get(k))
def first_seen(items):
    c = {}
    for x in items: c[x] = c.get(x, 0) + 1
    return c
# ---------------- totals
r = Rep('REA_03 M2 totals, each recomputed from the JSON')
b = block(t3, 'totals'); bl = b.split('\n'); tabs = tables(bl)
top = {row[0]: row for row in tabs[0][2]}
new = [a for a in A if 'NEW_AXIS' in a['flags']]
r.eq('Axes', top['Axes'][1:], [num(len(A)), f"By kind: {line_of(first_seen(a['kind'] for a in A))}. By status: {line_of(first_seen(a['status'] for a in A))}. New: {len(new)} (to write {sum(1 for a in new if a['new_axis_tier']=='to_write')}, to home {sum(1 for a in new if a['new_axis_tier']=='to_home')}, part only {sum(1 for a in new if a['new_axis_tier']=='part_only')})"])
r.eq('Variables', top['Variables'][1:], [num(len(V)), f"By status: {line_of(C(v['status'] for v in V), ['live','partial','planned','dormant'])}. And {len(VJ['keys'])} keys that steer a lookup and hold no content"])
r.eq('Pages', top['Pages'][1:], [num(len(P)), f"By area: {line_of(C(p['area'] for p in P), list(AREA))}. By kind: {line_of(first_seen(p['kind'] for p in P))}. Read from code and not walked: {sum(1 for p in P if p.get('from_code'))}"])
r.eq('Fields', top['Fields'][1:], [num(len(F)), f"{num(sum(len(f['vars']) for f in F))} bindings to variables. By type: {line_of(C(f['type'] for f in F), TYPES)}. Singleton {sum(1 for f in F if f['singleton'])}, shown whole {sum(1 for f in F if f.get('all_shown'))}"])
r.eq('Obsolete rows', top['Obsolete rows'][1:], [num(len(O)), line_of(C(o['status'] for o in O), ST)])
# units table
rows = {uncode(x[0]).strip('*'): x[1:] for x in tabs[1][2]}
tot = [0] * 12
for t in TYPES:
    vs = [v for v in V if v['type'] == t]; wr = t not in ('metric', 'derived')
    a = [v for v in vs if not v.get('per') and v['axis'] not in YEAR and v['status'] != 'dormant']; dm = [v for v in vs if v['status'] == 'dormant']
    pv = [v for v in vs if v.get('per')]; cv = [v for v in vs if not v.get('per') and v['axis'] in YEAR]
    want = [len(vs), sum(1 for v in vs if v['status'] == 'live'), sum(1 for v in vs if v['status'] == 'partial'), sum(1 for v in vs if v['status'] == 'planned'), len(dm),
            sum(v['units'] for v in a) if wr else 0, sum(v['written'] for v in a), sum(v['units'] - v['written'] for v in a) if wr else 0, 0 if wr else sum(v['units'] for v in a), sum(v['units'] for v in dm),
            sum(v['units'] for v in pv) + (sum(v['forms'] * v['alternates'] for v in cv) if wr else 0), sum(v['written'] for v in pv + cv)]
    tot = [x + y for x, y in zip(tot, want)]
    r.eq(f'units row {t}', rows.get(t), [num(x) for x in want]); r.chk(want[5] == want[6] + want[7], f'{t}: Units is not Written + Missing')
r.eq('units row all', rows.get('all'), [num(x) for x in tot])
planned = [v for v in V if v['status'] == 'planned']; partial = [v for v in V if v['status'] == 'partial']
pl = next(l for l in bl if l.startswith('**Planned and not written:**'))
r.eq('planned line', unesc(pl), f"**Planned and not written:** {len(planned)} variables, {num(sum(v['units'] - v['written'] for v in planned))} units. " + '. '.join(f"{v.get('ruling') or 'no ruling named'}: `{v['id']}` {num(v['units'])}" for v in planned) + '.')
pa = next(l for l in bl if l.startswith('**Partial:**'))
r.eq('partial line', unesc(pa), f"**Partial:** {len(partial)} variables, all keyed by the calendar alone, so one sign or one entry is due a year. " + '. '.join(f"`{v['id']}`: {waits(v)}" for v in partial) + '.')
r.chk(all(v['axis'] in YEAR and not v.get('per') for v in partial), 'the sentence "all keyed by the calendar alone" is false for a partial variable')
per = [v for v in V if v.get('per')]
live = [v for v in per if 'lived.' not in v['id']]; lived = [v for v in per if 'lived.' in v['id']]
ps = next(l for l in bl if 'are keyed by a chart class and written again' in l)
r.eq('per sentence', unesc(ps), f"{len(per)} variables are keyed by a chart class and written again for every year sign (`JIAZI × 60`). A sign in progress needs {sum(v['units'] for v in live)} of their units and its lived form {sum(v['units'] for v in lived)}. " + norm(' '.join(dict.fromkeys(v['per_due_next'] for v in per if v.get('per_due_next')))))
r.eq('per rows', [[uncode(x[0]), x[1], uncode(x[2]), x[3], x[4], x[5]] for x in tabs[2][2]], [[v['id'], norm(v['name']), shown_var(v), num(v['units']), ', '.join(v['per_signs_written']), num(v['written'])] for v in per])
cal = [v for v in V if not v.get('per') and v['axis'] in YEAR]
cl = next(l for l in bl if l.startswith('**Keyed by the calendar alone**'))
r.eq('calendar alone line', unesc(cl), '**Keyed by the calendar alone** (one sign or one entry is due a year): ' + ', '.join(f"`{v['id']}` `{shown_var(v)}`" for v in cal) + '.')
def flagline(rows_):
    c = {}
    for x in rows_:
        for f in x.get('flags') or []: c[f] = c.get(f, 0) + 1
    return ', '.join(f'{k} {num(n)}' for k, n in c.items())
r.eq('flags on axes', next(l for l in bl if l.startswith('- On axes:')), f'- On axes: {flagline(A)}.')
r.eq('flags on variables', next(l for l in bl if l.startswith('- On variables:')), f'- On variables: {flagline(V)}.')
r.eq('flags on fields', next(l for l in bl if l.startswith('- On fields:')), f'- On fields: {flagline(F)}.')
nd = [o for o in O if 'NO_DOOR' in (o.get('flags') or [])]
r.eq('no door line', next(l for l in bl if 'NO_DOOR' in l and l.startswith('- ')), f"- `NO_DOOR` sits on {len(nd)} rows of the obsolete list and on no variable.")
r.chk(not any('NO_DOOR' in v['flags'] for v in V), 'a variable carries NO_DOOR')
r.eq('by area', tabs[3][2], [[AREA[a], num(sum(1 for p in P if p['area'] == a)), num(sum(len(p['fields']) for p in P if p['area'] == a)), num(sum(len(f['vars']) for p in P if p['area'] == a for f in p['fields']))] for a in AREA if any(p['area'] == a for p in P)])
r.eq('number of tables', len(tabs), 4)
bad = r.done()

# ---------------- flags
r = Rep('REA_03 M1 flags against the JSON')
b = block(t3, 'flags'); bl = b.split('\n')
special = [(p, f) for p in P for f in p['fields'] if 'SPECIAL_FAMILY' in f['flags']]
tier = lambda k: [a for a in new if a['new_axis_tier'] == k]
head = next(l for l in bl if l.startswith('The map holds'))
r.eq('head', head, f"The map holds {len(A)} axes, {len(V)} variables, {len(P)} pages and {num(len(F))} fields. {len(new)} axes are new: {len(tier('to_write'))} have content still to write, {len(tier('to_home'))} are written and need only a name and a home, and {len(tier('part_only'))} are parts or sets of outcomes. {len(special)} fields home to a special family.")
def sect(n):
    i = next(k for k, l in enumerate(bl) if l.startswith(f'### {n}. '))
    j = next((k for k, l in enumerate(bl) if k > i and l.startswith('### ')), len(bl))
    return bl[i:j]
vars_by_axis = collections.defaultdict(list)
for v in V:
    vars_by_axis[v['axis']].append(v)
    if v.get('per'): vars_by_axis[v['per']].append(v)
fields_of = collections.defaultdict(list)
for p in P:
    for f in p['fields']:
        for e in f['vars']: fields_of[e['var']].append((p['id'], f['field']))
uniq = lambda l: list(dict.fromkeys(l))
# part 1
s1 = sect(1); tb = tables(s1)
wait = planned + partial
def fam(lst, k, word='more'): return ', '.join(lst) if len(lst) <= k else f"{', '.join(lst[:k])} and {len(lst) - k} {word}"
want = []
for v in wait:
    pg = uniq(p for p, _ in fields_of[v['id']])
    want.append([v['id'], norm(v['name']), shown_var(v), waits(v), v.get('ruling') or '', fam(pg, 2) if pg else 'no page yet'])
r.eq('part 1 table', [[uncode(x[0]), x[1], uncode(x[2]), x[3], x[4], x[5]] for x in tb[0][2]], want)
heads = [uncode(l[5:].split('  (also')[0]) for l in s1 if l.startswith('#### ')]
r.eq('part 1 axes, in order', heads, [f"{a['display']} × {a['count']}" for a in tier('to_write')])
# each to_write axis: its missing variables are all named
for a in tier('to_write'):
    i = next(k for k, l in enumerate(s1) if l.startswith(f"#### `{a['display']} × {a['count']}`"))
    j = next((k for k, l in enumerate(s1) if k > i and l.startswith('#### ')), len(s1)); seg = s1[i:j]
    r.chk(('(also a special family)' in s1[i]) == ('SPECIAL_FAMILY' in a['flags']), f"{a['id']}: special family mark")
    r.chk(unesc(seg[2]) == f"- Name: {norm(a['name'])}. Kind: {a['kind']}.", f"{a['id']} name line: {seg[2]}")
    r.chk(unesc(next(l for l in seg if l.startswith('- Basis: '))) == f"- Basis: {norm(a['basis'])}", f"{a['id']} basis line")
    mem = unesc(next(l for l in seg if l.startswith('- Members: ')))
    if listed(a): r.eq(f"{a['id']} members", mem, '- Members: ' + ', '.join(a['members']))
    else: r.chk(norm(a.get('members_rule') or '') in mem and all(x in mem for x in four(a)) and not (a.get('members') and a['members'][3] in mem), f"{a['id']} members: rule and four samples: {mem[:160]}")
    vs = vars_by_axis[a['id']]
    whole = [v for v in vs if v['status'] in ('live', 'dormant')]
    wl = next(l for l in seg if l.startswith('- Complete today'))
    r.chk(wl.startswith(f"- Complete today (nothing waits to be written or drawn): {len(whole)} of its {len(vs)} variable{'' if len(vs) == 1 else 's'}"), f"{a['id']} complete today: {wl[:120]}")
    miss = [l for l in seg if l.startswith('- Missing: ')]
    wantm = [v for v in vs if v['status'] not in ('live', 'dormant')]
    r.eq(f"{a['id']} missing lines", len(miss), len(wantm))
    for l, v in zip(miss, wantm):
        what = f"{num(v['units'] - v['written'])} of {num(v['units'])} units missing." if v['status'] == 'planned' else waits(v) + '.'
        pre = f"- Missing: `{v['id']}` ({v['status']}{', ' + v['ruling'] if v.get('ruling') else ''}), `{shown_var(v)}`: {what} "
        r.chk(unesc(l).startswith(pre), f"{a['id']} missing line of {v['id']}: [{l[:200]}] against [{pre}]")
        fl = fields_of[v['id']]
        if fl: r.chk(unesc(l) == pre + 'Fields: ' + norm(' / '.join(f'{p} · {f}' for p, f in fl)), f"{a['id']}: fields of {v['id']} differ")
    perv = [v for v in vs if v.get('per') == a['id']]
    pl_ = [l for l in seg if l.startswith('- Written again each year sign')]
    r.eq(f"{a['id']} per line present", len(pl_), 1 if perv else 0)
    if perv:
        lv = [v for v in perv if 'lived.' not in v['id']]; ld = [v for v in perv if 'lived.' in v['id']]
        want_pl = f"- Written again each year sign: {len(perv)} variables, {sum(v['units'] for v in lv)} units for a sign in progress and {sum(v['units'] for v in ld)} for its lived form. Signs written today: {', '.join(uniq(s for v in lv for s in v['per_signs_written'])) or 'none'} for a year in progress or ahead, {', '.join(uniq(s for v in ld for s in v['per_signs_written'])) or 'none'} in the lived form. Due next: " + norm(' '.join(uniq(v['per_due_next'] for v in perv if v.get('per_due_next'))))
        r.eq(f"{a['id']} per line", unesc(pl_[0]), want_pl)
pu = next(l for l in s1 if l.startswith('Units to write on chart classes'))
r.eq('part 1 sum line', pu, f"Units to write on chart classes, all planned variables: {num(sum(v['units'] - v['written'] for v in planned))}. The {len(partial)} partial variables are keyed by the calendar alone and need one sign or one entry a year, not the whole class.")
# part 2
s2 = sect(2); tb = tables(s2)
want = []
for a in tier('to_home'):
    vs = vars_by_axis[a['id']]
    homes = uniq((f"{v['source']['kind']} " + ('' if v['source']['kind'] == 'icon' and not v['source'].get('path') else (v['source'].get('path') or ''))).strip() for v in vs)
    pg = uniq(p for v in vs for p, _ in fields_of[v['id']])
    want.append([a['display'] + (' (S)' if 'SPECIAL_FAMILY' in a['flags'] else ''), num(a['count']), a['kind'], num(len(vs)), a['station_folder'] or 'none', norm(fam(homes, 2)), f"{len(pg)}: {norm(fam(pg, 2))}" if pg else 'no page'])
got = [[x[0].replace('`', ''), x[1], x[2], x[3], uncode(x[4]), x[5], x[6]] for x in tb[0][2]]
r.eq('part 2 rows', len(got), len(want))
for g, w in zip(got, want):
    if g != w: r.bad.append(f'part 2 row {g} against {w}')
held = [a for a in new if a.get('station_folder')]
hl = next((l for l in s2 if 'compounds are new by ruling 55' in l), '')
for a in held: r.chk(f"`{a['display']} × {a['count']}` is held in the folder `{a['station_folder']}`" in hl, f"ruling 55 line does not name {a['id']}")
# part 3
s3 = sect(3); bul = [l for l in s3 if l.startswith('- ')]
r.eq('part 3 axes, in order', [uncode(l[2:].split(':')[0].replace(' (S)', '')) for l in bul], [f"{a['display']} × {a['count']}" for a in tier('part_only')])
for l, a in zip(bul, tier('part_only')):
    parts = (a.get('used_by') or {}).get('part_of') or []
    want_l = f"- `{a['display']} × {a['count']}`{' (S)' if 'SPECIAL_FAMILY' in a['flags'] else ''}: {norm(a['name'])}. " + (f"Part of {', '.join(disp(x) for x in parts)}." if parts else 'A set of outcomes.')
    r.eq(f"part 3 {a['id']}", unesc(l), want_l)
# all 101, three tiers, to_write first
i1 = b.index('### 1. '); i2 = b.index('### 2. '); i3 = b.index('### 3. '); i4 = b.index('### 4. ')
for a in new:
    where = {'to_write': b[i1:i2], 'to_home': b[i2:i3], 'part_only': b[i3:i4]}[a['new_axis_tier']]
    r.chk(f"`{a['display']} × {a['count']}`" in where or f"| `{a['display']}`" in where, f"new axis {a['id']} ({a['new_axis_tier']}) is not in its part of the block")
r.chk(i1 < i2 < i3 < i4, 'the three tiers are not in the order to write, to home, part only')
r.eq('new axes named in parts 1 to 3', len(heads) + len(got) + len(bul), len(new))
# part 4 and 7: special families and their fields
fam_fields = collections.defaultdict(list)
for p in P:
    for f in p['fields']:
        for e in f['vars']:
            if 'SPECIAL_FAMILY' not in (e.get('flags') or []): continue
            i = next((x for x in (e['axis'], e.get('per')) if x and x in AX and 'SPECIAL_FAMILY' in AX[x]['flags']), None)
            if i: fam_fields[i].append((p['id'], f['field']))
            else: r.bad.append(f"a binding flagged SPECIAL_FAMILY has no special home: {p['id']} · {f['field']} · {e['var']}")
s4 = sect(4); tb = tables(s4)
rows4 = [x for x in tb[0][2] if not x[0].startswith('**')]
fam_list = [a for a in A if a['id'] in fam_fields]
r.eq('part 4 families', sorted(uncode(x[0]) for x in rows4), sorted(a['display'] for a in fam_list))
for x in rows4:
    a = next(a for a in A if a['display'] == uncode(x[0]))
    r.eq(f"part 4 {a['id']}", x[1:], [num(a['count']), a['kind'], num(len(set(fam_fields[a['id']]))), num(len(set(p for p, _ in fam_fields[a['id']]))), norm(a['flag_note']['SPECIAL_FAMILY'])])
# group headings of part 4 say the kind
grp = None
for x in tb[0][2]:
    if x[0].startswith('**'): grp = x[0]; continue
    a = next(a for a in A if a['display'] == uncode(x[0]))
    wantg = {'calendar': '**Keyed by the calendar**', 'pair': '**Keyed by two charts at once**', 'computed': '**Keyed by an outcome the engine works out**'}.get(a['kind'], '**A plain or compound class with a special part**')
    r.eq(f"part 4 group of {a['id']}", grp, wantg)
# every field flagged special is in some family
allsp = set((p['id'], f['field']) for p, f in special); infam = set(x for l in fam_fields.values() for x in l)
r.eq('fields flagged special that are in no family', sorted(allsp - infam), []); r.eq('fields in a family that are not flagged', sorted(infam - allsp), [])
s7 = sect(7); bul = [l for l in s7 if l.startswith('- ')]
r.eq('part 7 families in order', [uncode(l[2:].split(',')[0]) for l in bul], [f"{a['display']} × {a['count']}" for a in fam_list])
n7 = 0
for l, a in zip(bul, fam_list):
    by = collections.OrderedDict()
    for p, f in fam_fields[a['id']]: by.setdefault(p, []); (by[p].append(f) if f not in by[p] else None)
    nf = len(set(fam_fields[a['id']])); n7 += nf
    want_l = f"- `{a['display']} × {a['count']}`, {nf} field{'' if nf == 1 else 's'} on {len(by)} page{'' if len(by) == 1 else 's'}. " + '. '.join(f"`{p}`: {norm(' / '.join(fs))}" for p, fs in by.items()) + '.'
    r.eq(f"part 7 {a['id']}", unesc(l), want_l)
# part 5
s5 = sect(5)
ac = [a for a in A if 'AXIS_CHANGED' in a['flags']]
acl = [l for l in s5 if l.startswith('- `') and '): ' in l and ('(live)' in l or '(obsolete)' in l or '(planned)' in l)]
r.eq('AXIS_CHANGED axes', len(acl), len(ac))
for l, a in zip(acl, ac): r.eq(f"AXIS_CHANGED {a['id']}", unesc(l), f"- `{a['display']} × {a['count']}` ({a['status']}): {norm(a['flag_note']['AXIS_CHANGED'])} Variables: {len(vars_by_axis[a['id']])}.")
ndl = next(l for l in s5 if 'of the obsolete list are written content' in l)
r.chk(ndl.startswith(f"{len(nd)} rows of the obsolete list are written content that no page of the new design opens. By status: {line_of(C(o['status'] for o in nd), ST)}."), 'NO_DOOR line: ' + ndl[:200])
big = sorted([o for o in nd if o.get('units')], key=lambda o: -o['units'])[:12]
r.eq('largest no door', unesc(next(l for l in s5 if l.startswith('The largest, by units'))), 'The largest, by units: ' + ', '.join(f"`{o['id']}` {num(o['units'])}" for o in big) + '.')
nis = [v for v in V if 'NOT_IN_STATION' in v['flags']]
nl = next(l for l in s5 if 'are text a reader sees (or the Mentor is sent)' in l)
r.chk(nl.startswith(f"{len(nis)} variables are text a reader sees") and f" {num(sum(v['units'] for v in nis))} units." in nl, 'NOT_IN_STATION line: ' + nl[:200])
tb5 = tables(s5)
nt = next(t for t in tb5 if t[1][0] == 'Variable' and 'Code home' in t[1])
r.eq('NOT_IN_STATION rows', [[uncode(x[0]), uncode(x[1]), x[2], x[3], x[4], x[5]] for x in nt[2]], [[v['id'], shown_var(v), num(v['units']), v['status'], norm(v['source'].get('path') or '') + (f" (and {len(v['source']['also'])} more)" if v['source'].get('also') else ''), num(len(uniq(p for p, _ in fields_of[v['id']])))] for v in nis])
cuA = [a for a in A if 'COUNT_UNPROVEN' in a['flags']]; cuV = [v for v in V if 'COUNT_UNPROVEN' in v['flags']]
r.chk(('No axis carries it' in b) == (not cuA), 'COUNT_UNPROVEN on axes')
cul = [l for l in s5 if l.startswith('- `') and any(l.startswith(f"- `{v['id']}`: ") for v in cuV)]
r.eq('COUNT_UNPROVEN variables', [unesc(l) for l in cul], [f"- `{v['id']}`: {norm(v['flag_note']['COUNT_UNPROVEN'])}" for v in cuV])
tw = [v for v in V if v.get('to_write')]
tt = next(t for t in tb5 if 'Members left out' in t[1])
r.eq('to_write rows', [[uncode(x[0]), uncode(x[1]), x[2], x[3]] for x in tt[2]], [[v['id'], shown_var(v), num(v['units']), norm(v['to_write_note'])] for v in tw])
r.chk(os.path.exists(ROOT + '/Reading/Database/datamap/JUDGEMENT_CALLS.md') and os.path.exists(ROOT + '/Reading/Database/datamap/FOUND_ON_THE_WAY.md'), 'a linked list is missing')
bad += r.done(f"{len(new)} new axes ({len(heads)} to write, {len(got)} to home, {len(tier("part_only"))} part only), {len(fam_list)} special families, {len(allsp)} special fields, {len(nis)} not in station, {len(tw)} to_write")
print('   special families:', len(fam_list), 'fields listed in part 7 (summed by family):', n7, 'distinct flagged fields:', len(allsp))
sys.exit(1 if bad else 0)
