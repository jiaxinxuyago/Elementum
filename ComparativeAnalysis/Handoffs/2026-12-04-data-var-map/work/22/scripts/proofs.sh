#!/bin/bash
# B30 proofs, each in a fresh scratch copy of the worktree (Reading + Elementum_App). Usage: proofs.sh > proofs.log
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/b30
SC=$(cd "$(dirname "$0")" && pwd)
M=Reading/Database/templates/by_axis/md
J=Reading/Database/templates/by_axis/json
V=Reading/Database/templates/by_variable/md
pass=0; fail=0
ok() { if eval "$2"; then echo "PASS  $1"; pass=$((pass+1)); else echo "FAIL  $1"; fail=$((fail+1)); fi; }
jget() { node -e "const j=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'));let v=j;for(const k of JSON.parse(process.argv[2]))v=v==null?v:v[k];process.stdout.write(typeof v==='string'?v:JSON.stringify(v))" "$1" "$2"; }
fresh() { "$S/mk.sh" "$1" >/dev/null; cd "$S/$1" || exit 1; }
sync() { (cd Elementum_App && node tools/sync-md-to-station.mjs "$@"); }
fourclean() { (cd Elementum_App && node tools/build-data-var-map.mjs | grep -q 'wrote 0,' && node tools/build-template-twins.mjs >/dev/null && node tools/build-data-var-map.mjs | grep -q 'wrote 0,' && node tools/build-data-var-map.mjs --check >/dev/null && node tools/build-reading-content.mjs --check >/dev/null && node tools/sync-md-to-station.mjs --check >/dev/null) && [ -z "$(git status --porcelain)" ]; }
commit() { git add -A && git -c user.email=x@x -c user.name=x commit -qm "$1"; }

echo "== P0 a full round trip with no edits changes no byte"
fresh q0
sync > "$S/q0.log" 2>&1; ok "sync with no edits exits 0" "[ $? -eq 0 ]"
ok "no file of the copy changed (git status empty, every station JSON byte for byte)" '[ -z "$(git status --porcelain)" ]'
ok "every word of every twin read back and written in gives every station file byte for byte" "node $SC/roundtrip.mjs $S/q0"
ok "npm-check part: sync --check exits 0" "sync --check >/dev/null"

echo "== P1 an md edit reaches the JSON, the content file and the by_variable view, the old word in __ore"
fresh q1
python3 $SC/setcell.py $M/STEM/jia.md manifesto 'Upright, eager, forward · You are the Wood \| that rises `before` the path is clear.<br>第二行 甲木 \\ end' >/dev/null
python3 $SC/setcell.py $M/STEM/jia.md 'gifts[0].phrase' 'Quick to start, 甲' >/dev/null
python3 $SC/setcell.py $M/TEMPLATED/tpl_almanac.md 'units["GOD bijian · favours.day.Family.heavy"]' 'Asking for a hand\|carrying it alone, `now`' >/dev/null
# one twin saved with Windows line ends
python3 $SC/setcell.py $M/STEM/yi.md 'stem_keywords[0]' 'Supple 乙' >/dev/null; sed -i 's/$/\r/' $M/STEM/yi.md
cp $J/STEM/jia.json "$S/q1-jia-before.json"
sync > "$S/q1.log" 2>&1; ok "sync exits 0" "[ $? -eq 0 ]"
W1=$'Upright, eager, forward · You are the Wood | that rises `before` the path is clear.\n第二行 甲木 \\ end'
ok "JSON: manifesto holds the new word (pipe, backticks, Chinese, a line break, a backslash)" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"manifesto\"]")" == "$W1" ]'
ok "JSON: the list item gifts[0].phrase holds the new word" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"gifts\",0,\"phrase\"]")" == "Quick to start, 甲" ]'
ok "JSON: a TEMPLATED unit with a pipe holds the new word" '[ "$(jget $J/TEMPLATED/tpl_almanac.json "[\"candidates\",\"units\",\"GOD bijian · favours.day.Family.heavy\"]")" == "Asking for a hand|carrying it alone, \`now\`" ]'
ok "JSON: the md saved with CRLF synced (stem_keywords[0])" '[ "$(jget $J/STEM/yi.json "[\"candidates\",\"stem_keywords\",0]")" == "Supple 乙" ]'
ok "__ore: the old manifesto kept" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"__ore\",\"retired_$(date -u +%F)_md_edit\",\"manifesto\"]")" == "$(jget "$S/q1-jia-before.json" "[\"candidates\",\"manifesto\"]")" ]'
ok "__ore: the old list item kept" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"__ore\",\"retired_$(date -u +%F)_md_edit\",\"gifts[0].phrase\"]")" == "Quick to start" ]'
ok "\$provenance: a row for each word in jia.json" '[ "$(jget $J/STEM/jia.json "[\"\$provenance\"]" | grep -o "sync-md-to-station" | wc -l)" -eq 2 ]'
ok "obsolete.json: a retired_ore row for the STEM set" 'grep -q "\"id\": \"ore.STEM.retired_$(date -u +%F)_md_edit.in_candidates\"" Reading/Database/datamap/obsolete.json'
ok "only the edited keys, __ore and \$provenance changed in jia.json" '[ "$(git diff -U0 $J/STEM/jia.json | grep "^[-+] " | grep -v "retired_\|\"date\"\|\"field\"\|\"ruling\"\|\"md\"\|\"older_words_to\"\|^[-+] *[{}],\?$\|^[-+] *}\?,\?$" | grep -vc "manifesto\|phrase")" -eq 0 ]'
ok "content file: STEM.manifesto 甲 holds the new word" 'node -e "const c=require(\"./Elementum_App/src/content/reading-content.json\");const s=JSON.stringify(c.variables[\"STEM.manifesto\"]);process.exit(s.includes(\"第二行 甲木\")?0:1)"'
ok "by_variable view: manifesto.md shows the new word" 'grep -q "rises \`before\` the path is clear. 第二行" $V/manifesto.md'
ok "by_variable view: tpl_almanac.GOD.favours.md shows the new unit" 'grep -q "carrying it alone, \`now\`" $V/tpl_almanac.GOD.favours.md'
ok "the twin shows the word with its line break as <br> and the old word in Ore" 'grep -q "clear.<br>第二行 甲木 \\\\\\\\ end |" $M/STEM/jia.md && grep -q "retired_$(date -u +%F)_md_edit.manifesto" $M/STEM/jia.md'
commit synced
ok "after the sync the four map steps write nothing and every check passes" fourclean
python3 $SC/setcell.py $M/STEM/jia.md 'gifts[0].phrase' 'Quick to start again' >/dev/null
sync > "$S/q1b.log" 2>&1
ok "a second edit of the same key the same day keeps both old words (#2)" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"__ore\",\"retired_$(date -u +%F)_md_edit\",\"gifts[0].phrase #2\"]")" == "Quick to start, 甲" ]'
ok "obsolete row recounted: 4 units in 2 files of the STEM set (jia twice, yi once)" 'node -e "const o=require(\"./Reading/Database/datamap/obsolete.json\").obsolete.find(x=>x.id===\"ore.STEM.retired_$(date -u +%F)_md_edit.in_candidates\");process.exit(o&&o.units===4&&o.files===2?0:1)"'

echo "== P2 an edit in both md and JSON stops with the clash shown"
fresh q2
python3 $SC/setcell.py $M/STEM/jia.md inscription 'MD SIDE word' >/dev/null
sed -i "s|\"inscription\": \"You grow toward a light you can't prove yet, and never stop to rest under it.\"|\"inscription\": \"JSON SIDE word\"|" $J/STEM/jia.json
python3 $SC/setcell.py $M/STEM/yi.md manifesto 'Supple, persistent, resourceful · You are the Wood that gets there anyway, 乙.' >/dev/null
cp $J/STEM/jia.json "$S/q2-jia.json"
sync > "$S/q2.log" 2>&1; ok "sync exits 1" "[ $? -eq 1 ]"
ok "the clash is shown with both words" 'grep -q "the md:   \"MD SIDE word\"" "$S/q2.log" && grep -q "the JSON: \"JSON SIDE word\"" "$S/q2.log"'
ok "nothing written for that word: jia.json is as the hand edit left it" 'cmp -s "$S/q2-jia.json" $J/STEM/jia.json'
ok "the clean edit in another twin was written (yi.json)" '[ "$(jget $J/STEM/yi.json "[\"candidates\",\"manifesto\"]")" == "Supple, persistent, resourceful · You are the Wood that gets there anyway, 乙." ]'
ok "the md keeps the md word" 'grep -q "| \`inscription\` | MD SIDE word |" $M/STEM/jia.md'
ok "npm-check part fails and names the sync" '(cd Elementum_App && node tools/sync-md-to-station.mjs --check) | grep -q "Run node tools/sync-md-to-station.mjs"'
sync --keep md STEM/jia.md inscription > "$S/q2-keepmd.log" 2>&1; ok "--keep md settles it: exit 0" "[ $? -eq 0 ]"
ok "--keep md: the md word in the JSON, the JSON word in __ore" '[ "$(jget $J/STEM/jia.json "[\"candidates\",\"inscription\"]")" == "MD SIDE word" ] && [ "$(jget $J/STEM/jia.json "[\"candidates\",\"__ore\",\"retired_$(date -u +%F)_md_edit\",\"inscription\"]")" == "JSON SIDE word" ]'
commit keepmd
ok "after --keep md every check passes and the map steps write nothing" fourclean
python3 $SC/setcell.py $M/STEM/bing.md manifesto 'MD bing word' >/dev/null
sed -i 's|"manifesto": "Warm, open, bright · You are the Fire that gives light before anyone asks."|"manifesto": "JSON bing word"|' $J/STEM/bing.json
sync --keep json STEM/bing.md manifesto > "$S/q2-keepjson.log" 2>&1; ok "--keep json settles it: exit 0, the md shows the JSON word, the md word printed" '[ $? -eq 0 ] && grep -q "| \`manifesto\` | JSON bing word |" $M/STEM/bing.md && grep -q "The md word was \"MD bing word\"" "$S/q2-keepjson.log"'

echo "== P3 a twin run with an unsynced md edit stops"
fresh q3
python3 $SC/setcell.py $M/STEM/geng.md manifesto 'An unsynced word' >/dev/null
sha256sum $M/STEM/geng.md $V/manifesto.md > "$S/q3.sha"
(cd Elementum_App && node tools/build-template-twins.mjs) > "$S/q3.log" 2>&1; ok "twin tool exits 1" "[ $? -eq 1 ]"
ok "it names the twin, the key and both words, and says to run the sync" 'grep -q "by_axis/md/STEM/geng.md" "$S/q3.log" && grep -q "manifesto: the md has \"An unsynced word\"" "$S/q3.log" && grep -q "run node tools/sync-md-to-station.mjs" "$S/q3.log"'
ok "nothing was written: the twin and the by_variable page are unchanged, only the md edit differs from the copy" 'sha256sum -c --quiet "$S/q3.sha" && [ "$(git status --porcelain)" == " M $M/STEM/geng.md" ]'
(cd Elementum_App && node tools/build-data-var-map.mjs) > "$S/q3-map.log" 2>&1; ok "the map tool (step 1) leaves the twin alone" 'sha256sum -c --quiet "$S/q3.sha"'

echo "== P4 an edit of a read-only part is refused, the twin tool holds it, --restore keeps a copy and puts it back"
fresh q4
python3 - <<'PY'
import re
M='Reading/Database/templates/by_axis/md/'
def edit(f, fn):
    p=M+f; s=open(p,encoding='utf-8').read(); t=fn(s); assert t!=s, f; open(p,'w',encoding='utf-8').write(t)
edit('STEM/jia.md', lambda s: s.replace('| **canonical name** | The Oak |','| **canonical name** | The Great Oak |'))
edit('STEM/geng.md', lambda s: re.sub(r'(\n\| `retired[^|]*` \| )([^\n]*)', lambda m: m.group(1)+'OWNER TYPED IN ORE '+m.group(2), s, count=1))
edit('CONDITION/balanced.md', lambda s: s.replace('| `reading.grow` · read-only | (no words yet) |','| `reading.grow` · read-only | A new word typed into an empty slot |'))
edit('STEM/yi.md', lambda s: re.sub(r'\n\| `stem_keywords\[1\]` \| [^\n]*', '', s, count=1))
edit('STEM/ji.md', lambda s: s.replace('| `inscription` | ','| `inscription` | raw | pipe ',1))
edit('STEM/ren.md', lambda s: s.replace('| `manifesto` | ','| `manifesto_renamed` | ',1))
PY
python3 $SC/setcell.py $M/STEM/wu.md manifesto 'Steady, solid, unhurried · You are the Earth others use to find their footing, 戊.' >/dev/null
for f in jia geng yi ji ren; do cp $J/STEM/$f.json "$S/q4-$f.json"; done; cp $J/CONDITION/balanced.json "$S/q4-balanced.json"
sync > "$S/q4.log" 2>&1; ok "sync exits 1" "[ $? -eq 1 ]"
ok "it names all 6 twins and the changed lines" '[ "$(grep -c "^    by_axis/md/" "$S/q4.log")" -ge 6 ] && grep -q "line 11: | \*\*canonical name\*\* | The Great Oak |" "$S/q4.log" && grep -q "OWNER TYPED IN ORE" "$S/q4.log" && grep -q "missing: | \`stem_keywords\[1\]\` | (a word) |" "$S/q4.log" && grep -q "manifesto_renamed" "$S/q4.log"'
ok "nothing written from those twins" 'for f in jia geng yi ji ren; do cmp -s "$S/q4-$f.json" $J/STEM/$f.json || exit 1; done; cmp -s "$S/q4-balanced.json" $J/CONDITION/balanced.json'
ok "the clean edit in wu.md was written" 'grep -q "footing, 戊" $J/STEM/wu.json'
ok "the twin tool held them (the typed text is still in the md)" 'grep -q "OWNER TYPED IN ORE" $M/STEM/geng.md && grep -q "The Great Oak" $M/STEM/jia.md'
(cd Elementum_App && node tools/build-template-twins.mjs --restore) > "$S/q4-restore.log" 2>&1; ok "--restore exits 0" "[ $? -eq 0 ]"
ok "--restore kept a copy of each held twin under _archive/md_restored" '[ "$(find Reading/Database/_archive/md_restored -name "*.md" | wc -l)" -eq 6 ] && grep -rq "OWNER TYPED IN ORE" Reading/Database/_archive/md_restored'
ok "and wrote them again from the JSON" '! grep -q "OWNER TYPED IN ORE" $M/STEM/geng.md && grep -q "| \*\*canonical name\*\* | The Oak |" $M/STEM/jia.md'
rm -rf Reading/Database/_archive/md_restored; (cd Elementum_App && node tools/build-data-var-map.mjs >/dev/null && node tools/build-reading-content.mjs >/dev/null); commit restored
ok "after --restore every check passes and the map steps write nothing" fourclean

echo "== P5 with no sync base the sync writes nothing"
fresh q5
python3 $SC/setcell.py $M/STEM/jia.md manifesto 'X' >/dev/null; rm $M/_sync_base.json
sync > "$S/q5.log" 2>&1; ok "sync exits 1 and says to run the twin tool once" '[ $? -eq 1 ] && grep -q "is missing" "$S/q5.log" && [ -z "$(git status --porcelain $J)" ]'

(cd Elementum_App && node tools/build-template-twins.mjs) > "$S/q5-twin.log" 2>&1
ok "with no sync base the twin tool still holds a words table whose word differs from the JSON" '[ $? -eq 1 ] && grep -q "manifesto: the md has \"X\"" "$S/q5-twin.log" && grep -q "sync base" "$S/q5-twin.log"'

echo "== P6 an md edit and a JSON edit of two other words of the same twin both stand"
fresh q6
python3 $SC/setcell.py $M/STEM/xin.md manifesto 'Precise, polished, exacting · the owner edit in the md.' >/dev/null
python3 - <<'PY'
import json
p='Reading/Database/templates/by_axis/json/STEM/xin.json'; s=open(p,encoding='utf-8').read(); old=json.loads(s)['candidates']['inscription']
s=s.replace(json.dumps(old,ensure_ascii=False)[1:-1],'An agent edit in the JSON.',1); open(p,'w',encoding='utf-8').write(s)
PY
sync > "$S/q6.log" 2>&1; ok "sync exits 0" "[ $? -eq 0 ]"
ok "the md edit is in the JSON and the JSON edit is in the md" '[ "$(jget $J/STEM/xin.json "[\"candidates\",\"manifesto\"]")" == "Precise, polished, exacting · the owner edit in the md." ] && grep -q "| \`inscription\` | An agent edit in the JSON. |" $M/STEM/xin.md'
ok "only the md edit went to __ore (the JSON edit is not an md edit)" '[ "$(jget $J/STEM/xin.json "[\"candidates\",\"__ore\",\"retired_$(date -u +%F)_md_edit\"]")" == "{\"manifesto\":\"Precise, polished, exacting · You are the Metal that refines until nothing extra remains.\"}" ]'
ok "every check passes" '(cd Elementum_App && node tools/sync-md-to-station.mjs --check >/dev/null && node tools/build-reading-content.mjs --check >/dev/null)'

echo "== $pass passed, $fail failed"
