# R2 mend: each of the 32 switched records differs from its batch's record only by the mend (lock_base added,
# NOT_IN_STATION and its note taken off). The 33rd (S3's lock_whole_year note) equal.
import json, subprocess, sys
WT = sys.argv[1]
heads = {'S1': '28fd4763', 'S2': '55a6a8c0', 'S3': 'fe1bfd58'}
show = lambda r, p: subprocess.run(['git', '-C', WT, 'show', f'{r}:{p}'], capture_output=True, text=True).stdout
V = 'Reading/Database/datamap/variables.json'
now = {v['id']: v for v in json.load(open(f'{WT}/{V}'))['variables']}
main = {v['id']: v for v in json.loads(show('origin/main', V))['variables']}
ok = 0; bad = []; bases = 0
for b, h in heads.items():
    for i, x in {v['id']: v for v in json.loads(show(h, V))['variables']}.items():
        if main.get(i) == x: continue
        y = json.loads(json.dumps(now[i])); lb = y.pop('lock_base', None)
        x = json.loads(json.dumps(x))
        if x['source']['kind'] == 'station': x['flags'] = [f for f in x['flags'] if f != 'NOT_IN_STATION']; x['flag_note'].pop('NOT_IN_STATION', None)
        if x == y and (lb is not None) == i.startswith('code.') and x['source']['kind'] == 'station' or (x == y and x['source']['kind'] != 'station'): ok += 1; bases += len(lb or {})
        else: bad.append(f'{i} ({b})')
print(f'records equal to their batch less the mend: {ok}, lock base words: {bases}')
print('PROBLEMS: ' + ', '.join(bad) if bad else 'PASS')
