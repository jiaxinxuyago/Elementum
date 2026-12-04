# Stars corrective batch after the re-score (2026-12-04): lands batch.json (169 rows, rules 1 to 8 of REPORT.md) in the station.
# Adapted from ../batch_land.py (the first Stars batch, 2026-12-03).
#   python3 batch_land.py            dry run: asserts every old text, writes batch-landed.json and the gate file batch-landed-units.json
#   python3 batch_land.py --write    the same, and writes the station (old texts to __ore, one $provenance row)
#   --drop SR-001,SR-002             leaves those rows out
# After --write the station holds the new texts, so a second run stops on the first assert. batch_build.py is not to be rerun
# after landing either: it reads its "old" from the live station.
import json, os, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars/rescore'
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
    rules = r['rule'].replace('rule ', '').replace(' + ', ', ')
    retired.append({'key': k, 'text': r['old'], 'replaced_by': f'Beta 1 content audit, re-score corrective, rule {rules} ({r["id"]})',
                    'why': f'Beta 1 content audit 2026-11-30: the Stars corrective batch after the re-score (owner A on every Stars ruling, 2026-12-01; findings {r["finding"]}). {r.get("note", "")}'.strip(),
                    'date': DATE})
    units[k] = r['new']                      # in place: the key keeps its position
by = collections.Counter(p for r in landed for p in r['rule'].split(' + '))
doc['candidates']['__ore']['retired'] += retired
doc['$provenance'].append({'adopted_from': REL, 'files': ['batch.json'], 'count': len(units), 'replaced_or_retired': len(retired), 'new_keys': 0, 'date': DATE,
    'ruling': 'Beta 1 content audit, re-score corrective, rules 1 to 8 of the Stars re-score REPORT.md (owner A on every Stars ruling, 2026-12-01): '
              + f'{len(retired)} whole-unit replacements; rows in {REL}/batch-landed.json, record in TWEAKS_LANDED.md',
    'gate': 'section gate --all PASS (re-score rules added: year time openers, one ", and you" per unit, Day/Hour span words, no reason clause in star_void), voice-audit, export --check, npm run check, qa-reading-coverage --n 1200, npm run build'})

json.dump(landed, open(HERE + 'batch-landed.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
meta = {x['key']: x for x in json.load(open(H + 'current.json', encoding='utf8'))['units']}
approved = [x['key'] for x in json.load(open(H + 'approved.json', encoding='utf8'))['units']]
gate_units = [{'key': k, 'kind': meta[k]['kind'] if k in meta else 'star_void', 'page': meta[k]['page'] if k in meta else 'void', 'text': t} for k, t in units.items()]
json.dump({'units': gate_units, '_approved': approved}, open(HERE + 'batch-landed-units.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print('rows', len(landed), 'dropped', sorted(DROP), 'units', len(units), '| by rule:', dict(sorted(by.items())))
if '--write' in sys.argv:
    open(STATION, 'w', encoding='utf8').write(dump(doc)); print('station written:', len(retired), 'texts to __ore')
else: print('dry run: station not written')
