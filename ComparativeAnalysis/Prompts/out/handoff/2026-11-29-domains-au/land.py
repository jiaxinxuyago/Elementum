# Lands the AU batch (owner AU-1 to AU-16 A, 2026-11-29) through the station. Run from the repo root:
#   python3 ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/land.py [--dry]
# Refuses unless every worklist line is written and both gates pass over all the writers' files together:
# tools/qa-seat-gate.mjs (the seat readings) and tools/qa-domains-gate.mjs (Domains and the Blueprint).
# Each unit: the station field is replaced (new keys are created: the path notes and the bond versions), the old text
# goes to candidates.__ore.retired_2026-11-29_au, one $provenance row per field; seat fields are mirrored in
# src/content/positions.js (curly apostrophes, the file's style).
import json, os, re, subprocess, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../../..') + '/'
ST = ROOT + 'Reading/Database/templates/by_axis/json/'
JS = ROOT + 'Elementum_App/src/content/positions.js'
ORE = 'retired_2026-11-29_au'; dry = '--dry' in sys.argv
WL = {}; OUT = {}
for f in sorted(glob.glob(HERE + 'w-*.json')):
    w = os.path.basename(f)[2:-5]
    for l in json.load(open(f, encoding='utf8'))['lines']: WL[l['key']] = (w, l)
seat_outs, dom_outs = [], []
for f in sorted(glob.glob(HERE + 'out-*.json')):
    (seat_outs if os.path.basename(f).startswith('out-seat-') else dom_outs).append(f)
    for u in json.load(open(f, encoding='utf8'))['units']: OUT[u['key']] = u['text'].strip()
missing = [k for k in WL if k not in OUT]; extra = [k for k in OUT if k not in WL]
if missing or extra: sys.exit(f'not landed: {len(missing)} worklist lines unwritten {missing[:5]}, {len(extra)} keys on no worklist {extra[:5]}')
# --au34 (the coordinator's interim rule, 2026-11-29, while the owner settles when the other twelve rulings run): land only
# the units whose live text breaks AU-3 or AU-4 (marriage, spouse, in-laws, children or heirs as fact, the fixed people
# list, death, estate or lifespan); hold the rest. The gates then run over exactly what lands.
AU34 = re.compile(r'\bAU-[34]\b|the fixed people list')
# au34-extra.json: units the worklists' gate problems do not flag but whose live text breaks AU-3 or AU-4 (the bond
# versions that replace a base line stating a partner or children as fact, a teaser that takes a partner as given)
EXTRA = json.load(open(HERE + 'au34-extra.json', encoding='utf8')) if os.path.exists(HERE + 'au34-extra.json') else {}
if '--au34' in sys.argv:
    OUT = {k: t for k, t in OUT.items() if k in EXTRA or any(AU34.search(p) for p in WL[k][1].get('gate_problems', []))}
    sub = HERE + '.au34/'; os.makedirs(sub, exist_ok=True); seat_outs, dom_outs = [sub + 'seat.json'], [sub + 'dom.json']
    json.dump({'units': [{'key': k, 'text': t} for k, t in OUT.items() if k.startswith('POSITION') and ' · domain_climb.' not in k]}, open(seat_outs[0], 'w'), ensure_ascii=False)
    json.dump({'units': [{'key': k, 'text': t} for k, t in OUT.items() if not (k.startswith('POSITION') and ' · domain_climb.' not in k)]}, open(dom_outs[0], 'w'), ensure_ascii=False)
    print(f'--au34: {len(OUT)} units break AU-3 or AU-4 today and land now; the rest wait for the owner\'s word on timing')
def gate(cmd):
    r = subprocess.run(cmd, cwd=ROOT + 'Elementum_App', capture_output=True, text=True); print(r.stdout.strip().split('\n')[-1]); return r.returncode == 0
only = ['--only'] if '--au34' in sys.argv else []  # with only part landing, the held units still fail the new rules
ok = gate(['node', 'tools/qa-seat-gate.mjs', '--with', ','.join(seat_outs)] + only) & gate(['node', 'tools/qa-domains-gate.mjs', '--au', '--with', ','.join(dom_outs)] + only)
if not ok: sys.exit('not landed: a gate failed (run it without --only to see every problem)')
curl = lambda t: re.sub(r"(s)'(\s|[.,!?]|$)", r'\1’\2', re.sub(r"(\w)'(\w)", r'\1’\2', t))
files = {}; js = open(JS, encoding='utf8').read(); n = jsn = new = same = 0
def load(f): return files.setdefault(f, json.load(open(ST + f, encoding='utf8')))
RULING = 'owner AU-1 to AU-16 A (2026-11-29, the re-audit\'s rulings; the MINOR findings ride with each family); owner 2026-11-30 "All sixteen now"'
for key, text in OUT.items():
    w, l = WL[key]
    m = re.match(r'^(POSITION|GOD|TG_PATTERN) (\w+) · ([\w.]+)$', key)
    if key in load('TEMPLATED/tpl_depth.json')['candidates']['units'] or key.startswith('STRUCTURE ') or key.startswith('TEMPLATED tpl_depth · '):
        f = 'TEMPLATED/tpl_depth.json'; path = 'units.' + key  # the season needs, the structures and the bonds live here, keyed in full
    elif m: f = f'{m.group(1)}/{m.group(2)}.json'; path = m.group(3)
    elif key.startswith('TEMPLATED tpl_domains · '): f = 'TEMPLATED/tpl_domains.json'; path = key.split(' · ', 1)[1]
    else: sys.exit(f'{key}: no station file for this key')
    st = load(f); c = st['candidates']
    if path.startswith('units.'): holder, last = c['units'], path[6:]
    else:
        holder = c; ks = path.split('.')
        for k in ks[:-1]: holder = holder[k]
        last = ks[-1]
    old = holder.get(last)
    seat_field = f.startswith('POSITION/') and not path.startswith('domain_climb')
    if seat_field: text = curl(text)
    if text == old: same += 1; continue  # already landed (the AU-3/AU-4 units, 8e1355a) or written back unchanged
    if l.get('new_key'):
        if old is not None and old != l.get('now'): sys.exit(f'{key}: a new key already holds text')
    elif old != l['now']: sys.exit(f'{key}: the station changed since the worklist was cut')
    holder[last] = text
    if old is not None: c.setdefault('__ore', {}).setdefault(ORE, {})[path] = old
    else: new += 1
    st.setdefault('$provenance', []).append({'field': path, 'adopted_from': f'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/out-{w}.json', 'date': '2026-11-29', 'ruling': RULING})
    n += 1
    if seat_field:
        src = old if js.count(old) == 1 else old.replace("'", "\\'")
        if js.count(src) != 1: sys.exit(f'{key}: positions.js holds the old text {js.count(src)} times')
        if '\\' in text or "'" in text or '\n' in text: sys.exit(f'{key}: text would break positions.js')
        js = js.replace(src, text); jsn += 1
if 'TEMPLATED/tpl_depth.json' in files:
    u = files['TEMPLATED/tpl_depth.json']['candidates']; u['units'] = dict(sorted(u['units'].items()))
print(f'{n} units changed ({new} new keys, {jsn} mirrored in positions.js), {same} unchanged, in {len(files)} station files' + (' (dry run)' if dry else ''))
if not dry:
    for f, st in files.items(): open(ST + f, 'w', encoding='utf8').write(json.dumps(st, ensure_ascii=False, indent=2) + '\n')
    open(JS, 'w', encoding='utf8').write(js)
