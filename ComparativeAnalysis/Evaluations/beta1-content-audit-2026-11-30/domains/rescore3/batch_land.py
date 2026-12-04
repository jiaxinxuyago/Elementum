# Domains, Blueprint and seat readings final pass (2026-12-04), the last corrective pass after the second re-score:
# lands rescore3/batch.json (429 rows on existing keys, built and gated by tools/build.py --gate) and
# rescore3/batch-new-keys.json (2 new keys: domain_note.ahead.Love in TEMPLATED/tpl_domains.json, read by the resolver,
# and bond.none_hard.nohour in TEMPLATED/tpl_depth.json, stored and NOT read: its wording waits on the owner's ENG-Q3)
# in the station, then transcribes the seat fields into Elementum_App/src/content/positions.js (each seat string
# replaced whole).
# Adapted from ../rescore/batch_land.py (the corrective batch). It refuses a row whose key is in
# ../rescore/batch-held.json, any defline (AU-16 rules the defline as naming) and any other naming field.
#   python3 batch_land.py            dry run: asserts every old text in the station and in positions.js, writes batch-landed.json
#   python3 batch_land.py --write    the same, and writes the station files and positions.js
#   --drop DR3-012,DR3-N2            leave rows out
# Old texts go to candidates.__ore.retired_2026-12-04_beta1_final, keyed by field path as the earlier retired_* areas
# are, with one $provenance row per field: "Beta 1 content audit, final pass, item <n> (<row id>)".
# After --write the station holds the new texts, so a second run stops on the first assert.
# Then: node tools/build-domains-content.mjs, build-depth-content.mjs, build-template-twins.mjs (from Elementum_App).
import json, os, sys, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/rescore3'
ST = 'Reading/Database/templates/by_axis/json/'
POSJS = ROOT + 'Elementum_App/src/content/positions.js'
DATE = '2026-12-04'
AREA = 'retired_2026-12-04_beta1_final'
DROP = set(sys.argv[sys.argv.index('--drop') + 1].split(',')) if '--drop' in sys.argv else set()
WRITE = '--write' in sys.argv
dump = lambda d: json.dumps(d, indent=2, ensure_ascii=False) + '\n'
item_no = lambda r: ' + '.join(p.split(' · ')[0] for p in r['item'].split(' + '))

rows = [dict(r) for r in json.load(open(HERE + 'batch.json', encoding='utf8')) if r['id'] not in DROP]
newkeys = [dict(r) for r in json.load(open(HERE + 'batch-new-keys.json', encoding='utf8')) if r['id'] not in DROP]
held = {r['key'] for r in json.load(open(HERE + '../rescore/batch-held.json', encoding='utf8'))}
NAMING = re.compile(r'· (defline|definition_line|persona_name|canonical_name|term|term_zh|keyword|label)$')

def refuse(key, rid):
    if key in held: sys.exit(f'REFUSED: a held unit (../rescore/batch-held.json): {rid} {key}')
    if NAMING.search(key): sys.exit(f'REFUSED: a defline or naming sentence: {rid} {key}')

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
    if axis in ('POSITION', 'GOD', 'TG_PATTERN'): assert rel == f'{ST}{axis}/{name}.json', r['id']
    else: assert axis == 'TEMPLATED' and rel == f'{ST}TEMPLATED/{name}.json', r['id']
    parts = path.split('.'); node = c
    for p in parts[:-1]: node = node[p]
    return node, parts[-1], path

def prov(d, field, src, r, extra=''):
    d['$provenance'].append({'field': field, 'adopted_from': REL + '/' + src, 'date': DATE,
        'ruling': f'Beta 1 content audit, final pass, item {item_no(r)} ({r["id"]}){extra}'})

by = collections.Counter(); files = collections.Counter(); seen = set()
for r in rows:
    refuse(r['key'], r['id'])
    node, k, field = place(r); d = doc(r['file'])
    assert r['key'] not in seen, 'a key twice: ' + r['key']; seen.add(r['key'])
    if node.get(k) != r['old']:
        sys.exit(f'STOP: old is not the live text: {r["id"]} {r["key"]}')
    assert r['new'] != r['old'] and r['new'].strip() == r['new'], f'no change or stray space: {r["id"]}'
    node[k] = r['new']                                   # in place: the key keeps its position
    area = d['candidates']['__ore'].setdefault(AREA, {})
    assert field not in area, r['id']; area[field] = r['old']
    prov(d, field, 'batch.json', r)
    files[r['file'].replace(ST, '')] += 1
    for part in item_no(r).split(' + '): by[part] += 1
for r in newkeys:
    refuse(r['key'], r['id'])
    assert r['old'] == '', r['id']
    d = doc(r['file'])
    if r['file'].endswith('TEMPLATED/tpl_domains.json'):
        m = re.match(r'^TEMPLATED tpl_domains · (domain_note\..+)$', r['key']); assert m, r['id']
        parts = m.group(1).split('.'); node = d['candidates']
        for p in parts[:-1]: node = node.setdefault(p, {})
        assert parts[-1] not in node, 'new key already in the station: ' + r['key']
        node[parts[-1]] = r['new']; field = m.group(1); extra = ', a new key'
    elif r['file'].endswith('TEMPLATED/tpl_depth.json'):
        # bond.none_hard.nohour: stored only. depthResolve.js does not read it (ENG-Q3 open with the owner)
        assert r['key'] == 'TEMPLATED tpl_depth · bond.none_hard.nohour', r['id']
        u = d['candidates']['units']; assert r['key'] not in u, 'new key already in the station: ' + r['key']
        u[r['key']] = r['new']
        d['candidates']['units'] = dict(sorted(u.items()))   # the units are kept in key order (build-depth-content.mjs)
        field = 'units.' + r['key']; extra = ', a new key, stored and not read by the resolver until the owner answers ENG-Q3'
    else: sys.exit('a new key in a file this script does not know: ' + r['id'])
    prov(d, field, 'batch-new-keys.json', r, extra)
    by[item_no(r) + ' (new keys)'] += 1

# positions.js: the seat card's fields, each string replaced whole (the defline never: refused above)
js = open(POSJS, encoding='utf8').read(); njs = 0
lit = lambda t: "'" + t.replace('\\', '\\\\').replace("'", "\\'") + "'"
CARD = re.compile(r'^POSITION (\w+) · (teaser|reading|relations|turn_catalyst|turn_friction|shadow_line|health_line|domain_readings\.(\w+))$')
for r in rows:
    m = CARD.match(r['key'])
    if not m: continue
    seat, field, dom = m.groups(); a = js.index(f'\n  {seat}: {{\n'); b = js.index('\n  },\n', a) + 1
    block = js[a:b]; name = dom or field
    old_line = f'{name}: {lit(r["old"])},\n'; new_line = f'{name}: {lit(r["new"])},\n'
    if block.count(old_line) != 1:
        sys.exit(f'STOP: positions.js does not hold the old text once: {r["id"]} {r["key"]}')
    js = js[:a] + block.replace(old_line, new_line) + js[b:]; njs += 1

json.dump(rows + newkeys, open(HERE + 'batch-landed.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('rows', len(rows), '| new keys', len(newkeys), '| station files', len(docs), '| positions.js strings', njs)
print('by item:', dict(sorted(by.items())))
print('by axis:', dict(collections.Counter(f.split('/')[0] + ('/' + f.split('/')[1] if f.startswith('TEMPLATED') else '') for f in files.elements())))
if WRITE:
    for rel, d in docs.items(): open(ROOT + rel, 'w', encoding='utf8').write(dump(d))
    open(POSJS, 'w', encoding='utf8').write(js)
    print('written:', len(docs), 'station files and positions.js')
else: print('dry run: nothing written')
