"""Check 1: the flags block of REA_03 against work/2/FLAGS.md (the hand-finished list of Phase 2). Nothing left out."""
from common import *
HERE = os.path.dirname(os.path.abspath(__file__))
fl = open(HERE + '/../../2/FLAGS.md', encoding='utf-8').read()
b = block(open(REA03, encoding='utf-8').read(), 'flags')
def nz(s): return re.sub(r'\s+', ' ', s.replace('`', '').replace('\\*', '*').replace('\\|', '|').replace('\\<', '<').replace('\\_\\_', '__').replace('·', '_').replace(' _ ', ' · ')).strip()
r = Rep('flags block of REA_03 against work/2/FLAGS.md')
def sec(text, start, stops):
    i = text.index(start); j = min([text.index(s, i + 1) for s in stops if s in text[i + 1:]] or [len(text)]); return text[i:j]
# part 1: headings and bullets
f1 = sec(fl, '## 1. ', ['## 2. ']); b1 = sec(b, '### 1. ', ['### 2. '])
fh = [nz(l.lstrip('# ')) for l in f1.split('\n') if l.startswith('### ')]
bh = [nz(l.lstrip('# ')) for l in b1.split('\n') if l.startswith('#### ')]
fh2 = [re.sub(r' × ', ' × ', x) for x in fh]
r.eq('part 1 headings', bh, fh2)
fb = [nz(l) for l in f1.split('\n') if l.startswith('- ')]; bb = [nz(l) for l in b1.split('\n') if l.startswith('- ')]
r.eq('part 1 bullet count', len(bb), len(fb))
for x, y in zip(bb, fb):
    if x != y: r.bad.append(f'part 1 bullet differs:\n        REA_03 : {x[:300]}\n        FLAGS  : {y[:300]}')
# part 2 rows
f2 = sec(fl, '## 2. ', ['## 3. ']); b2 = sec(b, '### 2. ', ['### 3. '])
ft = tables(f2.split('\n'))[0][2]; bt = tables(b2.split('\n'))[0][2]
r.eq('part 2 rows', len(bt), len(ft))
for x, y in zip(bt, ft):
    xx = [nz(c) for c in x]; yy = [nz(c) for c in y]
    if xx[:5] != yy[:5]: r.bad.append(f'part 2 row differs: {xx[:5]} against {yy[:5]}')
    # homes: REA_03 prints the first two and a count, FLAGS.md all
    xh = xx[5].split(' and ')[0].split(', '); yh = yy[5].split(', ')
    if xh != yh[:len(xh)]: r.bad.append(f'part 2 homes of {xx[0]}: {xx[5]} against {yy[5]}')
    if xx[6].split(':')[0] != yy[6].split(':')[0]: r.bad.append(f'part 2 pages of {xx[0]}: {xx[6]} against {yy[6]}')
# part 3
f3 = [nz(l) for l in sec(fl, '## 3. ', ['## 4. ']).split('\n') if l.startswith('- ')]; b3 = [nz(l) for l in sec(b, '### 3. ', ['### 4. ']).split('\n') if l.startswith('- ')]
r.eq('part 3 bullets', b3, f3)
# part 4
ft = tables(sec(fl, '## 4. ', ['## 5. ']).split('\n'))[0][2]; bt = tables(sec(b, '### 4. ', ['### 5. ']).split('\n'))[0][2]
r.eq('part 4 rows', [[nz(c) for c in x] for x in bt], [[nz(c) for c in x] for x in ft])
# part 5
f5 = sec(fl, '## 5. ', ['## 6. ']); b5 = sec(b, '### 5. ', ['### 6. '])
fb = [nz(l) for l in f5.split('\n') if l.startswith('- ')]; bb = [nz(l) for l in b5.split('\n') if l.startswith('- ')]
r.eq('part 5 bullets (AXIS_CHANGED, COUNT_UNPROVEN)', bb, fb)
ftabs = tables(f5.split('\n')); btabs = tables(b5.split('\n'))
r.eq('part 5 tables', len(btabs), len(ftabs))
for (i, h, rows), (i2, h2, rows2) in zip(btabs, ftabs):
    r.eq(f'part 5 table {h[0]}..{h[-1]} rows', [[nz(c) for c in x] for x in rows], [[nz(c) for c in x] for x in rows2])
for key in ('rows of the obsolete list are written content', 'The largest, by units', 'variables are text a reader sees', 'No axis carries it', 'variables are read for fewer members'):
    x = next((nz(l) for l in b5.split('\n') if key in l), None); y = next((nz(l) for l in f5.split('\n') if key in l), None)
    if x is None or y is None: r.bad.append(f'part 5 line "{key}" missing on one side'); continue
    # compare the numbers of the two sentences
    if re.findall(r'[\d,]+', x) != re.findall(r'[\d,]+', y): r.bad.append(f'part 5 numbers differ in "{key}":\n        REA_03 : {x[:260]}\n        FLAGS  : {y[:260]}')
# part 7 against the appendix
fa = fl[fl.index('## Appendix'):]
fam = collections.OrderedDict(); cur = None
for l in fa.split('\n'):
    m = re.match(r'^### `([^`]+)` × (\d+): (\d+) fields? on (\d+) pages?', l)
    if m: cur = m.group(1); fam[cur] = dict(count=int(m.group(2)), nf=int(m.group(3)), np=int(m.group(4)), pages=collections.OrderedDict()); continue
    if cur and l.startswith('- '):
        pg, fs = l[2:].split(': ', 1); fam[cur]['pages'][pg] = fs
b7 = [l for l in sec(b, '### 7. ', []).split('\n') if l.startswith('- ')]
r.eq('part 7 families', len(b7), len(fam))
got = {}
for l in b7:
    m = re.match(r'^- `([^`]+) × (\d+)`, (\d+) fields? on (\d+) pages?\. (.*)\.$', l)
    a = next(x for x in A if x['display'] == m.group(1))
    pages = collections.OrderedDict()
    for part in re.split(r'\. (?=`[a-z]+[.\w]*`: )', m.group(5)):
        pm = re.match(r'^`([^`]+)`: (.*)$', part); pages[pm.group(1)] = pm.group(2)
    got[a['id']] = dict(count=int(m.group(2)), nf=int(m.group(3)), np=int(m.group(4)), pages=pages)
r.eq('part 7 family ids', sorted(got), sorted(fam))
for k in fam:
    if k not in got: continue
    g, f = got[k], fam[k]
    r.eq(f'{k} count, fields, pages', (g['count'], g['nf'], g['np']), (f['count'], f['nf'], f['np']))
    r.eq(f'{k} pages', sorted(g['pages']), sorted(f['pages']))
    for p in f['pages']:
        if p in g['pages']:
            x = sorted(unesc(s).strip() for s in g['pages'][p].split(' / ')); y = sorted(s.strip() for s in f['pages'][p].split(', '))
            if len(x) != len(y) and len(' / '.join(x)) != len(', '.join(y)) + (len(x) - 1): r.bad.append(f'{k} on {p}: {len(x)} fields in REA_03, {len(y)} in FLAGS.md: {x} against {y}')
# head sentence
r.eq('head sentence', nz(next(l for l in b.split('\n') if l.startswith('The map holds'))), nz(next(l for l in fl.split('\n') if l.startswith('The map holds'))))
sys.exit(1 if r.done(f'{len(bh)} to write, {len(bt)} families, {len(b7)} families page by page') else 0)
