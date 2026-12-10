# G5: the two locks that stay after the search of the whole of src (copies-left.mjs): typed copies of the five element
# names and of their five signs are still printed by files outside G5. Their places go into source.also, and the lock
# base the switch took out comes back (the same hashes, from the record before the switch).
#   python3 locks-kept.py <worktree> <variables.json before the switch>
import json, sys
W, BEFORE = sys.argv[1:3]; VP = W + '/Reading/Database/datamap/variables.json'
raw = open(VP, encoding='utf8').read(); doc = json.loads(raw); assert json.dumps(doc, ensure_ascii=False, indent=2) + '\n' == raw
old = {r['id']: r for r in json.load(open(BEFORE, encoding='utf8'))['variables']}; V = {r['id']: r for r in doc['variables']}
KEEP = {
  'code.archetypeSchema.ELEMENTS': [
    'components/dashboard/CodexScreen.jsx:26 ELEMENT_ORDER (the five names typed as keys and printed: the count line of a period, line 64, prints each name with its count. J4, G4.)',
    'components/dashboard/ElementalDrawScreen.jsx:25 ELEMENTS (the five names typed, printed as the labels of the deck buttons, line 90. The Daily Draw: no B26 batch owns the file.)'],
  'code.journeyData.EL_HZ': [
    'components/dashboard/ElementalDrawScreen.jsx:24 ELEMENT_HANZI (the five signs typed, printed as the glyph of the deck, lines 107 and 116. The Daily Draw: no B26 batch owns the file.)'],
}
note = ' B26 G5 (9 December 2026): the J1 and J2 screens and the resolvers read these words from the content file, and their places left source.also. A search of the whole of src (work/29/G5/scripts/copies-left.mjs) found the printed copies now in source.also, outside the G5 files, so the lock stays.'
for i, places in KEEP.items():
    r = V[i]; r['source']['also'] = places
    if 'lock_base' not in r: r['lock_base'] = old[i]['lock_base']
    r['notes'] = r['notes'].replace(' B26 G5 (9 December 2026): the screens of J1 and J2 read these words from the content file (the last code places left source.also), so the lock came off.', '')
    if note.strip() not in r['notes']: r['notes'] = (r['notes'] + note).strip()
    # keep the key order of the record: lock_base last, as the other records
    lb = r.pop('lock_base'); r['lock_base'] = lb
open(VP, 'w', encoding='utf8').write(json.dumps(doc, ensure_ascii=False, indent=2) + '\n')
print('locks kept with their printed copies:', ', '.join(KEEP))
