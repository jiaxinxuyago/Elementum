# Stars rewrite batch (2026-12-03): lands batch.json, batch-coordinator-rows.json (the seven year units reworded for a label of
# several years, and three units the updated gate's N45 ban caught) and batch-new-keys.json in the station.
#   python3 batch_land.py            dry run: asserts every old text, writes batch-landed.json and the gate file batch-landed-units.json
#   python3 batch_land.py --write    the same, and writes the station (old texts to __ore, one $provenance row)
# After --write the station holds the new texts, so a second run stops on the first assert. batch_build.py is not to be rerun
# after landing either: it reads its "old" from the live station.
import json, os, sys, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars'
STATION = ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'
H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/'
DATE = '2026-12-03'
DROP = set(sys.argv[sys.argv.index('--drop') + 1].split(',')) if '--drop' in sys.argv else set()

raw = open(STATION, encoding='utf8').read()
doc = json.loads(raw)
dump = lambda d: json.dumps(d, indent=2, ensure_ascii=False) + '\n'
assert dump(doc) == raw, 'the re-dump does not reproduce the station byte for byte'
units = doc['candidates']['units']

rows = [r for r in json.load(open(HERE + 'batch.json', encoding='utf8')) if r['id'] not in DROP]
by_key = {r['key']: dict(r) for r in rows}
for y in json.load(open(HERE + 'batch-coordinator-rows.json', encoding='utf8')):
    if y['id'] in DROP: continue
    if y['batch_row']:
        r = by_key[y['key']]; assert r['id'] == y['batch_row'] and r['new'] == y['old'], y['id']
        r['new'] = y['new']; r['ruling'] += ' + ' + y['ruling']; r['note'] = (r.get('note', '') + ' ' + y['id'] + ': ' + y['note']).strip(); r['id'] += '+' + y['id']
    else:
        by_key[y['key']] = {'id': y['id'], 'ruling': y['ruling'], 'key': y['key'], 'file': rows[0]['file'], 'old': y['old'], 'new': y['new'], 'note': y['note']}
landed = list(by_key.values())
newkeys = [r for r in json.load(open(HERE + 'batch-new-keys.json', encoding='utf8')) if r['id'] not in DROP]

retired = []
for r in landed:
    k = r['key']
    assert units.get(k) == r['old'], f'old is not the live text: {r["id"]} {k}'
    assert r['new'] != r['old'], f'no change: {r["id"]}'
    code = re.sub(r' \(BATCH_REPORT[^)]*\)', '', r['ruling'])
    retired.append({'key': k, 'text': r['old'], 'replaced_by': f'Beta 1 content audit, ruling {code} ({r["id"]})',
                    'why': f'Beta 1 content audit 2026-11-30: the Stars rewrite batch (owner CS-ALL A, 2026-12-01). {r.get("note", "")}'.strip(), 'date': DATE})
    units[k] = r['new']                      # in place: the key keeps its position
for r in newkeys:
    assert r['key'] not in units, f'new key already in the station: {r["key"]}'
    units[r['key']] = r['new']               # appended after star_void.help and star_void.test, the last two keys
by = collections.Counter()
for r in landed + newkeys:
    for part in r['ruling'].split(' + '):
        by['MINOR' if part.startswith('MINOR') else re.sub(r' \(.*', '', part)] += 1
doc['candidates']['__ore']['retired'] += retired
doc['$provenance'].append({'adopted_from': REL, 'files': ['batch.json', 'batch-coordinator-rows.json', 'batch-new-keys.json'], 'count': len(units),
    'replaced_or_retired': len(retired), 'new_keys': len(newkeys), 'date': DATE,
    'ruling': 'Beta 1 content audit, ruling P-1, P-2, P-4, ST-1, ST-2, ST-3, ST-4, ST-5, ST-6, ST-7, T16 and the MINOR polish rows (N45 among them) (owner CS-ALL A, 2026-12-01; audit closed 2026-12-03): '
              + f'{len(retired)} whole-unit replacements and {len(newkeys)} new keys; rows in {REL}/batch-landed.json, record in TWEAKS_LANDED.md',
    'gate': 'section gate --all PASS (rules of BATCH_REPORT part 4 added), voice-audit, export --check, npm run check, qa-reading-coverage --n 1200, npm run build'})

json.dump(landed + newkeys, open(HERE + 'batch-landed.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
meta = {x['key']: x for x in json.load(open(H + 'current.json', encoding='utf8'))['units']}
approved = [x['key'] for x in json.load(open(H + 'approved.json', encoding='utf8'))['units']]
gate_units = [{'key': k, 'kind': meta[k]['kind'] if k in meta else 'star_void', 'page': meta[k]['page'] if k in meta else 'void', 'text': t} for k, t in units.items()]
json.dump({'units': gate_units, '_approved': approved}, open(HERE + 'batch-landed-units.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('rows', len(landed), 'new keys', len(newkeys), 'units', len(units), '| by ruling:', dict(sorted(by.items())))
if '--write' in sys.argv:
    open(STATION, 'w', encoding='utf8').write(dump(doc)); print('station written:', len(retired), 'texts to __ore')
else: print('dry run: station not written')
