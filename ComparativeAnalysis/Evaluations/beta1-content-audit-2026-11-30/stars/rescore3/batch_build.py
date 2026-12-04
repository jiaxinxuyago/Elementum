# Stars final corrective pass (2026-12-04): builds batch.json from batch_src.py and the live station, checks every row,
# writes the gate overlay, lays the batch over the assembled pages and measures them before and after.
#   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface stars --out <this folder>      -> pages.json (live pages)
#   python3 batch_build.py        -> batch.json, batch-overlay.json, pages-overlay.json, measures.json, the checks on stdout
#   node ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/gate.mjs <this folder>/batch-overlay.json --all
# Nothing outside this folder is written. `old` is read from the live station, so this is not to be rerun after landing.
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
STATION = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'
H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/'
sys.path.insert(0, HERE)
import batch_src as S

live = json.load(open(ROOT + STATION, encoding='utf8'))['candidates']['units']
meta = {x['key']: x for x in json.load(open(H + 'current.json', encoding='utf8'))['units']}
approved = json.load(open(HERE + '../batch-overlay.json', encoding='utf8'))['_approved']
first = json.load(open(HERE + '../batch.json', encoding='utf8'))
sample = {r['key'] for r in first if 'sample line the owner saw' in r.get('note', '').lower()}
protected = set(approved) | sample

sents = lambda t: [x.strip() for x in re.findall(r'[^.!?]+[.!?]+', t)]
tail = lambda k: k.split(' · ')[1]
full = lambda k: k if k.startswith('TEMPLATED') else 'STAR ' + k
AY = re.compile(r', and you\b')
USUAL = re.compile(r'\bthan usual\b', re.I)

rows, problems, seen = [], [], set()
for key0, items, findings, new, note in S.E:
    key = full(key0)
    if key in seen: problems.append(f'duplicate {key}')
    seen.add(key)
    if key not in live: problems.append(f'not in the station: {key}'); continue
    old = live[key]
    if isinstance(new, list):
        t = old
        for a, b in new:
            if t.count(a) != 1: problems.append(f'{key}: fragment found {t.count(a)} times: "{a}"')
            t = t.replace(a, b)
        new = t
    if new == old: problems.append(f'no change: {key}')
    its = set(items.split())
    if key in protected and not (note.startswith(S.AP) or note.startswith(S.SM)): problems.append(f'protected line without its note: {key}')
    if key in protected and not its & set('123456'): problems.append(f'protected line changed outside items 1 to 6: {key}')
    if key not in protected and (note.startswith(S.AP) or note.startswith(S.SM)): problems.append(f'note claims a protected line: {key}')
    if key in approved and not note.startswith(S.AP): problems.append(f'approved line carries the sample note: {key}')
    rows.append({'id': f'SF-{len(rows) + 1:03d}', 'item': ' + '.join('item ' + i for i in items.split()), 'key': key, 'file': STATION,
                 'old': old, 'new': new, 'note': f'[{findings}] {note}'})
json.dump(rows, open(HERE + 'batch.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

over = dict(live)
for r in rows: over[r['key']] = r['new']
def unit(k, t):
    if k in meta: return {'key': k, 'kind': meta[k]['kind'], 'page': meta[k]['page'], 'text': t}
    assert 'star_void' in k, k
    return {'key': k, 'kind': 'star_void', 'page': 'void', 'text': t}
json.dump({'units': [unit(k, t) for k, t in over.items()], '_approved': approved}, open(HERE + 'batch-overlay.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

# ── the laws, on every changed row (the gate checks the rest) ──
LAW = [(r'[—–;:]', 'dash, semicolon or colon'), (r'[*_]', 'italic mark'), (r'\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|at times)\b', 'hedge'),
       (r'(?<!around )\byou (both )?can\b', '"you can"'), (r'\b(fate|destiny|lucky|luck|fortune\w*|verdict)\b', 'fate word'), (r'\d', 'digit'),
       (r'\b(Catalysts?|Frictions?)\b', 'WM8'), (r'\b(guests?|gates?)\b', 'system word'), (r'\bthan usual\b.*\bthan usual\b', '"than usual" twice'),
       (r'\bhalf your age\b|\bremember your\b', 'hard news'), (r'\bafter your mid-thirties\b', 'span slip')]
for r in rows:
    for rx, name in LAW:
        m = re.search(rx, r['new'], re.I)
        if m: problems.append(f'{r["key"]}: {name} "{m.group(0)}"')
# decade and year units: the reader is the subject, nothing arrives, nobody else acts (a word screen; the reading was by hand)
FORE = re.compile(r'\b(nobody(?! else could)|no one|someone|others are|others give|people who meant|is offered|was made|bad news|setback smaller|narrow escape|each loss|'
                  r'a tight spot|carry you|knows how to celebrate|invitations?|when you are pushed|are wanted|before most people)\b', re.I)
for k, t in over.items():
    if k.startswith('STAR ') and tail(k).startswith('arriving.') and (m := FORE.search(t)): problems.append(f'{k}: forecast or third person "{m.group(0)}"')
# lived Day readings: nobody who must have existed
LIVED_DAY = re.compile(r'\b(visitors?|quarrels?|arguments?|the offer|household (guessing|needed|wanted)|people liked to visit|where people gathered)\b', re.I)
for k, t in over.items():
    if k.endswith('reading.day.lived') and (m := LIVED_DAY.search(t)): problems.append(f'{k}: someone who must have existed "{m.group(0)}"')
year_usual = [k for k, t in over.items() if k.endswith('arriving.year') and USUAL.search(t)]
if len(year_usual) > 3: problems.append(f'"than usual" in {len(year_usual)} year units (max 3)')

# ── item 4: what was read, what changed ──
READ = [k for k in live if k.startswith('STAR ') and (tail(k).startswith('arriving.decade') or tail(k) == 'arriving.year' or tail(k).endswith('.lived'))]
changed = {r['key'] for r in rows}
by_kind = collections.defaultdict(lambda: [0, 0])
for k in READ:
    kd = 'decade units' if 'decade' in k else 'year units' if k.endswith('arriving.year') else 'lived Day readings' if k.endswith('day.lived') else 'other lived readings'
    by_kind[kd][0] += 1; by_kind[kd][1] += k in changed

# ── openers within one gate and tense, across the corpus (the gate's own opener bank) ──
BANK = re.findall(r"'([^']+)'", re.search(r'const OPENER_BANK = \[(.*?)\];', open(H + 'gate.mjs', encoding='utf8').read(), re.S).group(1))
def opener(t):
    best = None
    for b in BANK:
        m = re.match(rf'^({b})\b', t, re.I)
        if m and (not best or len(m.group(1)) > len(best[1])): best = (b, m.group(1))
    return best[0] if best else ' '.join(re.findall(r"[a-z']+", t.lower())[:4])
def corpus_openers(units):
    g = collections.defaultdict(list)
    for k, t in units.items():
        m = re.match(r'^STAR [a-z]+ · (reading\.\w+\.\w+|arriving\.year)$', k)
        if m: g[m.group(1)].append(opener(t))
    return {tl: dict(collections.Counter(v).most_common(3)) | {'units': len(v)} for tl, v in sorted(g.items())}

# ── the pages, before and after ──
pages = json.load(open(HERE + 'pages.json', encoding='utf8'))
def overlay(pg):
    out = json.loads(json.dumps(pg))
    for s in out['sections']:
        if s.get('key') in over and s.get('key') in changed: s['text'] = over[s['key']]
    out.pop('check', None); return out
after_pages = [overlay(p) for p in pages]
json.dump(after_pages, open(HERE + 'pages-overlay.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

def measure(pg):
    prose = [s for s in pg['sections'] if s.get('key', '').startswith(('STAR', 'TEMPLATED tpl_stars'))]
    ss = [x for s in prose for x in sents(s['text'])]
    groups = collections.defaultdict(list); dec = collections.defaultdict(list)
    for s in prose:
        tl = tail(s['key'])
        if tl.startswith('reading.') or tl == 'arriving.year': groups[tl].append(opener(s['text']))
        if tl.startswith('arriving.decade'): dec[tl].append(opener(s['text']))
    def leads(gs):  # a repeated opener that holds more than a third of one gate and tense on the page
        out = []
        for tl, ops in gs.items():
            o, n = collections.Counter(ops).most_common(1)[0]
            if n >= 2 and n * 3 > len(ops): out.append(f'{tl}: "{o}" {n} of {len(ops)}')
        return out
    return {'sentences': len(ss), 'you_open': sum(x.startswith('You ') for x in ss), 'joint': sum(bool(AY.search(x)) for x in ss),
            'usual_units': sum(bool(USUAL.search(s['text'])) for s in prose), 'usual_words': sum(len(USUAL.findall(s['text'])) for s in prose),
            'leads': leads(groups), 'decade_leads': leads(dec)}
rep = [{'id': a['id'], 'before': measure(a), 'after': measure(b)} for a, b in zip(pages, after_pages) if a['id'] != 'T999']
def summ(side):
    xs = [r[side] for r in rep]; tot = sum(x['sentences'] for x in xs)
    lead_pages = [r['id'] for r in rep if r[side]['leads']]
    which = collections.Counter(l.split(':')[0] + ' ' + l.split(':')[1].rsplit(' ', 3)[0].strip() for r in rep for l in r[side]['leads'])
    return {'pages': len(xs), 'sentences': tot,
            '"You" opener share, all pages': round(sum(x['you_open'] for x in xs) / tot, 3),
            '"You" opener share a page: mean, lowest, highest': [round(sum(x['you_open'] / x['sentences'] for x in xs) / len(xs), 3),
                                                                 round(min(x['you_open'] / x['sentences'] for x in xs), 3), round(max(x['you_open'] / x['sentences'] for x in xs), 3)],
            'pages at half "You" openers or more': sum(x['you_open'] * 2 >= x['sentences'] for x in xs),
            '", and you" share, all pages': round(sum(x['joint'] for x in xs) / tot, 3),
            '", and you" share a page: mean, highest': [round(sum(x['joint'] / x['sentences'] for x in xs) / len(xs), 3), round(max(x['joint'] / x['sentences'] for x in xs), 3)],
            '"than usual": pages carrying it, mean a page, most on one page': [sum(x['usual_words'] > 0 for x in xs), round(sum(x['usual_words'] for x in xs) / len(xs), 2), max(x['usual_words'] for x in xs)],
            'pages where one opener leads more than a third within a gate and tense (readings and year units)': len(lead_pages),
            'those pages': lead_pages, 'the leading openers': dict(which.most_common(12)),
            'pages where a decade opener leads (fixed openers, owner decision, not changed)': sum(bool(x['decade_leads']) for x in xs)}
station_usual = lambda u: {'units with "than usual"': sum(bool(USUAL.search(t)) for t in u.values()),
                           'year units with "than usual"': sorted(k.split(' · ')[0][5:] for k, t in u.items() if k.endswith('arriving.year') and USUAL.search(t)),
                           '"You" opener share, station sentences': round(sum(x.startswith('You ') for t in u.values() for x in sents(t)) / sum(len(sents(t)) for t in u.values()), 3)}
M = {'station': {'before': station_usual(live), 'after': station_usual(over)},
     'openers within one gate and tense, corpus (top three)': {'before': corpus_openers(live), 'after': corpus_openers(over)},
     'pages': {'before': summ('before'), 'after': summ('after')},
     'item 4, read and changed': {k: {'read': v[0], 'changed': v[1]} for k, v in by_kind.items()} | {'total': {'read': len(READ), 'changed': len(set(READ) & changed)}},
     'rows by item': dict(sorted(collections.Counter(i for r in rows for i in r['item'].split(' + ')).items())),
     'protected lines changed': sorted(r['key'] for r in rows if r['key'] in protected),
     'per page': rep}
json.dump(M, open(HERE + 'measures.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

print('rows', len(rows), '| by item', M['rows by item'], '| protected changed', len(M['protected lines changed']))
print('item 4:', json.dumps(M['item 4, read and changed']))
for side in ('before', 'after'): print('station', side, json.dumps(M['station'][side], ensure_ascii=False))
for side in ('before', 'after'): print('pages', side, json.dumps({a: b for a, b in M['pages'][side].items() if a != 'those pages'}, ensure_ascii=False))
for tl in ('reading.month.now', 'reading.hour.now', 'reading.hour.coming', 'reading.day.coming', 'arriving.year'):
    print(tl, 'before', M['openers within one gate and tense, corpus (top three)']['before'][tl], '| after', M['openers within one gate and tense, corpus (top three)']['after'][tl])
print('\n'.join(problems) if problems else 'checks: clean')
