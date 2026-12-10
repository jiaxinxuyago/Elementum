# python3 fix_doors.py <repo root> : the second pass of update_source.py. On elementum.life the name on the catalogue is not a
# door (V5Views.jsx:74 draws it as a button under DP2 only). There the Archetype chip (TypeChips, MergedViews.jsx:83) opens the
# seven-section page. The first pass said the name. This says the chip.
import json, sys
root = sys.argv[1]; PF = f'{root}/Reading/Database/datamap/pages.json'
D = json.load(open(PF)); n = 0
def sub(s, a, b):
    global n
    if a in s: n += 1
    return s.replace(a, b)
for p in D['pages']:
    if p['id'].startswith('reading.daymaster.'):
        p['reach'] = sub(p['reach'], "the name on the catalogue (.v5-iddoor) on elementum.life", "the Archetype chip on the catalogue (.ty-chips, TypeChips) on elementum.life")
        p['signal']['how'] = sub(p['signal']['how'], "on elementum.life the name door .v5-iddoor on the catalogue", "on elementum.life the Archetype chip on the catalogue")
        p['note'] = sub(p['note'], "On elementum.life the name on the catalogue (.v5-iddoor) opens it", "On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it")
    if p['id'] == 'reading.catalogue':
        for f in p['fields']:
            if f['field'] == 'Identity: Day Master name':
                f['note'] = sub(f['note'], "On elementum.life it opens the seven-section Day Master page (reading.daymaster.*).", "On elementum.life the name is not a door, and the Archetype chip opens the seven-section Day Master page (reading.daymaster.*).")
open(PF, 'w').write(json.dumps(D, indent=2, ensure_ascii=False) + '\n'); print('changed', n)
