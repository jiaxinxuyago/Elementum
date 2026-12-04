"""Builds ../batch.json, ../overlay.json (the gate overlay) and ../batch-new-keys.json from rows/i*.py, with `old` read from
the live station now. python3 build.py [--gate]   (from this folder)"""
import json, os, re, sys, glob, importlib.util, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from station import load, ROOT
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H)
ST = load()
ITEM = {'i1': '1 · a partner or a household as fact', 'i2': '2 · Hour seat cards', 'i3': '3 · the waiting and unruled openers',
        'i4': '4 · "You" runs in the decade and year tail', 'i5': '5 · Blueprint', 'i6': '6 · seat cards, one job per field',
        'i8': '8 · TWEAKs from the three reports'}
HELD = {x['key'] for x in json.load(open(os.path.join(os.path.dirname(R), 'rescore', 'batch-held.json')))}
rows = {}; order = []
for f in sorted(glob.glob(os.path.join(H, 'rows', 'i*.py'))):
    name = os.path.basename(f)[:2]
    spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for fid, key, new, note in m.ROWS:
        if key not in ST: sys.exit(f'not in the station: {key}')
        if key in HELD: sys.exit(f'held for the owner: {key}')
        if key.endswith('· defline'): sys.exit(f'a defline is naming: {key}')
        if key in rows:
            r = rows[key]; r['items'].append(ITEM[name]); r['finding'] += ' · ' + fid; r['new'] = new; r['note'] += ' ' + note; continue
        rows[key] = {'items': [ITEM[name]], 'finding': fid, 'new': new, 'note': note}; order.append(key)
out = []
for i, k in enumerate(order, 1):
    r = rows[k]; f, old = ST[k]
    if r['new'] == old: sys.exit(f'no change: {k}')
    out.append({'id': f'DR3-{i:03d}', 'item': ' + '.join(dict.fromkeys(r['items'])), 'key': k, 'file': f, 'old': old, 'new': r['new'], 'note': f"({r['finding']}) {r['note'].strip()}"})
json.dump(out, open(os.path.join(R, 'batch.json'), 'w'), indent=1, ensure_ascii=False)
spec = importlib.util.spec_from_file_location('newkeys', os.path.join(H, 'new_keys.py')); nk = importlib.util.module_from_spec(spec); spec.loader.exec_module(nk)
json.dump(nk.NEW, open(os.path.join(R, 'batch-new-keys.json'), 'w'), indent=1, ensure_ascii=False)
units = [{'key': x['key'], 'text': x['new']} for x in out] + [{'key': x['key'], 'text': x['new']} for x in nk.NEW if 'domain_note' not in x['key']]
json.dump({'units': units}, open(os.path.join(R, 'overlay.json'), 'w'), indent=1, ensure_ascii=False)
from collections import Counter
print(len(out), 'rows;', len(nk.NEW), 'new keys;', dict(Counter(x['item'] for x in out)))
LAW = [(r'[—–;:]', 'punctuation'), (r'\b(may|might|perhaps|probably|possibly|likely|tends? to|often|usually|sometimes)\b', 'hedge'), (r'\byou can\b', 'you can'),
       (r'\b(fate|destiny|lucky|luck|fortunes?|verdict)\b', 'fate word'), (r'\b(Catalysts?|Frictions?)\b', 'noun Catalyst/Friction'), (r'\bshould\b', 'should'), (r'\*|_', 'italic'), (r',\s+so\b', '", so"'), (r'\d', 'digit'), (r'\bwill\b', 'will')]
for x in out + nk.NEW:
    for p, n in LAW:
        if re.search(p, x['new'], re.I if n != 'noun Catalyst/Friction' else 0): print('LAW', x['key'], n)
if '--gate' in sys.argv:
    # the notes: qa-domains-gate.mjs walks domain_note.* from the station but takes no new note key through --with, so the
    # nine live notes and the new Love note are gated here through the same gate.mjs as one family (kind note)
    tpl = json.load(open(os.path.join(ROOT, 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_domains.json')))['candidates']['domain_note']
    nu = [{'key': f'TEMPLATED tpl_domains · domain_note.{g}.{k}', 'kind': 'note', 'page': f'note:{g}.{k}', 'family': 'note', 'text': t} for g, m in tpl.items() for k, t in m.items()]
    nu += [{'key': x['key'], 'kind': 'note', 'page': 'note:' + x['key'].split('domain_note.')[1], 'family': 'note', 'text': x['new']} for x in nk.NEW if 'domain_note' in x['key']]
    np_ = os.path.join(H, 'notes-gate.json'); json.dump({'units': nu}, open(np_, 'w'), indent=1, ensure_ascii=False)
    p = subprocess.run(['node', 'tools/domains-gate/gate.mjs', np_], cwd=os.path.join(ROOT, 'Elementum_App'), capture_output=True, text=True, env={**os.environ, 'DOMAINS_GATE_AU': 'all'})
    print('$ domains-gate/gate.mjs (the ten notes) ->', p.returncode); print(p.stdout[-2000:]); os.remove(np_)
    app = os.path.join(ROOT, 'Elementum_App'); ov = os.path.join(R, 'overlay.json')
    for cmd in (['node', 'tools/qa-domains-gate.mjs', '--au', '--with', ov], ['node', 'tools/qa-seat-gate.mjs', '--with', ov]):
        p = subprocess.run(cmd, cwd=app, capture_output=True, text=True); print('$', ' '.join(cmd[1:3]), '->', p.returncode); print(p.stdout[-8000:])
