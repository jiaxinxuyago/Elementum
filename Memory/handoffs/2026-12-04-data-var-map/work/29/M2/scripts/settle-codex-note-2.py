# settle-codex-note-2.py: the conflict of variables.json when G5's d3092c0b is picked on G4.
# code.AlmanacViews.CODEX_NOTE: G4 added one sentence to notes, G5 changed one cited line of proof (:68 to :75).
# Taken: notes as G4 has it (G5's notes is the base's, checked), proof as G5 has it (G4's proof is the base's, checked).
import json, subprocess
F = 'Reading/Database/datamap/variables.json'
L = open(F, encoding='utf-8').read().split('\n')
i = L.index('<<<<<<< HEAD'); assert L[i+3] == '=======' and L[i+6].startswith('>>>>>>> d3092c0b'), L[i+3]
h_notes, h_proof, t_notes, t_proof = L[i+1], L[i+2], L[i+4], L[i+5]
assert h_notes.lstrip().startswith('"notes"') and t_proof.lstrip().startswith('"proof"')
def rec(rev):
    j = json.loads(subprocess.run(['git', 'show', rev + ':' + F], capture_output=True, text=True).stdout)
    return next(v for v in j['variables'] if v['id'] == 'code.AlmanacViews.CODEX_NOTE')
base = rec('origin/main')
assert json.loads('{' + t_notes.rstrip(',') + '}')['notes'] == base['notes'], 'G5 notes differ from the base'
assert json.loads('{' + h_proof.rstrip(',') + '}')['proof'] == base['proof'], 'G4 proof differs from the base'
L[i:i+7] = [h_notes, t_proof]
t = '\n'.join(L); assert '<<<<<<<' not in t
json.loads(t); open(F, 'w', encoding='utf-8').write(t)
print('settled: notes of G4, proof of G5')
