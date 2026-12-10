#!/usr/bin/env python3
# Re-check B2. Which variables does the archived old map name? By a rule of my own, then against
# `new_since_beta1` in every record and pivot and the "New since" list of every card.
import json, re, glob, os
R = '/home/user/elementum'
arch = open(f'{R}/Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md', encoding='utf8').read()
T = f'{R}/Reading/Database/templates'
V = json.load(open(f'{R}/Reading/Database/datamap/variables.json'))['variables']; VAR = {v['id']: v for v in V}
ticks = set(re.findall(r'`([^`\n]+)`', arch))
words_in_ticks = set()
for t in ticks:
    for w in re.findall(r'[A-Za-z_][A-Za-z0-9_]*', t): words_in_ticks.add(w)
def regkey(s):
    if not s or s.get('kind') != 'station': return None
    m = re.match(r'^([A-Z_]+)/', s.get('path') or ''); k = re.match(r'^candidates\.([A-Za-z0-9_]+)$', s.get('key') or '')
    return (m.group(1), k.group(1)) if m and k and m.group(1) != 'TEMPLATED' else None
mine = {}
for v in V:
    rk = regkey(v['source']) or regkey((v['source'] or {}).get('twin'))
    m = re.match(r'^(tpl_[a-z_]+) · ', v['id'])
    if m: mine[v['id']] = ('old' if (m.group(1) in words_in_ticks and v['status'] != 'planned') else 'new', 'file ' + m.group(1))
    elif rk: mine[v['id']] = ('old' if rk[1] in words_in_ticks else 'new', 'key ' + rk[1])
    else: mine[v['id']] = ('?', 'no station name to look for')
# what the generated files say
said = {}
for f in glob.glob(f'{T}/by_variable/json/*.json'):
    j = json.load(open(f, encoding='utf8'))
    if 'axes' in j:
        for r in j['map']['records']:
            if r['kind'] == 'variable': said.setdefault(r['id'], set()).add(r['new_since_beta1'])
    else: said.setdefault(j['map']['id'], set()).add(j['map']['new_since_beta1'])
print('variables with an answer in by_variable/json:', len(said), 'of', len(V), '| two answers:', [k for k, s in said.items() if len(s) > 1])
old_said = sorted(k for k, s in said.items() if s == {False})
print('called old:', len(old_said), 'called new:', sum(1 for s in said.values() if s == {True}))
diff = [(k, mine[k], 'said ' + ('new' if True in said[k] else 'old')) for k in VAR if mine[k][0] != '?' and (mine[k][0] == 'new') != (True in said[k])]
print('my rule decides', sum(1 for x in mine.values() if x[0] != '?'), 'variables. Disagreements with the files:', len(diff))
for d in diff: print('  ', d)
print('called old with no station name (the builder tied each to a row by hand):')
for k in old_said:
    if mine[k][0] == '?': print('  ', k, '|', VAR[k]['name'][:70])
# cards: the New since lists against the same answers
bad = 0; n = 0
for f in glob.glob(f'{T}/by_axis/json/**/README.md', recursive=True):
    txt = open(f, encoding='utf8').read()
    # each axis section: the ids in its Variables homed here tables and in its New since list
    parts = re.split(r'\n(?=#{1,3} (?:AXIS|NEW AXIS|OBSOLETE AXIS))', txt)
    for p in parts:
        mh = re.search(r'\n#+ Variables homed here \((\d+)\)\n(.*?)(?=\n#+ (?:Written again|New since))', p, re.S)
        mn = re.search(r'\n#+ New since the Beta 1 design \((\d+)\)\n(.*?)(?=\n#+ Obsolete here)', p, re.S)
        if not mh or not mn: continue
        homed = re.findall(r'^\| \[`(.+?)`\]', mh.group(2), re.M)
        listed = re.findall(r'^- \[`(.+?)`\]', mn.group(2), re.M)
        exp = [i for i in homed if True in said.get(i, set())]
        n += 1
        if sorted(exp) != sorted(listed) or int(mn.group(1)) != len(listed): bad += 1; print('   CARD', os.path.relpath(f, T), mn.group(1), len(listed), len(exp))
print('card sections with a New since list:', n, 'that differ from the by-variable answers:', bad)
for f in ['GOD', 'CONDITION', 'ELEMENT_GOD', 'ELEMENT_PAIR']:
    print(f, re.findall(r'New since the Beta 1 design \((\d+)\)', open(f'{T}/by_axis/json/{f}/README.md', encoding='utf8').read()))
