# settle-codex-note.py: the one conflict of variables.json when G5's e1d5cb94 is picked on G4.
# code.AlmanacViews.CODEX_NOTE source.also: G4 took out CompatB1.jsx:342, G5 took out DepthViews.jsx:59.
# Each side's removal is taken, so no place is left and the key "also" goes, as in every record a batch switched whole.
# Nothing else in the file is touched. No word of the station is read or written.
import re, json, sys
F = 'Reading/Database/datamap/variables.json'
t = open(F, encoding='utf-8').read()
pat = re.compile(r'("key": "candidates\.almanac_note"),\n        "also": \[\n<<<<<<< HEAD\n          "components/journey/DepthViews\.jsx:59 [^\n]*"\n=======\n          "components/dashboard/tabs/CompatB1\.jsx:342 [^\n]*"\n>>>>>>> [^\n]*\n        \]\n')
t2, n = pat.subn(r'\1\n', t)
assert n == 1, n
assert '<<<<<<<' not in t2 and '>>>>>>>' not in t2
j = json.loads(t2)
open(F, 'w', encoding='utf-8').write(t2)
print('settled 1 conflict, variables.json parses,', len(j['variables']), 'records')
