# R2: the units added to the content file on the merged stack are exactly the three batches' own, and each batch's
# own count is the one its proof read back. node-free: reads the merged file, main's file, and each batch head's file.
import json, subprocess, sys
WT, MAINRC = sys.argv[1], sys.argv[2]
heads = {'S1': ('28fd4763', 185), 'S2': ('55a6a8c0', 37), 'S3': ('fe1bfd58', 48)}
def count(o): return 1 if isinstance(o, str) else sum(count(x) for x in o.values())
now = json.load(open(f'{WT}/Elementum_App/src/content/reading-content.json'))['variables']
main = json.load(open(MAINRC))['variables']
added = {v: now[v] for v in now if v not in main}
seen = {}; bad = []
for b, (h, want) in heads.items():
    own = json.loads(subprocess.run(['git', '-C', WT, 'show', f'{h}:Elementum_App/src/content/reading-content.json'], capture_output=True, text=True).stdout)['variables']
    mine = [v for v in own if v not in main]
    units = sum(count(own[v]) for v in mine)
    for v in mine:
        if v in seen: bad.append(f'{v} in {seen[v]} and {b}')
        seen[v] = b
        if now.get(v) != own[v]: bad.append(f'{v}: merged units differ from {b} head')
    print(f'{b}: {len(mine)} variables, {units} units in its own head (its proof: {want}), equal in the merged file: {sum(1 for v in mine if now.get(v) == own[v])} of {len(mine)}')
    if units != want: bad.append(f'{b}: {units} units, proof says {want}')
extra = [v for v in added if v not in seen]
print(f'added on the merged stack: {len(added)} variables, {sum(count(x) for x in added.values())} units, not from a batch: {len(extra)}')
print(f'main variables unchanged: {sum(1 for v in main if now.get(v) == main[v])} of {len(main)} ({sum(count(x) for x in main.values())} units)')
bad += [f'{v}: added, no batch' for v in extra] + [f'{v}: main changed' for v in main if now.get(v) != main[v]]
print('PROBLEMS:' if bad else 'PASS', *bad, sep='\n  ')
