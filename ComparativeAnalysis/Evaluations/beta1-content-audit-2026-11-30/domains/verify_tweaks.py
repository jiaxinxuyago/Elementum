# Step 5b: check every TWEAK against the station. The quote stands verbatim at its key; the replacement differs, keeps
# its slots, and passes the section's own gate (qa-domains-gate.mjs --au or qa-seat-gate.mjs, --with … --only).
#   python3 verify_tweaks.py   → tweaks-checked.json (every TWEAK with its checks)
import json, os, re, subprocess, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; ROOT = os.path.abspath(HERE + '../../../..') + '/'
ST = ROOT + 'Reading/Database/templates/by_axis/json/'
norm = lambda s: re.sub(r'\s+', ' ', s.replace('“', '"').replace('”', '"').replace('’', "'").replace('‘', "'")).strip()
def locate(key):
    m = re.match(r'^(\w+) (\S+) · (.+)$', key); ax, cell, path = m.groups()
    if ax == 'POSITION': return f'POSITION/{cell}.json', path
    if ax == 'GOD' and path.startswith('decade_lines'): return f'GOD/{cell}.json', path
    if ax == 'TG_PATTERN' and not path.startswith('blueprint_line'): return f'TG_PATTERN/{cell}.json', path
    if ax == 'TEMPLATED' and cell == 'tpl_domains': return 'TEMPLATED/tpl_domains.json', path
    return 'TEMPLATED/tpl_depth.json', 'units.' + key
def read(file, path):
    st = json.load(open(ST + file, encoding='utf8')); c = st['candidates']
    if path.startswith('units.'): v = c['units'].get(path[6:])
    else:
        v = c
        for k in path.split('.'): v = v.get(k) if isinstance(v, dict) else None
    prov = [p for p in st.get('$provenance', []) if p.get('field') in (path, path[6:] if path.startswith('units.') else path)]
    return v, prov
def gate(key, text):
    seat = key.startswith('POSITION') and 'domain_climb' not in key
    tool = 'qa-seat-gate.mjs' if seat else 'qa-domains-gate.mjs'
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf8') as f: json.dump({'units': [{'key': key, 'text': text}]}, f, ensure_ascii=False); p = f.name
    r = subprocess.run(['node', 'Elementum_App/tools/' + tool, '--with', p, '--only'] + ([] if seat else ['--au']), cwd=ROOT, capture_output=True, text=True)
    log = (r.stdout + r.stderr).strip(); os.unlink(p)
    return ('PASS' if re.search(r'\bPASS\b', log) and r.returncode == 0 else log[-700:]), tool
raw = [f for f in json.load(open(HERE + 'findings-raw.json', encoding='utf8')) if f['severity'] == 'TWEAK']; out = []
for t in raw:
    key = norm(t['key']).strip('`[] ').split('`')[0].strip('[] '); file, path = locate(key); old, prov = read(file, path)
    new = norm(t['fix']).strip('"')
    if old is not None and '’' in old and "'" in new: new = re.sub(r"(\w)'(\w)", r'\1’\2', new); new = re.sub(r"(s)'(\s|[.,!?]|$)", r'\1’\2', new)
    r = {'id': t['id'], 'auditor': t['auditor'], 'key': key, 'file': 'Reading/Database/templates/by_axis/json/' + file, 'path': path, 'pages': t['pages'], 'criterion': t['criterion'], 'quote': t['quote'], 'problem': t['problem'], 'old': old, 'new': new, 'checks': {}}
    c = r['checks']; c['keyInStation'] = old is not None
    if old is not None:
        parts = [x for q in re.findall(r'"([^"]+)"', norm(t['quote'])) or [norm(t['quote'])] for x in re.split(r'\s*(?:…|\.\.\.)\s*', q) if len(x) > 3]
        c['quoteVerbatim'] = all(p.rstrip('.,') in norm(old) for p in parts)
        c['changed'] = norm(new) != norm(old)
        c['slotsKept'] = sorted(re.findall(r'\{\w+\}', old)) == sorted(re.findall(r'\{\w+\}', new))
        c['words'] = [len(old.split()), len(new.split())]
        c['gate'], c['gateTool'] = gate(key, new)
        c['gateOnOld'] = gate(key, old)[0]
        r['provenance'] = [f"{p.get('date')}: {p.get('ruling', '')[:160]}" for p in prov][-4:]
    r['ok'] = bool(old is not None and c['quoteVerbatim'] and c['changed'] and c['slotsKept'] and c['gate'] == 'PASS')
    out.append(r)
json.dump(out, open(HERE + 'tweaks-checked.json', 'w'), indent=1, ensure_ascii=False)
for r in out: print('OK  ' if r['ok'] else 'FAIL', r['id'].ljust(6), r['key'][:62].ljust(62), '' if r['ok'] else json.dumps({k: v for k, v in r['checks'].items() if k not in ('words', 'gateTool')}, ensure_ascii=False)[:600])
print(sum(r['ok'] for r in out), 'of', len(out))
