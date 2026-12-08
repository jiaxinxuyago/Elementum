# R3: every hand-kept file of the stack equals its batch's head, and every record of variables.json equals the record
# of the batch that changed it (main's record for the rest).
# python3 hand-kept.py <stack worktree> <main commit>
import json, subprocess, sys
X, MAIN = sys.argv[1], sys.argv[2]
B = {'S4': ('16f74ca0~1', '525bebe1'), 'S5': ('e1f537b3~1', 'e1f537b3'), 'S6': ('43b958e6~1', '27f5be7a')}
GEN = ('by_variable/', 'by_axis/md/', 'template.json', '_generated', '_recount', '_written_files', '_sync_base', 'reading-content', 'dataVarMap.generated', 'Reading/Documents/', '.xlsx', '00_AXES', '/README.md')
git = lambda *a: subprocess.run(['git', '-C', X, *a], capture_output=True, text=True).stdout
show = lambda rev, f: subprocess.run(['git', '-C', X, 'show', f'{rev}:{f}'], capture_output=True).stdout
bad = 0; owner = {}
for b, (base, head) in B.items():
    for f in git('diff', '--name-only', base, head).split():
        if any(g in f for g in GEN) and f != 'Reading/Database/templates/README.md': continue
        owner.setdefault(f, []).append(b)
for f, bs in sorted(owner.items()):
    if f.endswith('variables.json'): continue
    now = open(f'{X}/{f}', 'rb').read()
    if len(bs) == 1:
        ok = now == show(B[bs[0]][1], f)
        print(f"{'ok ' if ok else 'BAD'} {f}: equal to {bs[0]}'s head" if ok else f'BAD {f}: differs from {bs[0]} head'); bad += not ok
    else:
        print(f'?? {f}: changed by {bs}'); bad += 1
V = 'Reading/Database/datamap/variables.json'
rec = lambda raw: {v['id']: v for v in json.loads(raw)['variables']}
stack = rec(open(f'{X}/{V}', 'rb').read()); main = rec(show(MAIN, V))
mine = {}
for b, (base, head) in B.items():
    a, h = rec(show(base, V)), rec(show(head, V))
    for i in h:
        if a.get(i) != h[i]:
            if i in mine: print(f'?? record {i} changed by {mine[i]} and {b}'); bad += 1
            mine[i] = b
            if stack.get(i) != h[i]: print(f'BAD record {i} differs from {b} head'); bad += 1
others = [i for i in stack if i not in mine and stack[i] != main.get(i)]
print(f"records: {len(mine)} changed by the batches ({', '.join(f'{b} {sum(1 for x in mine.values() if x == b)}' for b in B)}), each equal to its batch's head. Other records differing from main: {len(others)}. Same ids and order as main: {list(stack) == list(main)}")
bad += len(others) + (list(stack) != list(main))
print('PASS' if not bad else f'FAIL {bad}'); sys.exit(1 if bad else 0)
