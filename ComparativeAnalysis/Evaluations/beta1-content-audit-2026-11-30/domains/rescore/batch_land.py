# Domains, Blueprint and seat readings corrective batch (2026-12-04), the batch written after the Domains re-score:
# lands rescore/batch.json (rows on existing keys) and rescore/batch-new-keys.json (the person-first Domains notes, new
# keys of TEMPLATED/tpl_domains.json under domain_note.*) in the station, then transcribes the seat fields into
# Elementum_App/src/content/positions.js (the hand transcription: each seat string replaced whole).
# Adapted from ../batch_land.py (the first Domains batch, 2026-12-03). rescore/batch-held.json is never read: those
# units stay as they are.
#   python3 batch_land.py            dry run: asserts every old text in the station and in positions.js, writes batch-landed.json
#   python3 batch_land.py --write    the same, and writes the station files and positions.js
#   --drop DRC-012,NK-003            leave rows out
# Old texts go to candidates.__ore.retired_2026-12-04_beta1_rescore, keyed by field path as the earlier retired_* areas
# are, with one $provenance row per field: "Beta 1 content audit, re-score corrective, rule <n> (<row id>)".
# After --write the station holds the new texts, so a second run stops on the first assert.
# Then: node tools/build-domains-content.mjs, build-depth-content.mjs, build-template-twins.mjs (from Elementum_App).
import json, os, sys, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/domains/rescore'
ST = 'Reading/Database/templates/by_axis/json/'
POSJS = ROOT + 'Elementum_App/src/content/positions.js'
DATE = '2026-12-04'
AREA = 'retired_2026-12-04_beta1_rescore'
DROP = set(sys.argv[sys.argv.index('--drop') + 1].split(',')) if '--drop' in sys.argv else set()
WRITE = '--write' in sys.argv
dump = lambda d: json.dumps(d, indent=2, ensure_ascii=False) + '\n'
rule_no = lambda r: ' + '.join(p.split(' · ')[0] for p in r['rule'].split(' + '))

rows = [dict(r) for r in json.load(open(HERE + 'batch.json', encoding='utf8')) if r['id'] not in DROP]
newkeys = [dict(r) for r in json.load(open(HERE + 'batch-new-keys.json', encoding='utf8')) if r['id'] not in DROP]
held = {r['key'] for r in json.load(open(HERE + 'batch-held.json', encoding='utf8'))}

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
        'ruling': f'Beta 1 content audit, re-score corrective, rule {rule_no(r)} ({r["id"]}){extra}'})

by = collections.Counter(); files = collections.Counter(); seen = set()
for r in rows:
    assert r['key'] not in held, 'a held unit in the batch: ' + r['key']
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
    for part in rule_no(r).split(' + '): by[part] += 1
for r in newkeys:
    assert r['old'] == '' and r['file'].endswith('TEMPLATED/tpl_domains.json'), r['id']
    m = re.match(r'^TEMPLATED tpl_domains · (domain_note\..+)$', r['key']); assert m, r['id']
    d = doc(r['file']); parts = m.group(1).split('.'); node = d['candidates']
    for p in parts[:-1]: node = node.setdefault(p, {})
    assert parts[-1] not in node, 'new key already in the station: ' + r['key']
    node[parts[-1]] = r['new']
    prov(d, m.group(1), 'batch-new-keys.json', r, ', a new key')
    by[rule_no(r) + ' (new keys)'] += 1

# positions.js: the seat card's fields, each string replaced whole
js = open(POSJS, encoding='utf8').read(); njs = 0
lit = lambda t: "'" + t.replace('\\', '\\\\').replace("'", "\\'") + "'"
CARD = re.compile(r'^POSITION (\w+) · (teaser|reading|relations|turn_catalyst|turn_friction|shadow_line|health_line|defline|domain_readings\.(\w+))$')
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
print('by rule:', dict(sorted(by.items())))
print('by axis:', dict(collections.Counter(f.split('/')[0] + ('/' + f.split('/')[1] if f.startswith('TEMPLATED') else '') for f in files.elements())))
if WRITE:
    for rel, d in docs.items(): open(ROOT + rel, 'w', encoding='utf8').write(dump(d))
    open(POSJS, 'w', encoding='utf8').write(js)
    print('written:', len(docs), 'station files and positions.js')
else: print('dry run: nothing written')
