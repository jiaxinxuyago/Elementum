#!/bin/bash
# B30 re-check (work/22check/CHECK.md, "Re-check of the mends"): a missing record never means safe (R1, R2), and a copy
# in code is judged at its exact place (R3). Usage: recheck.sh <source tree>. Fails on 9a5e3c3e, passes on the mend.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/b30
SC=$(cd "$(dirname "$0")" && pwd)
SRC=$1
T=Reading/Database/templates
M=$T/by_axis/md
J=$T/by_axis/json
V=$T/by_variable
pass=0; fail=0
ok() { if eval "$2"; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1"; fail=$((fail+1)); fi; }
fresh() { "$S/mk.sh" "$1" "$SRC" >/dev/null; cd "$S/$1" || exit 1; }
app() { (cd Elementum_App && node "$@"); }

# the records: none touched, the record of written files gone or without the row, the sync base gone or without the row
records() {
  case "$1" in
    written-gone) rm -f $T/_written_files.json ;;
    written-row) node -e "const f='$T/_written_files.json',fs=require('fs');const j=JSON.parse(fs.readFileSync(f,'utf8'));for(const r of process.argv.slice(1))delete j.files[r];fs.writeFileSync(f,JSON.stringify(j,null,1)+'\n')" "$V/md/gifts.md" "$M/STEM/jia.md" "$M/STEM/yi.md" ;;
    base-gone) rm -f $M/_sync_base.json ;;
    base-row) node -e "const f='$M/_sync_base.json',fs=require('fs');const j=JSON.parse(fs.readFileSync(f,'utf8'));delete j.twins['STEM/jia.md'];delete j.twins['STEM/yi.md'];fs.writeFileSync(f,JSON.stringify(j,null,1)+'\n')" ;;
    base-version) sed -i 's/"version": 2/"version": 3/' $M/_sync_base.json ;;
  esac
}
# the four hand changes: a by_variable page with a note, a twin header changed, a note in a twin, a draft at a future path
changes() {
  printf '\nMy note on this page: keep it.\n' >> $V/md/gifts.md
  sed -i 's/| \*\*canonical name\*\* | The Oak |/| **canonical name** | The Great Oak |/' $M/STEM/jia.md
  printf '\nA note of mine in the twin.\n' >> $M/STEM/yi.md
  printf '# a draft of mine\n' > $V/md/new_key.md
  python3 - <<'PY'
p='Reading/Database/templates/by_axis/json/STEM/jia.json'; s=open(p,encoding='utf-8').read()
import re
t=re.sub(r'("candidates": \{\n)( *)', lambda m: m.group(1)+m.group(2)+'"new_key": "A word an agent added",\n'+m.group(2), s, count=1); assert t!=s
open(p,'w',encoding='utf-8').write(t)
PY
  sha256sum $V/md/gifts.md $M/STEM/jia.md $M/STEM/yi.md $V/md/new_key.md > "$S/r-kept.sha"
}
kept() { sha256sum -c --quiet "$S/r-kept.sha" 2>/dev/null; }
named() { grep -q "gifts.md" "$1" && grep -q "STEM/jia.md" "$1" && grep -q "STEM/yi.md" "$1" && grep -q "new_key.md" "$1"; }

for R in written-gone written-row base-gone base-row base-version; do
  echo "== $R"
  fresh "r-$R"; records $R; changes
  app tools/build-template-twins.mjs > "$S/r-$R-twin.log" 2>&1; r=$?
  ok "$R: the twin tool exits 1, keeps all four and names each" '[ $r -eq 1 ] && kept && named "$S/r-$R-twin.log"'
  app tools/build-data-var-map.mjs > "$S/r-$R-map.log" 2>&1
  ok "$R: the map tool keeps all four" 'kept'
  app tools/sync-md-to-station.mjs > "$S/r-$R-sync.log" 2>&1; r=$?
  ok "$R: the sync exits 1, keeps all four and names each" '[ $r -eq 1 ] && kept && named "$S/r-$R-sync.log"'
  app tools/sync-md-to-station.mjs --check --no-code > "$S/r-$R-check.log" 2>&1; r=$?
  ok "$R: the md check exits 1" '[ $r -eq 1 ]'
done

echo "== the re-check's own cases, one change at a time"
fresh r1a; rm -f $T/_written_files.json; printf '\nMy note.\n' >> $V/md/gifts.md; cp $V/md/gifts.md "$S/r1a.md"
app tools/build-template-twins.mjs > "$S/r1a.log" 2>&1; r=$?
ok "R1 record deleted, a note on gifts.md: the twin tool exits 1, keeps and names it" '[ $r -eq 1 ] && cmp -s "$S/r1a.md" $V/md/gifts.md && grep -q "gifts.md" "$S/r1a.log"'
app tools/sync-md-to-station.mjs --check --no-code > "$S/r1a-check.log" 2>&1; r=$?
ok "R1 record deleted: the md check exits 1" '[ $r -eq 1 ]'
fresh r1b; records written-row; printf '\nMy note.\n' >> $V/md/gifts.md; cp $V/md/gifts.md "$S/r1b.md"
app tools/sync-md-to-station.mjs --check --no-code > "$S/r1b-check.log" 2>&1; c=$?
app tools/build-template-twins.mjs > "$S/r1b.log" 2>&1; r=$?
ok "R1 the gifts.md row removed, a note on it: the md check exits 1, the twin tool exits 1, keeps and names it" '[ $c -eq 1 ] && [ $r -eq 1 ] && cmp -s "$S/r1b.md" $V/md/gifts.md && grep -q "gifts.md" "$S/r1b.log"'
fresh r1c; printf '# a draft of mine\n' > $V/md/new_key.md
python3 - <<'PY'
p='Reading/Database/templates/by_axis/json/STEM/jia.json'; s=open(p,encoding='utf-8').read()
import re
t=re.sub(r'("candidates": \{\n)( *)', lambda m: m.group(1)+m.group(2)+'"new_key": "A word an agent added",\n'+m.group(2), s, count=1); assert t!=s
open(p,'w',encoding='utf-8').write(t)
PY
app tools/build-template-twins.mjs > "$S/r1c.log" 2>&1; r=$?
ok "R1 a draft at a path the twin tool now writes: exit 1, kept and named" '[ $r -eq 1 ] && [ "$(cat $V/md/new_key.md)" == "# a draft of mine" ] && grep -q "new_key.md" "$S/r1c.log"'
fresh r2; rm -f $M/_sync_base.json; sed -i 's/| \*\*canonical name\*\* | The Oak |/| **canonical name** | The Great Oak |/' $M/STEM/jia.md; printf '\nA note of mine.\n' >> $M/STEM/yi.md
sha256sum $M/STEM/jia.md $M/STEM/yi.md > "$S/r2.sha"
app tools/sync-md-to-station.mjs > "$S/r2-sync.log" 2>&1; s1=$?
app tools/build-template-twins.mjs > "$S/r2.log" 2>&1; r=$?
ok "R2 base deleted, jia header and a note in yi: the sync and the twin tool exit 1, keep and name both" '[ $s1 -eq 1 ] && [ $r -eq 1 ] && sha256sum -c --quiet "$S/r2.sha" && grep -q "STEM/jia.md" "$S/r2.log" && grep -q "STEM/yi.md" "$S/r2.log"'

echo "== R1 a record that is missing, with nothing changed: the twin tool writes it again and every check is green"
fresh r-clean; rm -f $T/_written_files.json $M/_sync_base.json
app tools/build-template-twins.mjs > "$S/r-clean.log" 2>&1; r=$?
ok "the twin tool exits 0, no page changed, both records back" '[ $r -eq 0 ] && [ -z "$(git status --porcelain)" ]'

echo "== R3 a copy in code is judged at its place: The Vine"
fresh r3
python3 $SC/setcell.py $M/STEM/jia.md archetype_name 'The Vine' >/dev/null
app tools/sync-md-to-station.mjs > "$S/r3-sync.log" 2>&1
app tools/sync-md-to-station.mjs --check > "$S/r3-check.log" 2>&1; r=$?
ok "R3 the md check exits 1 and names WelcomeScreen.jsx, UpgradeModal.jsx and archetypeSource.js as not holding the word" '[ $r -eq 1 ] && grep -q "WelcomeScreen.jsx (WELCOME_PLATES): does not hold" "$S/r3-check.log" && grep -q "UpgradeModal.jsx (ARCHETYPE_NAMES): does not hold" "$S/r3-check.log" && grep -q "archetypeSource.js (STEM_CARD_DATA\[\].identity.archetypeName): does not hold" "$S/r3-check.log"'

echo "== $pass passed, $fail failed"
