#!/bin/bash
# B26 R4: the checks the mends of the round 4 check added, each proved by a plant on a scratch worktree of the head.
# A plant is one hand edit of a source file of the map. After each the tree is put back.
# Usage: mend-proof.sh <head> > ../logs/mend-proof.out.txt 2>&1
set -u
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
W=$S/wtR4mend
git -C /home/user/elementum worktree remove --force $W 2>/dev/null
git -C /home/user/elementum worktree add --detach $W "$1" >/dev/null 2>&1
ln -s /home/user/elementum/Elementum_App/node_modules $W/Elementum_App/node_modules
cd $W/Elementum_App
echo "scratch worktree of $(git -C $W rev-parse --short HEAD)"
H0=$(sha256sum src/content/reading-content.json | cut -c1-16)
plant() { python3 - "$W/Reading/Database/datamap" "$1" <<'PY'
import json,sys
D=sys.argv[1]
vd=json.load(open(D+'/variables.json')); V={v['id']:v for v in vd['variables']}
pd=json.load(open(D+'/pages.json'))
exec(sys.argv[2])
open(D+'/variables.json','w').write(json.dumps(vd,indent=2,ensure_ascii=False)+'\n')
open(D+'/pages.json','w').write(json.dumps(pd,indent=2,ensure_ascii=False)+'\n')
PY
}
tool() { "$@" > $S/r4mend.log 2>&1; local rc=$?; echo "  \$ ${*#node tools/}: exit $rc"; grep -E "engine_keys|binding flags|members_beside_axis|station holds|carries NOT_IN_STATION|does not hold|no file|under source.also|listed twice" $S/r4mend.log | head -${LINES_SHOWN:-3} | cut -c1-420 | sed 's/^/    | /'; return $rc; }
try() { echo "-- $1"; plant "$2"; tool node tools/build-data-var-map.mjs --check; [ "${3:-}" = chain ] && { LINES_SHOWN=1 tool node tools/build-data-var-map.mjs; LINES_SHOWN=1 tool node tools/build-reading-content.mjs --check; LINES_SHOWN=1 tool node tools/sync-md-to-station.mjs --check; LINES_SHOWN=1 tool node tools/datamap/lockBase.mjs --check; }
  echo "  files changed but the plant: $(git -C $W status --short | grep -v 'datamap/variables.json\|datamap/pages.json' | wc -l). Content file: $( [ "$(sha256sum src/content/reading-content.json | cut -c1-16)" = "$H0" ] && echo unchanged || echo CHANGED)"
  git -C $W checkout -q -- . ; }

echo "== The clean head"
tool node tools/build-data-var-map.mjs --check

echo "== Mend 2. engine_keys is checked by the loader"
try "the checker's plant: engine_keys is the number 42 (code.almanac.BOND_KIND)" "V['code.almanac.BOND_KIND']['engine_keys']=42" chain
try "the checker's plant: a place in a file that does not exist (code.yearReactions.REACTION_ID)" "V['code.yearReactions.REACTION_ID']['engine_keys'].append('engine/almanac/nofile.js:3 REACTION_ID (a file that does not exist)')" chain
try "a name that is not on its line (BOND_PRI at chaptersResolve.js:31, which holds BOND_KIND)" "k=V['code.almanac.BOND_KIND']['engine_keys']; i=[n for n,x in enumerate(k) if x.startswith('components/reading/chaptersResolve.js:31 ')][0]; k[i]=k[i].replace(':31 BOND_KIND ',':31 BOND_PRI ')"
try "a line past the end of its file" "V['code.almanac.BOND_KIND']['engine_keys'].append('engine/depth/season.js:99999 三合 (a line that is not there)')"
try "a place under engine_keys and under source.also (index.js:196)" "v=V['code.almanac.BOND_KIND']; v['engine_keys'].append('engine/almanac/index.js:196 伏吟 (also listed as a place a page prints from)')"
try "a place listed twice" "v=V['code.almanac.BOND_KIND']; v['engine_keys'].append(v['engine_keys'][0])"
try "an entry with no name" "v=V['code.almanac.BOND_KIND']; v['engine_keys'].append('engine/almanac/index.js:188 (六合 in a test)')"
try "an empty list" "V['code.yearReactions.REACTION_ID']['engine_keys']=[]"
try "the field on a record whose source is not the station" "v=[x for x in vd['variables'] if x['source']['kind']!='station'][0]; print('    record:', v['id'], v['source']['kind']); v['engine_keys']=['engine/almanac/index.js:41 BOND_KIND (a test entry)']"

echo "== Mend 4. A page binding cannot carry NOT_IN_STATION when its variable is station-sourced"
try "the flag put back on one binding of code.yearSign.YEAR_ANIMAL, with the field's flag and its note" "
done=False
for p in pd['pages']:
  for f in p['fields']:
    for e in f['vars']:
      if e['var']=='code.yearSign.YEAR_ANIMAL' and not done:
        e['flags']=e['flags']+['NOT_IN_STATION']; f['flags']=f['flags']+['NOT_IN_STATION']; f['flag_note']['NOT_IN_STATION']='code.yearSign.YEAR_ANIMAL: the text is held in code.'; done=True; print('    page:', p['id'], '| field:', f['field'])
" chain

echo "== Mend 5. members_beside_axis is held to the station"
try "the checker's T8: a beside word that no station line uses (code.depthResolve.need_label, ghost)" "V['code.depthResolve.need_label']['members_beside_axis']['ghost']='a word no line uses'" chain
try "the checker's T9: energy_row units raised to 9 (the station holds 5)" "r=V['code.AlmanacViews.energy_row']; r['units']=9; r['written']=9" chain
try "the same on the other record: need_label written raised by 1 (the station holds 14)" "r=V['code.depthResolve.need_label']; r['units']=r['units']+1; r['written']=r['written']+1"

echo "== The clean head again"
tool node tools/build-data-var-map.mjs --check; tool node tools/build-reading-content.mjs --check
cd / && git -C /home/user/elementum worktree remove --force $W; rm -f $S/r4mend.log
