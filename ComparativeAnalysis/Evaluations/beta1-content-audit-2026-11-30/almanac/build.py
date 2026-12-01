# Your Almanac · Beta 1 content audit. Builds the auditors' group files and the cross-reader's catalogue from pages/ and
# pages.json (made by `node ComparativeAnalysis/Prompts/audit/pages.mjs --surface almanac --out <this folder>`), and the
# lead's mechanical scan (mechanical.json, not shown to auditors).   python3 build.py
import json, re, os, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../..') + '/'
pages = json.load(open(HERE + 'pages.json', encoding='utf8'))
station = json.load(open(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json', encoding='utf8'))['candidates']['units']
blocks = {}
for g in ['day', 'month', 'year', 'unreached']:
    t = open(HERE + f'pages/{g}.md', encoding='utf8').read()
    for b in re.split(r'\n(?=## )', t)[1:]:
        blocks[b[3:7]] = b.rstrip() + '\n'
ids = {g: [p['id'] for p in pages if p['group'] == g] for g in ['day', 'month', 'year', 'unreached']}
GROUPS = {'DA': ids['day'][0::2], 'DB': ids['day'][1::2], 'MA': ids['month'][0::2], 'MB': ids['month'][1::2], 'YA': ids['year'] + ids['unreached']}
NAMES = {'DA': 'Day pages, first half', 'DB': 'Day pages, second half', 'MA': 'Month pages, first half', 'MB': 'Month pages, second half', 'YA': 'Year pages and the units no sampled page reaches'}
for g, lst in GROUPS.items():
    out = f'# Your Almanac · group {g} · {NAMES[g]} · {len(lst)} pages\n\nEach block: **PART** engine facts [station key] then the text as the reader sees it. Parts marked "engine clause", "screen text" or "engine rows" are code, not station text.\n\n' + '\n'.join(blocks[i] for i in lst)
    open(HERE + f'groups/group-{g}.md', 'w', encoding='utf8').write(out)
    print(g, len(lst), len(out) // 1024, 'KB')

# the catalogue: every unit once, by family, with the pages that show it
shown = collections.defaultdict(list); other = {}
for p in pages:
    if p['group'] == 'unreached': continue
    for s in p['sections']:
        for k in (s.get('key') or '').split(' + '):
            if not k: continue
            if p['id'] not in shown[k]: shown[k].append(p['id'])
            if k not in station: other[k] = s['text']
# a year page's energy and landing lines carry Almanac keys but Life Chapters' text
year_text = {}
for p in pages:
    if p['group'] != 'year': continue
    for s in p['sections']:
        if s['head'] in ('THE YEAR CARRIES', 'WHERE IT LANDS') and s.get('key') and (s['key'].startswith('ENERGY') or '· land.year.' in s['key']): year_text[s['key']] = s['text']
def fam(k):
    if k.startswith('ENERGY'): return '1 · Energy lines (ENERGY <function> · <day|month|year>.<state>; .a/.b are alternating variants; states: need, grow, heavy, even, core_under, core_over, core_even)'
    if '· head.' in k: return '2 · Headline halves (joined on the page as "<energy half>, and <landing half>")'
    if '· ground.' in k or '· rule.' in k: return '3 · The ground line and the "Use it" action line'
    if '· land.' in k or '· echo.' in k: return '4 · Landings and echoes (land.<day|month>.<bond kind>.<gate>)'
    if 'favours' in k: return '5 · Favours pairs ("lean|over", shown as "lean over over"; GOD <ten god> · favours.<horizon>.<domain>.<helping|heavy>)'
    if k.startswith('PUSH'): return '7 · Reminder bodies (reminders are switched off; the title would be the headline)'
    return '6 · Star days, markers and pillar days'
cat = collections.defaultdict(list)
for k in sorted(station): cat[fam(k)].append(k)
out = ['# Your Almanac · the catalogue · every station unit once\n', f'{len(station)} units in `TEMPLATED/tpl_almanac.json`. `{{el}}`, `{{g}}`, `{{e}}`, `{{fn}}` are filled by the resolver. After each unit: the sampled pages that show it (D = Day, M = Month, Y = Year); "not sampled" means no sampled page reaches it.\n']
for f in sorted(cat):
    out.append(f'\n## {f}\n')
    for k in cat[f]:
        pg = shown.get(k, [])
        note = ''
        if k in year_text and year_text[k].replace('Fire', '{el}') != station[k]: note = '  \n  _On the Year page this key shows Life Chapters\' text instead (see part 8); this Almanac text never shows._'
        out.append(f'- **[{k}]** {station[k]}  \n  pages: {", ".join(pg[:14]) + (" …" if len(pg) > 14 else "") if pg else "not sampled"}{note}')
out.append('\n## 8 · Other sections\' lines shown on the Year page (context; findings go under "For other sections")\n')
for k in sorted(set(list(other) + list(year_text))):
    t = other.get(k) or year_text[k]
    out.append(f'- **[{k}]** {t}  \n  pages: {", ".join(shown[k][:14])}')
open(HERE + 'groups/catalogue.md', 'w', encoding='utf8').write('\n'.join(out) + '\n')
print('catalogue', len('\n'.join(out)) // 1024, 'KB', 'other', len(other), 'year_text', len(year_text))

# the lead's mechanical scan
GEN = {'Wood': 'Fire', 'Fire': 'Earth', 'Earth': 'Metal', 'Metal': 'Water', 'Water': 'Wood'}; CTRL = {'Wood': 'Earth', 'Earth': 'Water', 'Water': 'Fire', 'Fire': 'Metal', 'Metal': 'Wood'}
def fn(dm, e): return 'Body' if dm == e else 'Expression' if GEN[dm] == e else 'Mind' if GEN[e] == dm else 'Action' if CTRL[dm] == e else 'Order'
GROW = {'Overfueled': {'Expression', 'Action', 'Order'}, 'Underfueled': {'Body', 'Mind'}}
mech = {'function_mismatch': [], 'direction_mismatch': [], 'ground_mismatch': [], 'laws': [], 'budget': [], 'page_repeats': []}
for p in pages:
    m = re.search(r'Day Master \S+ (\w+) · (\w+)', p['title'])
    if not m: continue
    dm, cond = m.groups(); h = p['sections'][0]['sub'].split(' · '); el, f, d = h[0], h[1], h[2]
    if fn(dm, el) != f: mech['function_mismatch'].append([p['id'], dm, el, f])
    if cond in GROW and d != 'even' and ((f in GROW[cond]) != (d == 'grow')): mech['direction_mismatch'].append([p['id'], cond, f, d])
    s1 = p['sections'][1]['sub']; mm = re.search(r'(\w+) over (\w+)', s1); g = p['sections'][2]['sub']; e, ge = mm.groups()
    want = 'matches' if e == ge else 'feeds' if GEN[ge] == e else 'drains' if GEN[e] == ge else 'presses' if CTRL[e] == ge else 'resists'
    if want != g: mech['ground_mismatch'].append([p['id'], e, ge, g, want])
    if '; clean' not in (p.get('check') or '') and p.get('check'): mech['page_repeats'].append([p['id'], p['check']])
LAW = [('em or en dash', r'[—–]'), ('semicolon', r';'), ('colon', r':'), ('hedge', r'\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|could)\b'), ('you can', r'\byou can\b'), ('fate word', r'\b(fate|destiny|lucky|luck|fortune|verdict)\b'), ('absolute (file only if false or unkind)', r'\b(never|always|nothing|nobody|everyone)\b'), ('digit', r'\d'), ('system word', r'\b(gate|seat|bond|pillar|branch|stem|root|void|solar month)\b'), ('already', r'\balready\b'), ('", and you"', r', and you\b'), ('you feel', r'\byou feel\b'), ('italic', r'(^|\s)[*_]\w')]
BUD = [('ENERGY', 16, 32), ('· land.', 16, 38), ('· echo.', 10, 25), ('· mark.', 12, 30), ('STAR', 12, 30), ('· pillar.', 20, 40), ('· ground.', 8, 20)]
for k, t in station.items():
    for name, rx in LAW:
        for x in re.finditer(rx, t, re.I): mech['laws'].append([k, name, x.group(0), t])
    n = len(t.split())
    for pre, lo, hi in BUD:
        if (k.startswith(pre) or pre in k) and 'head.' not in k and 'favours' not in k and not (lo <= n <= hi) and k != 'TEMPLATED tpl_almanac · ground.matches': mech['budget'].append([k, n, f'{lo}-{hi}', t])
json.dump(mech, open(HERE + 'mechanical.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print({k: len(v) for k, v in mech.items()})
