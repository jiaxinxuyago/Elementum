# Stars final corrective pass (2026-12-04): lands batch.json (113 rows, items 1 to 7 of batch_src.py) in the station.
# Adapted from ../rescore/batch_land.py (the Stars corrective batch, 2026-12-04).
#   python3 batch_land.py            dry run: asserts every old text, writes batch-landed.json and the gate file batch-landed-units.json
#   python3 batch_land.py --write    the same, and writes the station (old texts to __ore, one $provenance row)
#   --drop SF-001,SF-002             leaves those rows out
# After --write the station holds the new texts, so a second run stops on the first assert. batch_build.py is not to be rerun
# after landing either: it reads its "old" from the live station.
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars/rescore3'
STATION = ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'
H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/'
DATE = '2026-12-04'
DROP = set(sys.argv[sys.argv.index('--drop') + 1].split(',')) if '--drop' in sys.argv else set()

raw = open(STATION, encoding='utf8').read()
doc = json.loads(raw)
dump = lambda d: json.dumps(d, indent=2, ensure_ascii=False) + '\n'
assert dump(doc) == raw, 'the re-dump does not reproduce the station byte for byte'
units = doc['candidates']['units']

landed = [r for r in json.load(open(HERE + 'batch.json', encoding='utf8')) if r['id'] not in DROP]
assert len({r['key'] for r in landed}) == len(landed), 'two rows on one key'

retired = []
for r in landed:
    k = r['key']
    if units.get(k) != r['old']:
        sys.exit(f'STOP: old is not the live text: {r["id"]} {k}\n  live: {units.get(k)!r}\n  old:  {r["old"]!r}')
    assert r['new'] != r['old'], f'no change: {r["id"]}'
    items = r['item'].replace('item ', '').replace(' + ', ', ')
    findings = re.match(r'\[([^\]]*)\]', r['note'])
    retired.append({'key': k, 'text': r['old'], 'replaced_by': f'Beta 1 content audit, final pass, item {items} ({r["id"]})',
                    'why': f'Beta 1 content audit 2026-11-30: the Stars final corrective pass after the second re-score (owner A on every Stars ruling, 2026-12-01; '
                           f'{"findings " + findings.group(1) if findings else "item " + items}). {r["note"][findings.end():].strip() if findings else r["note"]}'.strip(),
                    'date': DATE})
    units[k] = r['new']                      # in place: the key keeps its position
by = collections.Counter(p for r in landed for p in r['item'].split(' + '))
doc['candidates']['__ore']['retired'] += retired
doc['$provenance'].append({'adopted_from': REL, 'files': ['batch.json'], 'count': len(units), 'replaced_or_retired': len(retired), 'new_keys': 0, 'date': DATE,
    'ruling': 'Beta 1 content audit, final pass, items 1 to 7 of the Stars final corrective pass after the second re-score (owner A on every Stars ruling, 2026-12-01): '
              + f'{len(retired)} whole-unit replacements; rows in {REL}/batch-landed.json, record in TWEAKS_LANDED.md',
    'gate': 'section gate --all PASS (final-pass rule added: at most three year units with "than usual"), voice-audit, export --check, npm run check, qa-reading-coverage --n 1200, npm run build'})

json.dump(landed, open(HERE + 'batch-landed.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
meta = {x['key']: x for x in json.load(open(H + 'current.json', encoding='utf8'))['units']}
approved = [x['key'] for x in json.load(open(H + 'approved.json', encoding='utf8'))['units']]
gate_units = [{'key': k, 'kind': meta[k]['kind'] if k in meta else 'star_void', 'page': meta[k]['page'] if k in meta else 'void', 'text': t} for k, t in units.items()]
json.dump({'units': gate_units, '_approved': approved}, open(HERE + 'batch-landed-units.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('rows', len(landed), 'dropped', sorted(DROP), 'units', len(units), '| by item:', dict(sorted(by.items())))
if '--write' in sys.argv:
    open(STATION, 'w', encoding='utf8').write(dump(doc)); print('station written:', len(retired), 'texts to __ore')
else: print('dry run: station not written')
