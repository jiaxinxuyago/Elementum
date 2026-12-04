"""Builds batch.json and the gate overlay from rows/*.py, with `old` read from the live station now.
python3 build.py [--gate]  (from this folder)"""
import json, os, re, sys, glob, importlib.util, subprocess
from station import load, ROOT
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H)
ST = load()
RULE = {'r1_partner': '1 · P-1', 'r2_hour': '2 · DOM-1', 'r3_late': '3 · DOM-2', 'r4_best': '4 · DOM-3', 'r5_teaser': '5 · AU-12 teaser',
        'r6_templates': '6 · person first (2026-12-02)', 'r7_lived': '7 · AU-2 and Month ages', 'r8_blueprint': '8 · Blueprint', 'r9_joint': '9 · ", and you"', 'r10_minor': '10 · TWEAK and MINOR'}
APPROVED = set()
for g in json.load(open(os.path.join(os.path.dirname(R), 'samples.json'))):
    for s in g['samples']: APPROVED.add(s['key'].split(' (')[0])
rows = {}; order = []
for f in sorted(glob.glob(os.path.join(H, 'rows', 'r*.py')), key=lambda f: int(re.match(r'r(\d+)', os.path.basename(f)).group(1))):
    name = os.path.basename(f)[:-3]
    spec = importlib.util.spec_from_file_location(name, f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for r in m.ROWS:
        fid, key, new, note = r[:4]; extra = [RULE[x] for x in (r[4] if len(r) > 4 else [])]
        if key not in ST: sys.exit(f'not in the station: {key}')
        if key in rows:
            # one unit, two rules: the later file's text must build on the earlier (it replaces it), and both rules are named
            prev = rows[key]
            if getattr(m, 'REPLACES', False) or True:
                prev['rules'] += [RULE[name]] + extra; prev['finding'] += ' · ' + fid; prev['new'] = new; prev['note'] += ' ' + note
            continue
        rows[key] = {'finding': fid, 'rules': [RULE[name]] + extra, 'key': key, 'new': new, 'note': note}; order.append(key)
JOINT = re.compile(r', and you\b')
NEWT = {k: rows[k]['new'] for k in order}
def card_joints(seat, src):
    return sum(len(JOINT.findall(src(k))) for k in ST if k.startswith(f'POSITION {seat} · ') and not k.endswith('· defline') and '· domain_climb.' not in k)
out = []
for i, k in enumerate(order, 1):
    r = rows[k]; f, old = ST[k]
    if r['new'] == old: sys.exit(f'no change: {k}')
    note = r['note'].strip()
    if '9 · ", and you"' in r['rules'] and k.startswith('POSITION ') and '· domain_climb.' not in k:
        seat = k.split(' · ')[0][9:]
        note += f' ", and you" in this field {len(JOINT.findall(old))} to {len(JOINT.findall(r["new"]))}; on the card {card_joints(seat, lambda x: ST[x][1])} to {card_joints(seat, lambda x: NEWT.get(x, ST[x][1]))}.'
    if k in APPROVED and 'sample' not in note.lower(): note += ' The owner saw this line as a sample; it changes only where the rule above requires it.'
    out.append({'id': f'DRC-{i:03d}', 'finding': r['finding'], 'rule': ' + '.join(dict.fromkeys(r['rules'])), 'key': k, 'file': f, 'old': old, 'new': r['new'], 'note': note})
json.dump(out, open(os.path.join(R, 'batch.json'), 'w'), indent=1, ensure_ascii=False)
json.dump({'units': [{'key': x['key'], 'text': x['new']} for x in out]}, open(os.path.join(H, 'overlay.json'), 'w'), indent=1, ensure_ascii=False)
print(len(out), 'rows')
# law scan over every new text
LAW = [(r'[—–;:]', 'punctuation'), (r'\b(may|might|perhaps|probably|possibly|likely|tends? to|often|usually|sometimes)\b', 'hedge'), (r'\byou can\b', 'you can'),
       (r'\b(fate|destiny|lucky|luck|fortunes?|verdict)\b', 'fate word'), (r'\b(Catalysts?|Frictions?)\b', 'noun Catalyst/Friction'), (r'\bshould\b', 'should'), (r'\*|_', 'italic'), (r',\s+so\b', '", so"'), (r'\d', 'digit')]
bad = [(x['key'], n) for x in out for p, n in LAW if re.search(p, x['new'], re.I if n != 'noun Catalyst/Friction' else 0)]
for b in bad: print('LAW', *b)
if '--gate' in sys.argv:
    app = os.path.join(ROOT, 'Elementum_App'); ov = os.path.join(H, 'overlay.json')
    for cmd in (['node', 'tools/qa-domains-gate.mjs', '--au', '--with', ov], ['node', 'tools/qa-seat-gate.mjs', '--with', ov]):
        p = subprocess.run(cmd, cwd=app, capture_output=True, text=True); print('$', ' '.join(cmd[1:3]), '->', p.returncode); print(p.stdout[-6000:])
