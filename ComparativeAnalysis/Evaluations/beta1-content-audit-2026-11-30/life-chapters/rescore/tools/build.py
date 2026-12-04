# Life Chapters re-score corrective batch (2026-12-04): builds rescore/batch.json and rescore/batch-new-keys.json from the
# writer's sources here (src_land.py, src_year.py, src_other.py), reading every `old` from the live station now, and writes
# the gate overlays beside this script (base.json, overlay.json, overlay-new.json, almanac-land.json). Edits nothing else.
#   python3 tools/build.py
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); RS = os.path.dirname(HERE); LC = os.path.dirname(RS)
ROOT = os.path.abspath(os.path.join(LC, '../../../..'))
FILE = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json'
sys.path.insert(0, HERE)
from src_land import LAND, L
from src_year import YEAR, YEAR_EARLY
from src_other import COMING, OTHER, HOME_EARLY, E

st = json.load(open(os.path.join(ROOT, FILE), encoding='utf8'))['candidates']['units']
samples = {x['key']: x['new'] for g in json.load(open(os.path.join(LC, 'samples.json'))) for x in g['samples']}

def kind(k):
    if '· favours.' in k: return 'favours'
    if '· chapter_domain.' in k: return 'chapter_domain'
    if '· chapter_manual.' in k: return 'manual'
    if '· chapter.' in k: return 'chapter_energy'
    if '· decade.' in k: return 'decade_now' if k.endswith('.now') else 'decade_energy'
    if '· year.' in k: return 'year_energy'
    if '· land.year.' in k: return 'land'
    if '· ground.' in k: return 'ground'
    return '?'

rows, fresh, kept, warn = [], [], [], []
def add(key, finding, new, note):
    full = key if key.startswith(('ENERGY ', 'TEMPLATED ')) else E + key
    old = st.get(full)
    if old is None: warn.append('not in the station: ' + full); return
    if new is None or new == old: kept.append({'key': full, 'finding': finding, 'note': note}); return
    if any(r['key'] == full for r in rows): warn.append('written twice: ' + full); return
    n = [note] if note else []
    if full in samples and 'sample' not in note: n.append('Owner sample: changed only as the rule named requires.')
    if re.search(r'· (year\.|land\.year\.)', full): n.append("Shared with Your Almanac's Year page.")
    rows.append({'id': '', 'finding': finding, 'key': full, 'file': FILE, 'old': old, 'new': new, 'note': ' '.join(n)})

for k, f, t, n in LAND: add(L + k, f, t, n)
for k, f, t, n in YEAR: add(k, f, t, n)
for k, f, t, n in COMING: add(k, f, t, n)
for k, f, t, n in OTHER: add(k, f, t, n)
# R4-017 (rule 10): a lived decade line no longer says "these years" for years long past. Owner samples are left as they
# are. "those years" is tried first; where it would share a five-word run with another unit of the same energy (the gate's
# rule; its fixed frames name "these years" only), the next plain past phrase is used.
FRAME = re.compile(open(os.path.join(HERE, 'frame.re')).read())
def runs(t):
    t = re.sub(r'\{el\}|\{e\}', 'Metal', t).replace('{g}', 'Earth'); r = set()
    for s in re.split(r'[.!?]', t):
        w = re.findall(r"[a-z']+", s.lower())
        for i in range(len(w) - 4):
            x = ' '.join(w[i:i + 5])
            if not FRAME.search(x): r.add(x)
    return r
grp = lambda k: (re.match(r'^ENERGY (\w+)', k) or [None, kind(k)])[1]
VAR = [('those years', 'in those years', 'In those years', 'Through those years'), ('that time', 'back then', 'Back then', 'Through that time'),
       ('that time', 'at that time', 'At that time', 'All through that time'), ('that stretch', 'in that stretch', 'In that stretch', 'Through that stretch'),
       ('those days', 'in those days', 'In those days', 'Through those days')]
def variant(v, i):
    a, b, c, d = VAR[i]
    return v.replace('Through these years', d).replace('In these years', c).replace('in these years', b).replace('these years', a)
done = {r['key'] for r in rows}
cur = dict(st); cur.update({r['key']: r['new'] for r in rows})
for k, v in st.items():
    if re.search(r'· decade\.(grow|release)\.(lived|early|late\.lived)\.[ab]$', k) and 'these years' in v and k not in done:
        if k in samples: kept.append({'key': k, 'finding': 'rule 10; R4-017', 'note': 'Owner sample, kept: "these years" stays (rule 10 does not change samples).'}); continue
        others = set().union(*[runs(t) for kk, t in cur.items() if kk != k and grp(kk) == grp(k) and '· favours.' not in kk] + [set()])
        pick = None
        order = [1, 2, 0, 3, 4] if re.match(r'^(In|Through) these years', v) else [0, 1, 2, 3, 4]
        for i in order:
            cand = variant(v, i)
            if not (runs(cand) & others): pick = cand; break
        if pick is None: warn.append('R4-017: no variant clears the runs for ' + k); continue
        cur[k] = pick
        add(k, 'rule 10; R4-017', pick, 'A lived decade line in the past deixis ("these years" no longer); no other change.')

RULE_IDS = {'rule 1': ['R1-002', 'R2-004', 'R4-003'], 'rule 2': ['R3-005'], 'rule 3': ['R4-004'], 'rule 6': ['R1-001'], 'rule 7': ['R1-004'], 'rule 8': [], 'rule 9': []}
for r in rows:
    have = set(re.findall(r'R\d-\d{3}', r['finding'])); add_ids = [i for ru, ids in RULE_IDS.items() if re.search(ru + r'\b', r['finding']) for i in ids if i not in have]
    if add_ids: r['finding'] += ('; ' if re.search(r'R\d-', r['finding']) else '; ') + ', '.join(dict.fromkeys(add_ids))
for i, r in enumerate(rows): r['id'] = 'LC-RS%03d' % (i + 1)
RESOLVER_YEAR = ('A reader under 16 in that year reads this child line in place of the year energy line ({base}); the resolver appends ".early" to the key it picks (the first or the second year of a pair) and falls back to it when the child key is missing. Your Almanac\'s Year page reads the same key for a reader under 16.')
for k, t in YEAR_EARLY:
    base = re.sub(r'\.early$', '', k)
    if k in st: warn.append('new key already in the station: ' + k); continue
    fresh.append({'id': '', 'finding': 'rule 4a; R3-001, R4-002, R2-002 (year lines)', 'key': k, 'file': FILE, 'old': '', 'new': t,
                  'note': RESOLVER_YEAR.format(base=base.replace('ENERGY ', '')), 'resolver': 'chaptersResolve.js and almanacResolve.js: year line key + ".early" when the reader is under 16 (see REPORT, resolver changes)'})
for k, t in HOME_EARLY:
    full = E + k; base = re.sub(r'\.early$', '', full)
    if full in st: warn.append('new key already in the station: ' + full); continue
    fresh.append({'id': '', 'finding': 'rule 4c; R1-005, R2-039', 'key': full, 'file': FILE, 'old': '', 'new': t,
                  'note': 'A reader under 16 today reads this in place of %s (the coming Home Chapter); it names no partner. Falls back to the adult line when missing.' % base.replace('ENERGY ', ''),
                  'resolver': 'chaptersResolve.js: the coming Home Chapter line key + ".early" when the reader is under 16 today'})
for i, r in enumerate(fresh): r['id'] = 'LC-RSN%03d' % (i + 1)

json.dump(rows, open(os.path.join(RS, 'batch.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(fresh, open(os.path.join(RS, 'batch-new-keys.json'), 'w'), indent=1, ensure_ascii=False)
units = lambda lst: {'units': [{'key': u['key'], 'kind': kind(u['key']), 'text': u['new']} for u in lst]}
json.dump({'units': [{'key': k, 'kind': kind(k), 'text': v} for k, v in st.items()]}, open(os.path.join(HERE, 'base.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(units(rows), open(os.path.join(HERE, 'overlay.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(units(fresh), open(os.path.join(HERE, 'overlay-new.json'), 'w'), indent=1, ensure_ascii=False)
land = {k: v for k, v in st.items() if '· land.year.' in k}
for r in rows + fresh:
    if '· land.year.' in r['key']: land[r['key']] = r['new']
json.dump({'units': [{'key': k, 'kind': 'land', 'text': v} for k, v in land.items()]}, open(os.path.join(HERE, 'almanac-land.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(kept, open(os.path.join(HERE, 'kept.json'), 'w'), indent=1, ensure_ascii=False)
cnt = {}
for r in rows:
    for rule in re.findall(r'rule \d+[a-c]?', r['finding']): cnt[rule] = cnt.get(rule, 0) + 1
print(f'batch.json {len(rows)} rows, batch-new-keys.json {len(fresh)} rows, kept as live {len(kept)}'); print(json.dumps(dict(sorted(cnt.items()))))
if warn: print('\n'.join(warn))
