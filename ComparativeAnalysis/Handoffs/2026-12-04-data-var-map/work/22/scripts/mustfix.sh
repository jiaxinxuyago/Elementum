#!/bin/bash
# B30 check (work/22check/CHECK.md): each must fix and should fix reproduced on a scratch copy of a tree.
# Usage: mustfix.sh <source tree>. Run on 36afe2e0 (each FAILS) and on the mend (each PASSES).
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/b30
SC=$(cd "$(dirname "$0")" && pwd)
SRC=$1
M=Reading/Database/templates/by_axis/md
J=Reading/Database/templates/by_axis/json
V=Reading/Database/templates/by_variable
pass=0; fail=0
ok() { if eval "$2"; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1"; fail=$((fail+1)); fi; }
jget() { node -e "const j=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'));let v=j;for(const k of JSON.parse(process.argv[2]))v=v==null?v:v[k];process.stdout.write(v===undefined?'':typeof v==='string'?v:JSON.stringify(v))" "$1" "$2"; }
fresh() { "$S/mk.sh" "$1" "$SRC" >/dev/null; cd "$S/$1" || exit 1; }
sync() { (cd Elementum_App && node tools/sync-md-to-station.mjs "$@"); }
twin() { (cd Elementum_App && node tools/build-template-twins.mjs "$@"); }

echo "== M1 the sync owns its base: a revert typed after a held run is synced"
fresh m1
python3 $SC/setcell.py $M/STEM/jia.md 'gifts[0].phrase' 'Quick to begin' >/dev/null
python3 $SC/setcell.py $M/TG_PATTERN/shishen_zhi_sha.md name_zh '食神制煞' >/dev/null
sed -i 's|"name_zh": "食神制杀"|"name_zh": "食神制殺"|' $J/TG_PATTERN/shishen_zhi_sha.json
sync > "$S/m1a.log" 2>&1
python3 $SC/setcell.py $M/STEM/jia.md 'gifts[0].phrase' 'Quick to start' >/dev/null
sync --dry > "$S/m1b.log" 2>&1
ok "M1 --dry lists the reverted word" 'grep -q "gifts\[0\].phrase" "$S/m1b.log"'
sync --keep md TG_PATTERN/shishen_zhi_sha.md name_zh > "$S/m1c.log" 2>&1
ok "M1 after --keep md the owner's word stands in the md and the JSON" 'grep -q "| \`gifts\[0\].phrase\` | Quick to start |" $M/STEM/jia.md && [ "$(jget $J/STEM/jia.json "[\"candidates\",\"gifts\",0,\"phrase\"]")" == "Quick to start" ]'
ok "M1 and the md check is green (the copy in code of name_zh is listed apart)" 'sync --check --no-code >/dev/null'

echo "== M2 a generated view is protected as a whole"
fresh m2
printf '\nMy note: keep this.\n' >> $V/md/gifts.md; cp $V/md/gifts.md "$S/m2-gifts.md"
twin > "$S/m2a.log" 2>&1; r=$?
ok "M2 a note appended after the end of a page stops the twin tool, the note kept" '[ $r -eq 1 ] && cmp -s "$S/m2-gifts.md" $V/md/gifts.md'
ok "M2 the md check fails on it" '! sync --check >/dev/null'
fresh m2b
python3 - <<'PY'
p='Reading/Database/templates/by_variable/md/manifesto.md'; s=open(p,encoding='utf-8').read().rstrip('\n').split('\n')
s=[l.replace('Upright, eager','HAND EDIT Upright, eager') for l in s[:-1]]
open(p,'w',encoding='utf-8').write('\n'.join(s)+'\n')
PY
cp $V/md/manifesto.md "$S/m2-man.md"
twin > "$S/m2b.log" 2>&1; r=$?
ok "M2 a word changed and the last line removed stops the twin tool, the page kept" '[ $r -eq 1 ] && cmp -s "$S/m2-man.md" $V/md/manifesto.md'

echo "== M3 files a tool did not write, and generated files changed by hand, are never lost"
fresh m3
printf '# my draft\n\nA line I am working on.\n' > $M/STEM/jia_draft.md
python3 $SC/setcell.py $M/STEM/yi.md manifesto 'Supple, persistent, resourceful · You are the Wood that gets there anyway, 乙.' >/dev/null
sync > "$S/m3a.log" 2>&1
ok "M3 an owner's draft in by_axis/md survives a sync, byte for byte" '[ "$(cat $M/STEM/jia_draft.md)" == "$(printf "# my draft\n\nA line I am working on.")" ]'
ok "M3 the draft is named as a file the tool did not write" 'grep -q "jia_draft.md" "$S/m3a.log"'
fresh m3b
for f in $M/STEM/README.md $M/STEM/00_ORE_FILES.md $V/00_INDEX.md; do printf '\nOWNER NOTE\n' >> $f; done
python3 - <<'PY'
import json
p='Reading/Database/templates/by_variable/json/gifts.json'; s=open(p,encoding='utf-8').read()
open(p,'w',encoding='utf-8').write(s.replace('"$variable": "gifts"','"$variable": "gifts", "owner_note": "keep"',1))
PY
sha256sum $M/STEM/README.md $M/STEM/00_ORE_FILES.md $V/00_INDEX.md $V/json/gifts.json > "$S/m3b.sha"
twin > "$S/m3b.log" 2>&1; r=$?
ok "M3 a card, an ore list, the index and a by_variable json changed by hand stop the twin tool and are kept" '[ $r -eq 1 ] && sha256sum -c --quiet "$S/m3b.sha"'
(cd Elementum_App && node tools/build-data-var-map.mjs) > "$S/m3c.log" 2>&1
ok "M3 the map tool keeps them too" 'sha256sum -c --quiet "$S/m3b.sha"'
twin --restore > "$S/m3d.log" 2>&1
ok "M3 --restore keeps a copy of each and writes them again" '[ "$(grep -rl "OWNER NOTE\|owner_note" Reading/Database/_archive/md_restored 2>/dev/null | wc -l)" -eq 4 ] && ! grep -q "OWNER NOTE" $M/STEM/README.md'

echo "== S1 a clash where the JSON removed the key settles"
fresh s1
python3 $SC/setcell.py $M/STEM/jia.md inscription 'You grow toward a light, 甲.' >/dev/null
python3 - <<'PY'
p='Reading/Database/templates/by_axis/json/STEM/jia.json'; s=open(p,encoding='utf-8').read()
a='  "inscription": "You grow toward a light you can\'t prove yet, and never stop to rest under it.",\n'; assert a in s; open(p,'w',encoding='utf-8').write(s.replace(a,''))
PY
sync --keep md STEM/jia.md inscription > "$S/s1a.log" 2>&1
ok "S1 --keep md puts the key back with the owner's word" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"inscription\"]")" == "You grow toward a light, 甲." ] && sync --check --no-code >/dev/null'
fresh s1b
python3 $SC/setcell.py $M/STEM/jia.md inscription 'You grow toward a light, 甲.' >/dev/null
python3 - <<'PY'
p='Reading/Database/templates/by_axis/json/STEM/jia.json'; s=open(p,encoding='utf-8').read()
a='  "inscription": "You grow toward a light you can\'t prove yet, and never stop to rest under it.",\n'; assert a in s; open(p,'w',encoding='utf-8').write(s.replace(a,''))
PY
sync --keep json STEM/jia.md inscription > "$S/s1b.log" 2>&1
ok "S1 --keep json keeps the md word in __ore with a provenance row, and the check is green" 'grep -q "You grow toward a light, 甲." $J/STEM/jia.json && jget $J/STEM/jia.json "[\"candidates\",\"__ore\"]" | grep -q "toward a light, 甲." && sync --check --no-code >/dev/null'

echo "== S2 a word with a copy in code is named, with its file, by the sync and by the check"
fresh s2
python3 $SC/setcell.py $M/STEM/jia.md archetype_name 'The Great Oak' >/dev/null
python3 $SC/setcell.py $M/STEM/jia.md inscription 'You grow toward a light you cannot prove yet.' >/dev/null
sync > "$S/s2a.log" 2>&1
ok "S2 the sync names the copies of archetype_name in WelcomeScreen.jsx and UpgradeModal.jsx" 'grep -q "WelcomeScreen.jsx" "$S/s2a.log" && grep -q "UpgradeModal.jsx" "$S/s2a.log"'
(cd Elementum_App && npm run check) > "$S/s2b.log" 2>&1
ok "S2 npm run check lists every copy: archetype_name in three files and inscription in archetypeSource.js" 'grep -q "WelcomeScreen.jsx" "$S/s2b.log" && grep -q "UpgradeModal.jsx" "$S/s2b.log" && grep -q "inscription" "$S/s2b.log" && grep -q "archetypeSource.js" "$S/s2b.log"'

echo "== S4 settings show read-only"
fresh s4
ok "S4 gifts[0].door, gifts[0].echo_of and trigger_gods[0][0] are read-only rows" 'grep -q "| \`gifts\[0\].door\` · read-only |" $M/STEM/jia.md && grep -q "| \`gifts\[0\].echo_of\` · read-only |" $M/STEM/jia.md && grep -q "| \`trigger_gods\[0\]\[0\]\` · read-only |" $M/TG_PATTERN/shishen_zhi_sha.md'

echo "== $pass passed, $fail failed"
