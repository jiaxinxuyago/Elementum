#!/usr/bin/env python3
# Check 1: nothing that existed was harmed. Compares the working tree against HEAD.
import subprocess, json, sys, os, re
R = '/home/user/elementum'
T = 'Reading/Database/templates'
def show(p):
    return subprocess.run(['git', '-C', R, 'show', f'HEAD:{p}'], capture_output=True).stdout
def ls(p):
    return subprocess.run(['git', '-C', R, 'ls-files', '-z', p], capture_output=True, text=True).stdout.split('\0')[:-1]
bad = []
# 1. by_axis/json: every tracked file byte-identical except STEM_BAND_PATTERN/README.md
n = 0
for p in ls(f'{T}/by_axis/json'):
    n += 1
    if not os.path.exists(f'{R}/{p}'): bad.append(('MISSING', p)); continue
    if open(f'{R}/{p}', 'rb').read() != show(p):
        if p.endswith('STEM_BAND_PATTERN/README.md'): continue
        bad.append(('CHANGED', p))
print('by_axis/json tracked files', n)
# new files under by_axis/json: no .json may be new
new_json = []
for d, _, fs_ in os.walk(f'{R}/{T}/by_axis/json'):
    for f in fs_:
        rel = os.path.relpath(os.path.join(d, f), R)
        if rel not in set(ls(f'{T}/by_axis/json')) and f.endswith('.json'): new_json.append(rel)
print('new .json under by_axis/json', len(new_json), new_json[:5])
# 2. by_axis/md tracked: identical except STEM_BAND_PATTERN/README.md
n = 0
for p in ls(f'{T}/by_axis/md'):
    n += 1
    if not os.path.exists(f'{R}/{p}'): bad.append(('MISSING', p)); continue
    if open(f'{R}/{p}', 'rb').read() != show(p):
        if p.endswith('STEM_BAND_PATTERN/README.md'): continue
        bad.append(('CHANGED', p))
print('by_axis/md tracked files', n)
# 3. by_variable json: same keys in the same order with `map` added, values byte-equal when re-serialised, and the raw text equal after removing the map block
nj = 0; order_bad = 0
for p in ls(f'{T}/by_variable/json'):
    nj += 1
    old_raw = show(p).decode('utf8'); new_raw = open(f'{R}/{p}', encoding='utf8').read()
    old = json.loads(old_raw); new = json.loads(new_raw)
    ko = list(old.keys()); kn = [k for k in new.keys() if k != 'map']
    if 'map' not in new: bad.append(('NO MAP KEY', p))
    if ko != kn: bad.append(('KEYS', p, ko, kn))
    for k in ko:
        if json.dumps(old[k], ensure_ascii=False) != json.dumps(new.get(k), ensure_ascii=False): bad.append(('VALUE', p, k))
    # byte level: drop the map key and serialise as the twin tool does (2 spaces). HEAD has no trailing newline?
    stripped = {k: v for k, v in new.items() if k != 'map'}
    re_ser = json.dumps(stripped, ensure_ascii=False, indent=2)
    if re_ser != old_raw and re_ser + '\n' != old_raw and re_ser != old_raw.rstrip('\n'):
        order_bad += 1
    if old_raw.endswith('\n') != new_raw.endswith('\n'): bad.append(('TRAILING NEWLINE DIFFERS', p, repr(old_raw[-3:]), repr(new_raw[-3:])))
print('by_variable/json tracked', nj, 'not byte-equal after dropping map (python re-serialise):', order_bad)
# 4. by_variable md: equal to HEAD after removing the block
nm = 0
S = '<!-- GENERATED:datamap:variable START -->'; E = '<!-- GENERATED:datamap:variable END -->'
for p in ls(f'{T}/by_variable/md'):
    nm += 1
    old = show(p).decode('utf8'); new = open(f'{R}/{p}', encoding='utf8').read()
    if new.count(S) != 1 or new.count(E) != 1: bad.append(('BLOCK MARKS', p, new.count(S), new.count(E))); continue
    a = new.index(S); b = new.index(E) + len(E)
    rest = new[:a] + new[b:]
    # the block is followed by two newlines the builder added
    cands = [rest, new[:a] + new[b:].lstrip('\n'), new[:a] + new[b+2:]]
    if old not in cands: bad.append(('MD DIFFERS', p))
    elif old != new[:a] + new[b+2:]: bad.append(('MD equal only with other newline handling', p))
print('by_variable/md tracked', nm)
# 5. corpus_review.html
p = f'{T}/corpus_review.html'
print('corpus_review.html same:', open(f'{R}/{p}', 'rb').read() == show(p))
# 6. STEM_BAND_PATTERN keeps earlier words
old = show(f'{T}/by_axis/json/STEM_BAND_PATTERN/README.md').decode('utf8')
new = open(f'{R}/{T}/by_axis/json/STEM_BAND_PATTERN/README.md', encoding='utf8').read()
print('HEAD STEM_BAND_PATTERN README:', repr(old))
for line in old.split('\n'):
    if line.strip() and line not in new: bad.append(('EARLIER WORD LOST', line))
print('new card first line:', new.split('\n')[0])
print('BAD', len(bad))
for b in bad[:40]: print(' ', b)
