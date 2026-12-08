# R3: the stack's content file is main's plus exactly the units of the three batches, each as its batch head built it.
# python3 union.py <stack worktree> <main commit>
import json, subprocess, sys
X, MAIN = sys.argv[1], sys.argv[2]
F = 'Elementum_App/src/content/reading-content.json'
B = {'S4': '525bebe1', 'S5': 'e1f537b3', 'S6': '27f5be7a'}
load = lambda rev: json.loads(subprocess.run(['git', '-C', X, 'show', f'{rev}:{F}'], capture_output=True).stdout)
def leaves(o, p=()):
    if isinstance(o, str): yield p, o
    else:
        for k, v in o.items(): yield from leaves(v, p + (k,))
stack = json.load(open(f'{X}/{F}')); main = load(MAIN)
S = dict(leaves(stack['variables'])); M = dict(leaves(main['variables']))
bad = 0
changed = [k for k in M if S.get(k) != M[k]]
print(f'main: {len(M)} units of {len(main["variables"])} variables, changed or removed in the stack: {len(changed)}'); bad += len(changed)
want = dict(M); owner = {}
for b, rev in B.items():
    h = load(rev); H = dict(leaves(h['variables']))
    base_vars = set(main['variables'])
    new = {k: v for k, v in H.items() if k[0] not in base_vars}
    clash = [k for k in new if k in want and want[k] != new[k]]
    for k in new: owner[k[0]] = b
    want.update(new)
    print(f'{b} ({rev}): {len({k[0] for k in new})} variables, {len(new)} units. Same variable in two batches: {len(clash)}'); bad += len(clash)
miss = [k for k in want if S.get(k) != want[k]]; extra = [k for k in S if k not in want]
print(f'stack: {len(S)} units of {len(stack["variables"])} variables. Units the batches built and main had, not in the stack as built: {len(miss)}. Units in the stack from nowhere: {len(extra)}. out_of_reach equal to main: {stack["out_of_reach"] == main["out_of_reach"]}')
bad += len(miss) + len(extra) + (stack['out_of_reach'] != main['out_of_reach'])
print('PASS' if not bad else f'FAIL {bad}'); sys.exit(1 if bad else 0)
