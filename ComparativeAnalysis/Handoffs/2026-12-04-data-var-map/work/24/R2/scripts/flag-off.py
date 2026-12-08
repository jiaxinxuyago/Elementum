# R2 mend 2: NOT_IN_STATION comes off the 32 records B26 moved to the station (id code.*, source station).
# The words are in the station. That the app still reads code is said by source.also and the lock.
import json, sys
p = sys.argv[1] + '/Reading/Database/datamap/variables.json'
t = open(p).read(); d = json.loads(t)
assert json.dumps(d, indent=2, ensure_ascii=False) + '\n' == t, 'layout'
n = 0; ids = []
for v in d['variables']:
    if v['id'].startswith('code.') and v['source'].get('kind') == 'station':
        ids.append(v['id'])
        if 'NOT_IN_STATION' in v['flags']:
            v['flags'] = [f for f in v['flags'] if f != 'NOT_IN_STATION']
            v['flag_note'].pop('NOT_IN_STATION', None)
            n += 1
open(p, 'w').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
print(f'switched records: {len(ids)}, flag taken off: {n}')
print(' '.join(ids))
