#!/bin/bash
# R2 lock proof: on a scratch worktree of the given commit, edit three locked words (one each of S1, S2, S3) and one
# word with no lock, then sync and check. Expect: the three refused and named with their code file, the fourth written.
# bash lock-proof.sh <repo> <commit> <scratch worktree path>
REPO=$1; C=$2; X=$3
git -C $REPO worktree add --detach $X $C >/dev/null 2>&1 || exit 2
ln -s $REPO/Elementum_App/node_modules $X/Elementum_App/node_modules
MD=$X/Reading/Database/templates/by_axis/md
edit() { # md file, key: append ", a test edit" to the words cell of that row
python3 - "$MD/$1" "$2" <<'PY'
import sys, re
f, key = sys.argv[1], sys.argv[2]
L = open(f).read().split('\n'); n = 0
for i, l in enumerate(L):
    if l.startswith(f'| `{key}`'):
        cells = l.rstrip('|').rstrip().rsplit(' | ', 1)
        L[i] = f'{cells[0]} | {cells[1]}, a test edit |'; n += 1
open(f, 'w').write('\n'.join(L)); print(f'  edited {f.split("/md/")[1]} {key}: {n} row')
PY
}
echo "== commit $(git -C $X rev-parse --short HEAD): four md edits"
edit FAMILY/root.md fn_word
edit TEMPLATED/tpl_depth.md stars_claim.single
edit TEMPLATED/tpl_domains.md frames.read
edit GOD/bijian.md decade_lines.Family.helping.lived
cd $X/Elementum_App
echo "== sync"; node tools/sync-md-to-station.mjs 2>&1 | grep -v "^  wrote\|^✓\|^>\|documents:\|^$\|files written again\|generated files agree\|not compared"; echo "sync exit ${PIPESTATUS[0]}"
echo "== the station after the sync"
python3 - "$X" <<'PY'
import json, sys
x = sys.argv[1] + '/Reading/Database/templates/by_axis/json/'
def get(f, path):
    o = json.load(open(x + f))['candidates']
    for p in path: o = o[p]
    return o
print('  FAMILY/root.json fn_word:', get('FAMILY/root.json', ['fn_word']))
print('  TEMPLATED/tpl_depth.json stars_claim.single:', get('TEMPLATED/tpl_depth.json', ['stars_claim', 'single']))
print('  TEMPLATED/tpl_domains.json frames.read:', get('TEMPLATED/tpl_domains.json', ['frames', 'read']))
print('  GOD/bijian.json decade_lines.Family.helping.lived ends:', get('GOD/bijian.json', ['decade_lines', 'Family', 'helping', 'lived'])[-30:])
PY
echo "== sync --check (part of npm run check)"; node tools/sync-md-to-station.mjs --check 2>&1 | cut -c1-400; echo "check exit ${PIPESTATUS[0]}"
cd $REPO && git worktree remove --force $X
