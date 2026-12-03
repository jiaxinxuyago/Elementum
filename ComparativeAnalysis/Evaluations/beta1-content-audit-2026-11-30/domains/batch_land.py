# Domains, Blueprint and seat readings rewrite batch (2026-12-03): lands batch.json (rows on existing keys), the coordinator's
# rows (batch-coordinator-rows.json: a batch row's text changed at landing, or a unit outside the batch that a new gate rule caught)
# and batch-new-keys.json (new units of TEMPLATED/tpl_depth.json) in the station, then transcribes the seat fields into
# Elementum_App/src/content/positions.js (the hand transcription: each seat string replaced whole).
#   python3 batch_land.py            dry run: asserts every old text in the station and in positions.js, writes batch-landed.json
#   python3 batch_land.py --write    the same, and writes the station files and positions.js
#   --drop DOM-012,NK-038            leave rows out
# Old texts go to candidates.__ore.retired_2026-12-03_beta1_batch, keyed by field path as the earlier retired_* areas of
# these files are, with one $provenance row per field in the shape the 2026-12-01 audit tweaks used.
# After --write the station holds the new texts, so a second run stops on the first assert.
# Then: node tools/build-domains-content.mjs, build-depth-content.mjs, build-template-twins.mjs (from Elementum_App).
import json, os, sys, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains'
ST = 'Reading/Database/templates/by_axis/json/'
POSJS = ROOT + 'Elementum_App/src/content/positions.js'
DATE = '2026-12-03'
AREA = 'retired_2026-12-03_beta1_batch'
DROP = set(sys.argv[sys.argv.index('--drop') + 1].split(',')) if '--drop' in sys.argv else set()
WRITE = '--write' in sys.argv
dump = lambda d: json.dumps(d, indent=2, ensure_ascii=False) + '\n'

rows = [dict(r) for r in json.load(open(HERE + 'batch.json', encoding='utf8')) if r['id'] not in DROP]
if os.path.exists(HERE + 'batch-coordinator-rows.json'):
    by_id = {r['id']: r for r in rows}
    for y in json.load(open(HERE + 'batch-coordinator-rows.json', encoding='utf8')):
        if y['id'] in DROP: continue
        if y['batch_row']:       # a batch row changed at landing: its old is the writer's new text
            r = by_id[y['batch_row']]; assert r['key'] == y['key'] and r['new'] == y['old'], y['id']
            r['writer_new'] = r['new']; r['new'] = y['new']; r['ruling'] += ' + ' + y['ruling']; r['id'] += '+' + y['id']
            r['note'] = ((r.get('note') or '') + ' Changed at landing (' + y['id'] + '): ' + y['note']).strip()
        else:                    # a unit the batch did not hold, caught by a gate rule the rulings require
            rows.append({'id': y['id'], 'ruling': y['ruling'], 'key': y['key'], 'file': y['file'], 'old': y['old'], 'new': y['new'], 'note': 'Coordinator row. ' + y['note']})
newkeys = [dict(r) for r in json.load(open(HERE + 'batch-new-keys.json', encoding='utf8')) if r['id'] not in DROP]

docs = {}
def doc(rel):
    if rel not in docs:
        raw = open(ROOT + rel, encoding='utf8').read(); d = json.loads(raw)
        assert dump(d) == raw, 'the re-dump does not reproduce the file byte for byte: ' + rel
        docs[rel] = d
    return docs[rel]

def place(r):
    """(container dict, last key, field path as $provenance names it) of a row's unit."""
    axis, name, path = re.match(r'^(\w+) (\S+) · (.+)$', r['key']).groups()
    rel = r['file']; c = doc(rel)['candidates']
    if rel.endswith('TEMPLATED/tpl_depth.json'): return c['units'], r['key'], 'units.' + r['key']
    if axis == 'POSITION': assert rel == f'{ST}POSITION/{name}.json', r['id']
    elif axis == 'GOD': assert rel == f'{ST}GOD/{name}.json', r['id']
    else: assert axis == 'TEMPLATED' and rel == f'{ST}TEMPLATED/{name}.json', r['id']
    parts = path.split('.'); node = c
    for p in parts[:-1]: node = node[p]
    return node, parts[-1], path

by = collections.Counter(); files = collections.Counter(); seen = set()
for r in rows:
    node, k, field = place(r); d = doc(r['file'])
    assert r['key'] not in seen, 'a key twice: ' + r['key']; seen.add(r['key'])
    assert node.get(k) == r['old'], f'old is not the live text: {r["id"]} {r["key"]}'
    assert r['new'] != r['old'] and r['new'].strip() == r['new'], f'no change or stray space: {r["id"]}'
    node[k] = r['new']                                   # in place: the key keeps its position
    area = d['candidates']['__ore'].setdefault(AREA, {})
    assert field not in area, r['id']; area[field] = r['old']
    d['$provenance'].append({'field': field, 'adopted_from': REL + ('/batch-coordinator-rows.json' if 'CO-' in r['id'] else '/batch.json'), 'date': DATE,
        'ruling': f'Beta 1 content audit 2026-11-30, the Domains rewrite batch, ruling {r["ruling"]} ({r["id"]}); owner AD-ALL A and CS-ALL A, 2026-12-01'})
    files[r['file'].replace(ST, '')] += 1
    for part in r['ruling'].split(' + '): by['MINOR' if part.startswith('MINOR') else part.split(' ')[0]] += 1
for r in newkeys:
    assert r['file'].endswith('TEMPLATED/tpl_depth.json') and r['old'] == ''
    d = doc(r['file']); u = d['candidates']['units']
    assert r['key'] not in u, 'new key already in the station: ' + r['key']
    u[r['key']] = r['new']
    d['$provenance'].append({'field': 'units.' + r['key'], 'adopted_from': REL + '/batch-new-keys.json', 'date': DATE,
        'ruling': f'Beta 1 content audit 2026-11-30, the Domains rewrite batch, ruling {r["ruling"]} ({r["id"]}), a new key; owner AD-ALL A, 2026-12-01'})
    by[r['ruling'].split(' ')[0] + ' (new keys)'] += 1
if newkeys:   # tpl_depth keeps its units sorted by key (build-depth-content --adopt sorts them), so the new keys are sorted in
    d = doc(ST + 'TEMPLATED/tpl_depth.json'); u = d['candidates']['units']
    before = [k for k in u if k not in {r['key'] for r in newkeys}]
    assert before == sorted(before), 'tpl_depth units were not sorted by key'
    d['candidates']['units'] = {k: u[k] for k in sorted(u)}

# positions.js: the seat card's fields, each string replaced whole
js = open(POSJS, encoding='utf8').read(); njs = 0
lit = lambda t: "'" + t.replace('\\', '\\\\').replace("'", "\\'") + "'"
CARD = re.compile(r'^POSITION (\w+) · (teaser|reading|relations|turn_catalyst|turn_friction|shadow_line|health_line|domain_readings\.(\w+))$')
for r in rows:
    m = CARD.match(r['key'])
    if not m: continue
    seat, field, dom = m.groups(); a = js.index(f'\n  {seat}: {{\n'); b = js.index('\n  },\n', a) + 1
    block = js[a:b]; name = dom or field
    old_line = f'{name}: {lit(r["old"])},\n'; new_line = f'{name}: {lit(r["new"])},\n'
    assert block.count(old_line) == 1, f'positions.js does not hold the old text once: {r["id"]} {r["key"]}'
    js = js[:a] + block.replace(old_line, new_line) + js[b:]; njs += 1

json.dump(rows + newkeys, open(HERE + 'batch-landed.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('rows', len(rows), '| new keys', len(newkeys), '| station files', len(docs), '| positions.js strings', njs)
print('by ruling:', dict(sorted(by.items())))
print('by axis:', dict(collections.Counter(f.split('/')[0] for f in files.elements())))
if WRITE:
    for rel, d in docs.items(): open(ROOT + rel, 'w', encoding='utf8').write(dump(d))
    open(POSJS, 'w', encoding='utf8').write(js)
    print('written:', len(docs), 'station files and positions.js')
else: print('dry run: nothing written')
