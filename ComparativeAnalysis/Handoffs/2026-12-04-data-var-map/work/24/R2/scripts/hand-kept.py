# R2: every hand-kept file of the merged stack against the batch that wrote it.
#  variables.json: each record equal to the record in the head of the batch that changed it (main's otherwise).
#  station JSON and tools: each file a batch changed equal to that batch's head.
import json, subprocess, sys
WT, MAIN = sys.argv[1], sys.argv[2]
heads = {'S1': '28fd4763', 'S2': '55a6a8c0', 'S3': 'fe1bfd58'}
def show(rev, p):
    return subprocess.run(['git', '-C', WT, 'show', f'{rev}:{p}'], capture_output=True, text=True).stdout
def recs(text):
    return {v['id']: v for v in json.loads(text)['variables']}
V = 'Reading/Database/datamap/variables.json'
merged = recs(open(f'{WT}/{V}').read()); main = recs(show(MAIN, V))
owner = {}; bad = []
for b, h in heads.items():
    r = recs(show(h, V)); base = recs(show(subprocess.run(['git','-C',WT,'merge-base',h,MAIN],capture_output=True,text=True).stdout.strip(), V))
    for i, x in r.items():
        if base.get(i) != x:
            if i in owner: bad.append(f'{i} changed by {owner[i]} and {b}')
            owner[i] = b
            if merged.get(i) != x: bad.append(f'{i}: merged record differs from {b}')
for i, x in merged.items():
    if i not in owner and main.get(i) != x: bad.append(f'{i}: changed, no batch owns it')
if set(merged) != set(main): bad.append('the set of variables differs from main')
print(f'variables.json: {len(owner)} records switched (S1 {sum(1 for v in owner.values() if v=="S1")}, S2 {sum(1 for v in owner.values() if v=="S2")}, S3 {sum(1 for v in owner.values() if v=="S3")}), others equal main: {len(merged)-len(owner)}')
n = 0
for b, h in heads.items():
    mb = subprocess.run(['git','-C',WT,'merge-base',h,MAIN],capture_output=True,text=True).stdout.strip()
    files = subprocess.run(['git','-C',WT,'diff','--name-only',mb,h],capture_output=True,text=True).stdout.split()
    for p in files:
        hand = (p.startswith('Reading/Database/templates/by_axis/json/') and p.endswith('.json') and not p.endswith('.template.json') and '/README' not in p) or (p.startswith('Elementum_App/tools/'))
        if not hand: continue
        n += 1
        if show(h, p) != open(f'{WT}/{p}').read(): bad.append(f'{p}: differs from {b} head')
print(f'station JSON and tool files equal to their batch head: {n - sum(1 for x in bad if "differs from" in x and "head" in x)} of {n}')
print('PROBLEMS:' if bad else 'PASS', *bad, sep='\n  ')
