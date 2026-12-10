#!/usr/bin/env python3
# Re-check: _ORE_FILES.md of every station folder, against the station (my own scan) and the map.
import json, glob, os, re
R = '/home/user/elementum'; T = f'{R}/Reading/Database/templates/by_axis'
obs = {o['id']: o for o in json.load(open(f'{R}/Reading/Database/datamap/obsolete.json'))['obsolete']}
def cells(line): return [p.strip() for p in re.split(r'(?<!\\)\|', line.strip())[1:-1]]
bad = []; rows = 0; nfiles = 0
for p in sorted(glob.glob(f'{T}/json/*/_ORE_FILES.md')):
    f = os.path.basename(os.path.dirname(p)); nfiles += 1
    if open(p, 'rb').read() != open(p.replace('/json/', '/md/'), 'rb').read(): bad.append(('MD COPY DIFFERS', f))
    scan = {}   # (where, set) -> files
    for fp in sorted(glob.glob(f'{T}/json/{f}/*.json')):
        t = json.load(open(fp, encoding='utf8'))
        for where, ore in (('cand', (t.get('candidates') or {}).get('__ore')), ('top', t.get('__ore'))):
            for k in (ore or {}): scan.setdefault((where, k), []).append(os.path.basename(fp))
    seen = set()
    for line in open(p, encoding='utf8').read().split('\n'):
        if not line.startswith('| `'): continue
        c = cells(line); rows += 1
        oid = c[0].strip('`'); st = c[1].strip('`'); o = obs.get(oid)
        if not o: bad.append(('ROW NOT IN obsolete.json', f, oid)); continue
        setname = st.replace('__ore.', '', 1)
        where = 'cand' if oid.endswith('.in_candidates') else 'top'
        mine = scan.get((where, setname)) or scan.get(('cand' if where == 'top' else 'top', setname)) or []
        mfile = re.match(r'^[A-Z_]+/([^*/ ]+\.json) · ([A-Za-z0-9_]+)$', o['lives_in'])
        if not mine and mfile:   # a row that names one file and a key anywhere inside it
            fp = f'{T}/json/{f}/{mfile.group(1)}'
            if os.path.exists(fp) and f'"{mfile.group(2)}"' in open(fp, encoding='utf8').read(): mine = [mfile.group(1)]
        listed = re.findall(r'`([^`]+)`', c[5])
        if sorted(listed) != sorted(mine): bad.append(('FILES', f, oid, len(listed), len(mine)))
        if c[4] != str(len(mine)): bad.append(('FOUND COUNT', f, oid, c[4], len(mine)))
        if c[3] != ('' if o.get('files') is None else str(o.get('files'))): bad.append(('FILES IN THE MAP', f, oid, c[3], o.get('files')))
        if c[2] != ('' if o['units'] is None else f"{o['units']:,}"): bad.append(('UNITS', f, oid))
        fn = o.get('file_names')
        if isinstance(fn, list) and sorted(x + '.json' for x in fn) != sorted(mine): bad.append(('file_names OF THE MAP DIFFER FROM THE STATION', f, oid, len(fn), len(mine)))
        if isinstance(fn, str):
            mm = re.match(r'^all (\d+) files of ([A-Z_]+)$', fn); total = len(glob.glob(f'{T}/json/{f}/*.json'))
            if not mm or int(mm.group(1)) != len(mine) or len(mine) != total or mm.group(2) != f: bad.append(('file_names (all n files) DIFFER FROM THE STATION', f, oid, fn, len(mine), total))
        if c[3] and c[3] != c[4]: print('   map and station differ on the number of files:', f, oid, c[3], c[4])
        seen.add(oid)
    exp = {i for i, o in obs.items() if o['status'] == 'retired_ore' and (o.get('lives_in') or '').startswith(f + '/')}
    if exp != seen: bad.append(('SETS LISTED', f, sorted(exp - seen)[:3], sorted(seen - exp)[:3]))
    sets_in_station = {k for (_, k) in scan}
    named = {obs[i]['lives_in'].split('__ore.')[-1] for i in seen if '__ore.' in obs[i]['lives_in']}
    left = sorted(sets_in_station - named)
    if left: print(f'   {f}: retired sets in the station with no row in the map: {left}')
print('_ORE_FILES.md files', nfiles, 'rows', rows, 'retired_ore rows in the map', sum(1 for o in obs.values() if o['status'] == 'retired_ore'))
print('BAD', len(bad)); [print('  ', b) for b in bad[:20]]
