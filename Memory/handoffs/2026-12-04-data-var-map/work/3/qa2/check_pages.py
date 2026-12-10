"""Check 1, pages: REA_03A (every page and field binding) and the page index of REA_03 against pages.json."""
from common import *
txt = open(REA03A, encoding='utf-8').read(); lines = txt.split('\n')
r = Rep('REA_03A pages against pages.json')
# split by page
starts = [(i, m.group(1)) for i, l in enumerate(lines) for m in [re.match(r'^<a id="([^"]+)"></a>$', l)] if m]
anchors = [a for _, a in starts]
r.chk(len(anchors) == len(set(anchors)), 'an anchor is doubled')
doc_pages = {}
order = []
for k, (i, anc) in enumerate(starts):
    end = starts[k + 1][0] if k + 1 < len(starts) else len(lines)
    seg = lines[i:end]
    # an area heading may sit at the end of a segment
    seg = [l for l in seg]
    h = next((l for l in seg if l.startswith('### ')), None)
    m = re.match(r'^### `([^`]+)` · (.*)$', h)
    pid = m.group(1); order.append(pid)
    r.chk(pid not in doc_pages, f'page {pid} is doubled in the document')
    doc_pages[pid] = dict(anchor=anc, name=unesc(m.group(2)), seg=seg)
r.eq('number of pages', len(order), len(P))
r.eq('order of pages', order, [p['id'] for p in P])
nrows_doc = 0; nrows_src = 0; nfields_doc = 0
for p in P:
    d = doc_pages.get(p['id'])
    if not d: r.bad.append(f"page {p['id']} missing"); continue
    w = p['id']
    r.eq(f'{w} anchor', d['anchor'], re.sub(r'[^A-Za-z0-9]+', '-', p['id']))
    r.eq(f'{w} name', d['name'], norm(p['name']))
    seg = d['seg']
    facts = next((l for l in seg if re.match(r'^(Catalogue|Art|Reading|Flow|Utility) page · ', l)), None)
    want = [p['kind'].capitalize() + ' page', ', '.join(TIER[t] for t in p['tiers']), f"{len(p['fields'])} field{'' if len(p['fields']) == 1 else 's'}", f"component `{p['component']}`"]
    if p.get('from_code'): want.append('read from the component, not walked')
    if p.get('overlay'): want.append('a bar over other pages, never the page on screen')
    r.eq(f'{w} facts', facts, ' · '.join(want) + '.')
    note = next((l for l in seg if l.startswith('Note: ')), None)
    r.eq(f'{w} note', unesc(note[6:]) if note else '', norm(p.get('note')))
    fx = p.get('fixed') or {}
    n = lambda k: len(fx.get(k) or [])
    pl = lambda c, one, many=None: f"{num(c)} {one if c == 1 else (many or one + 's')}"
    fixed = next((l for l in seg if l.startswith('Fixed, the same for every reader')), None)
    r.eq(f'{w} fixed', fixed, f"Fixed, the same for every reader: {pl(n('labels'), 'interface label')}, {pl(n('icons'), 'icon')}, {pl(n('images'), 'picture')}, {pl(n('marks'), 'mark')}.")
    tabs = tables(seg)
    single = [f for f in p['fields'] if f['singleton']]
    first = p['kind'] in ('catalogue', 'art') and len(single) > 0
    def rows_of(fields, show_single):
        any_when = any(e.get('when') for f in fields for e in f['vars'])
        out = []
        for f in fields:
            for e in f['vars']:
                marks = list(e.get('flags') or [])
                if show_single and f['singleton']: marks.append('singleton')
                if f.get('all_shown'): marks.append('all shown')
                tier = TIER[f['from']] + (', locked for ' + ' and '.join(TIER[t] for t in f['locked_for']) if f['locked_for'] else '')
                row = [norm(f"{f['field']} - {e['var']} - {shown_bind(e)}"), e['type'], tier, ', '.join(marks)]
                if any_when: row.append(norm(e.get('when') or ''))
                out.append(row)
        return out, any_when
    if not p['fields']:
        r.chk(any(l == 'No data field: every item on this page is fixed.' for l in seg), f'{w}: no line for a page with no field'); r.chk(not tabs, f'{w}: a table on a page with no field')
        continue
    groups = [(single, False), ([f for f in p['fields'] if not f['singleton']], False)] if first else [(p['fields'], True)]
    groups = [g for g in groups if g[0]]
    if first:
        cnt = lambda fs: f"{len(fs)} field{'' if len(fs) == 1 else 's'}" + (f", {sum(len(f['vars']) for f in fs)} rows" if sum(len(f['vars']) for f in fs) != len(fs) else '')
        r.chk(any(l == f"**Singletons: the reader's own persistent data ({cnt(single)}).**" for l in seg), f'{w}: singleton heading')
        restf = [f for f in p['fields'] if not f['singleton']]
        if restf: r.chk(any(l == f'**Every other field ({cnt(restf)}).**' for l in seg), f'{w}: heading of the other fields')
    elif p['kind'] in ('catalogue', 'art'):
        r.chk(any(l.startswith('No singleton on this page') for l in seg) or re.search('singleton', p.get('note') or '', re.I), f'{w}: a catalogue with no singleton does not say so')
    r.eq(f'{w} number of tables', len(tabs), len(groups))
    # S8: a field its own tier also meets locked has its note printed
    lk = [l for l in seg if ' and locked for ' in l and ', the field "' in l]
    want_lk = [f"{TIER[f['from']]} and locked for {TIER[f['from']]}, the field \"{norm(f['field'])}\": {norm(f.get('note') or 'no note in the source')}" for f in p['fields'] if f['from'] in f['locked_for']]
    r.eq(f'{w} locked notes', [unesc(l) for l in lk], want_lk)
    for (fields, show), (ti, head, rows) in zip(groups, tabs):
        want_rows, any_when = rows_of(fields, show)
        r.eq(f'{w} table head', head, ['Field - Var - Axis × Count', 'Type', 'From', 'Marks'] + (['When'] if any_when else []))
        nrows_doc += len(rows); nrows_src += len(want_rows)
        if len(rows) != len(want_rows): r.bad.append(f'{w}: {len(rows)} rows in the document, {len(want_rows)} bindings in the source')
        for a_, b_ in zip(rows, want_rows):
            if a_ != b_: r.bad.append(f'{w}: row {a_} against {b_}')
    # a singleton on a reading page is marked; on a catalogue the table says it
total_b = sum(len(f['vars']) for p in P for f in p['fields'])
r.eq('rows in all page tables', nrows_doc, total_b)
# the head line and the area headings
m = re.search(r'^([\d,]+) pages and ([\d,]+) fields, by area, then in the order of the source', txt, re.M)
r.eq('head counts', (m.group(1), m.group(2)), (num(len(P)), num(sum(len(p['fields']) for p in P))))
for area in AREA:
    ps = [p for p in P if p['area'] == area]
    if not ps: continue
    want = f"## {AREA[area]} · {num(len(ps))} page{'' if len(ps) == 1 else 's'}, {num(sum(len(p['fields']) for p in ps))} field{'' if sum(len(p['fields']) for p in ps) == 1 else 's'}"
    r.chk(want in lines, f'area heading missing: {want}')
    idx = next((l for l in lines if l.startswith(f'- **{AREA[area]} (')), None)
    want_idx = f"- **{AREA[area]} ({len(ps)}).** " + ', '.join(f"[`{p['id']}`](#{re.sub(r'[^A-Za-z0-9]+', '-', p['id'])})" for p in ps)
    r.eq(f'index line of {area}', idx, want_idx)
bad1 = r.done(f'{len(order)} pages, {nrows_doc} binding rows read, source has {total_b} bindings over {sum(len(p["fields"]) for p in P)} fields')

# ---- page index of REA_03
r2 = Rep('REA_03 M5 page index against pages.json and the anchors of REA_03A')
t3 = open(REA03, encoding='utf-8').read()
b = block(t3, 'pageindex').split('\n'); tabs = tables(b)
r2.eq('tables in the block', len(tabs), 1)
_, head, rows = tabs[0]
r2.eq('head', head, ['Area', 'Page', 'Name', 'Kind', 'Tiers', 'Fields', 'Bindings'])
r2.eq('rows', len(rows), len(P))
aset = set(anchors)
for row, p in zip(rows, P):
    m = re.match(r'^\[`([^`]+)`\]\(([^#)]+)#([^)]+)\)$', row[1])
    if not m: r2.bad.append(f'bad link cell {row[1]}'); continue
    r2.eq(f"{p['id']} id", m.group(1), p['id'])
    r2.chk(m.group(2) == 'REA_03A_Data_Variable_Map_Pages.md' and os.path.exists(os.path.dirname(REA03) + '/' + m.group(2)), f"{p['id']}: link file {m.group(2)}")
    r2.chk(m.group(3) in aset, f"{p['id']}: anchor {m.group(3)} is not in REA_03A")
    r2.chk(doc_pages.get(p['id'], {}).get('anchor') == m.group(3), f"{p['id']}: anchor {m.group(3)} is not the anchor of that page")
    r2.eq(f"{p['id']} cells", [row[0], row[2], row[3], row[4], row[5], row[6]], [AREA[p['area']], norm(p['name']), p['kind'], ', '.join(TIER[t] for t in p['tiers']), num(len(p['fields'])), num(sum(len(f['vars']) for f in p['fields']))])
m = re.match(r'^\s*([\d,]+) pages and ([\d,]+) fields\.', '\n'.join(l for l in b if l and not l.startswith('<!--')))
r2.eq('head counts', (m.group(1), m.group(2)), (num(len(P)), num(sum(len(p['fields']) for p in P))))
bad2 = r2.done(f'{len(rows)} index rows')
# every relative link of both documents resolves
r3 = Rep('links in REA_03 and REA_03A')
ids03 = set()
for name, t in (('REA_03', t3), ('REA_03A', txt)):
    for m in re.finditer(r'\]\(([^)#\s]*)(?:#([^)\s]+))?\)', t):
        f, anc = m.group(1), m.group(2)
        if f.startswith('http'): continue
        target = os.path.normpath(os.path.join(os.path.dirname(REA03), f)) if f else (REA03 if name == 'REA_03' else REA03A)
        if not os.path.exists(target): r3.bad.append(f'{name}: link to {f} does not exist'); continue
        if anc:
            tt = open(target, encoding='utf-8').read()
            if f'<a id="{anc}"></a>' not in tt:
                # a heading anchor of github
                heads = [re.sub(r'[^\w\- ]', '', re.sub(r'`', '', h.lstrip('#').strip().lower()), flags=re.U).replace(' ', '-') for h in tt.split('\n') if h.startswith('#')]
                if anc not in heads: r3.bad.append(f'{name}: anchor #{anc} not found in {os.path.basename(target)}')
n_links = len(re.findall(r'\]\(([^)#\s]*)(?:#([^)\s]+))?\)', t3)) + len(re.findall(r'\]\(([^)#\s]*)(?:#([^)\s]+))?\)', txt))
bad3 = r3.done(f'{n_links} links')
sys.exit(1 if bad1 + bad2 + bad3 else 0)
