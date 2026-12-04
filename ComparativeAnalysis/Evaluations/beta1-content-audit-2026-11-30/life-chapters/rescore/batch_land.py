# Life Chapters re-score corrective batch (2026-12-04): lands rescore/batch.json (223 rows on existing keys) and
# rescore/batch-new-keys.json (48 new keys) in the station. The pattern of ../batch_land.py (the first batch, 2026-12-03).
#   python3 batch_land.py            dry run: asserts every old text, writes batch-landed.json and the gate files
#                                    batch-landed-units.json (the whole station, section gate) and batch-landed-land.json (the year landings, Almanac gate)
#   python3 batch_land.py --write    the same, and writes the station (old texts to __ore, one $provenance row)
#   --drop LC-RS012,LC-RSN003        leaves rows out
# After --write the station holds the new texts, so a second run stops on the first assert. tools/build.py and
# tools/run-gates.sh are not to be rerun after landing: they read "old" from the live station and rewrite batch.json.
import json, os, sys, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
REL = 'ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/life-chapters/rescore'
FILE = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json'
STATION = ROOT + FILE
DATE = '2026-12-04'
DROP = set(sys.argv[sys.argv.index('--drop') + 1].split(',')) if '--drop' in sys.argv else set()

raw = open(STATION, encoding='utf8').read()
doc = json.loads(raw)
dump = lambda d: json.dumps(d, indent=2, ensure_ascii=False) + '\n'
assert dump(doc) == raw, 'the re-dump does not reproduce the station byte for byte'
units = doc['candidates']['units']

load = lambda f: json.load(open(HERE + f, encoding='utf8'))
rows = [dict(r) for r in load('batch.json') if r['id'] not in DROP]
newkeys = [dict(r) for r in load('batch-new-keys.json') if r['id'] not in DROP]
rule_of = lambda r: r['finding'].split(';')[0].strip()

retired = []
for r in rows:
    k = r['key']
    assert r['file'] == FILE, r['id']
    assert units.get(k) == r['old'], f'old is not the live text: {r["id"]} {k}'
    assert r['new'] != r['old'], f'no change: {r["id"]}'
    retired.append({'key': k, 'text': r['old'], 'replaced_by': f'Beta 1 content audit, re-score corrective, {rule_of(r)} ({r["id"]})',
                    'why': f'Beta 1 content audit 2026-11-30, re-score of 2026-12-04: the Life Chapters corrective batch (owner option A on every Life Chapters ruling, 2026-12-01). {r.get("note", "")}'.strip(), 'date': DATE})
    units[k] = r['new']                      # in place: the key keeps its position
for r in newkeys:
    assert r['file'] == FILE, r['id']
    assert r['key'] not in units, f'new key already in the station: {r["key"]}'
    units[r['key']] = r['new']               # appended after the last key
by = collections.Counter()
for r in rows + newkeys:
    for part in rule_of(r).split(', '): by[part] += 1
doc['candidates']['__ore']['retired'] += retired
doc['$provenance'].append({'adopted_from': REL, 'files': ['batch.json', 'batch-new-keys.json'], 'count': len(units),
    'replaced_or_retired': len(retired), 'new_keys': len(newkeys), 'date': DATE,
    'ruling': 'Beta 1 content audit, re-score corrective, rules 1 to 10 of rescore/REPORT.md (owner option A on every Life Chapters ruling, 2026-12-01; RULINGS.md): '
              + f'{len(retired)} whole-unit replacements and {len(newkeys)} new keys (child year lines, child coming Home lines, read by chaptersResolve.js and almanacResolve.js); rows in {REL}/batch-landed.json, record in TWEAKS_LANDED.md',
    'gate': 'section gate --all PASS (LC-4 without the draw/lean exception; the .early exemption on child year and coming Home lines), Almanac gate over the year landings, voice-audit, export --check, npm run check, qa-reading-coverage --n 1200 and --n 600 --from 2010 --to 2026, npm run build'})

def kind_of(k):
    if '· favours.' in k: return 'favours'
    if '· chapter_domain.' in k: return 'chapter_domain'
    if '· chapter_manual.' in k: return 'manual'
    if '· chapter.' in k: return 'chapter_energy'
    if '· decade.' in k: return 'decade_now' if k.endswith('.now') else 'decade_energy'
    if '· year.' in k: return 'year_energy'
    if '· land.year.' in k: return 'land'
    if '· ground.' in k: return 'ground'
    return '?'
dj = lambda o, f: json.dump(o, open(HERE + f, 'w', encoding='utf8'), indent=1, ensure_ascii=False)
dj(rows + newkeys, 'batch-landed.json')
dj({'units': [{'key': k, 'kind': kind_of(k), 'text': t} for k, t in units.items()]}, 'batch-landed-units.json')
dj({'units': [{'key': k, 'kind': 'land', 'text': t} for k, t in units.items() if '· land.year.' in k]}, 'batch-landed-land.json')
print('rows', len(rows), 'new keys', len(newkeys), 'units', len(units), '| by rule:', dict(sorted(by.items())))
if '--write' in sys.argv:
    open(STATION, 'w', encoding='utf8').write(dump(doc)); print('station written:', len(retired), 'texts to __ore')
else: print('dry run: station not written')
