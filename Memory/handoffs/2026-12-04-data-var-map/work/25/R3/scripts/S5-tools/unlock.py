# python3 unlock.py <repo root> <id> ...: take source.also and lock_base out of the records, as a screen batch would
import json, sys
p = f'{sys.argv[1]}/Reading/Database/datamap/variables.json'
d = json.load(open(p))
for v in d['variables']:
    if v['id'] in sys.argv[2:]:
        v['source'].pop('also', None); v.pop('lock_base', None)
open(p, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
