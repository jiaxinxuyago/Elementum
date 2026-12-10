#!/bin/bash
# R2 mend 1 proof: the checker's case. On a scratch worktree of the commit, FAMILY/core.json fn_word changed by hand
# in the station JSON. Expect: the sync names it and does not build the content file, sync --check and npm run check
# fail naming the word and its code file, the content file byte for byte as before. Then: a lock base left on a record
# whose code places are gone fails the map.
# bash json-door-proof.sh <repo> <commit> <scratch worktree path>
REPO=$1; C=$2; X=$3
git -C $REPO worktree add --detach $X $C >/dev/null 2>&1 || exit 2
ln -s $REPO/Elementum_App/node_modules $X/Elementum_App/node_modules
F=$X/Reading/Database/templates/by_axis/json/FAMILY/core.json
RC=$X/Elementum_App/src/content/reading-content.json
before=$(sha256sum $RC | cut -c1-16)
python3 - "$F" <<'PY'
import sys
f = sys.argv[1]; t = open(f).read()
old = '"fn_word": "your own energy"'
assert t.count(old) == 1
open(f, 'w').write(t.replace(old, '"fn_word": "your own energy, checker"'))
print('== FAMILY/core.json candidates.fn_word changed by hand: "your own energy" -> "your own energy, checker"')
PY
cd $X/Elementum_App
echo "== sync"; node tools/sync-md-to-station.mjs 2>&1 | grep -v "^  wrote\|^✓\|^>\|documents:\|^$\|files written again\|generated files agree\|not compared"; echo "sync exit ${PIPESTATUS[0]}"
echo "== the content file: before $before, after $(sha256sum $RC | cut -c1-16)"
node -e "const c=JSON.parse(require('fs').readFileSync('$RC','utf8')); console.log('   unit(code.chaptersResolve.FN_WORD, body):', JSON.stringify(c.variables['code.chaptersResolve.FN_WORD']['-'].body))"
echo "== build-reading-content.mjs --check"; node tools/build-reading-content.mjs --check | cut -c1-300; echo "exit ${PIPESTATUS[0]}"
echo "== sync --check"; node tools/sync-md-to-station.mjs --check 2>&1 | grep -v "^  by_axis/md\|^✗ .* md twins are not" | cut -c1-400; echo "exit ${PIPESTATUS[0]}"
echo "== npm run check"; npm run check 2>&1 | grep -E "^✗|FAMILY/core.json|exit|✖" | cut -c1-300; echo "npm check exit ${PIPESTATUS[0]}"
echo "== a lock base with no lock: the code places taken out of one record, lock_base left"
git -C $X checkout -q -- . && git -C $X clean -qfd
python3 - "$X/Reading/Database/datamap/variables.json" <<'PY'
import json, sys
p = sys.argv[1]; d = json.load(open(p))
for v in d['variables']:
    if v['id'] == 'code.chaptersResolve.FN_WORD': v['source'].pop('also')
open(p, 'w').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
PY
node tools/datamap/load.mjs 2>&1 | grep -A1 "lock" | cut -c1-250; echo "load exit ${PIPESTATUS[0]}"
cd $REPO && git worktree remove --force $X
