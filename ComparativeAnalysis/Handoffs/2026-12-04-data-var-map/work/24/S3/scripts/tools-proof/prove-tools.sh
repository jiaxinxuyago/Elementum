#!/bin/bash
# B26 S3: every mode of the tools that write tpl_stars.json or tpl_domains.json (or sit beside them) against the S3 keys.
# bash prove-tools.sh <scratch worktree at the S3 commit> <the tool file to test (the mended build-stars-content.mjs)>
# Each mode runs on a clean tree (git checkout + clean), then the station files are compared with the commit's.
X=$1; TOOL=$2; P=$(cd "$(dirname "$0")" && pwd)
D=Reading/Database/templates/by_axis/json/TEMPLATED
OWN_STARS=units,__ore
clean() { git -C $X checkout -q -- . && git -C $X clean -qfd -- Reading Elementum_App/src && cp $TOOL $X/Elementum_App/tools/build-stars-content.mjs; }
same() { # file label: the whole file byte for byte against the commit
  if git -C $X diff --quiet -- "$1"; then echo "  $2: byte for byte the same"; else echo "  $2: CHANGED"; git -C $X diff --stat -- "$1" | tail -1; fi; }
keys() { # file owned label: the keys the tool does not own, as text, against the commit
  node $P/keys.mjs $X/$1 $2 > /tmp/s3k_now; git -C $X show HEAD:$1 > /tmp/s3k_head.json; node $P/keys.mjs /tmp/s3k_head.json $2 > /tmp/s3k_was
  if cmp -s /tmp/s3k_now /tmp/s3k_was; then echo "  $3: the keys it does not own, byte for byte the same, in their place ($(grep -c '"' /tmp/s3k_now) lines)"; else echo "  $3: KEYS NOT OWNED DIFFER"; diff /tmp/s3k_was /tmp/s3k_now | head -5; fi; }
cd $X/Elementum_App
H=$(mktemp -d); node $P/make-handoff.mjs $X $H/stars >/dev/null
echo "== build-stars-content.mjs (default: write depthStars.js)"; clean; node tools/build-stars-content.mjs | tail -1; same $D/tpl_stars.json tpl_stars.json; same $D/tpl_domains.json tpl_domains.json; same src/content/depthStars.js depthStars.js
echo "== build-stars-content.mjs --check"; clean; node tools/build-stars-content.mjs --check | tail -1; same $D/tpl_stars.json tpl_stars.json
echo "== build-stars-content.mjs --adopt (a handoff of the station's own 287 units)"; clean; node tools/build-stars-content.mjs --adopt $H/stars | tail -2; keys $D/tpl_stars.json $OWN_STARS tpl_stars.json
python3 - "$X" <<'PY'
import json, subprocess, sys
x = sys.argv[1]; f = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json'
a = json.loads(subprocess.check_output(['git', '-C', x, 'show', 'HEAD:' + f])); b = json.load(open(f'{x}/{f}'))
diff = [k for k in set(a) | set(b) if a.get(k) != b.get(k)]
print('  top-level fields that changed:', sorted(diff), '| units equal:', a['candidates']['units'] == b['candidates']['units'], '| __ore equal:', a['candidates']['__ore'] == b['candidates']['__ore'], '| provenance rows added:', len(b['$provenance']) - len(a['$provenance']), '| sources[1] now:', b['sources'][1][-60:])
PY
same $D/tpl_domains.json tpl_domains.json
echo "== build-domains-content.mjs (default: write domains.js)"; clean; node tools/build-domains-content.mjs | tail -1; same $D/tpl_domains.json tpl_domains.json; same $D/tpl_stars.json tpl_stars.json; same src/content/domains.js domains.js
echo "== build-domains-content.mjs --check"; clean; node tools/build-domains-content.mjs --check | tail -1; same $D/tpl_domains.json tpl_domains.json
echo "== build-year-content.mjs (default: write year.js)"; clean; node tools/build-year-content.mjs | tail -1; same $D/tpl_domains.json tpl_domains.json; same $D/tpl_stars.json tpl_stars.json; same $D/tpl_year.json tpl_year.json
echo "== build-year-content.mjs --check"; clean; node tools/build-year-content.mjs --check | tail -1; same $D/tpl_domains.json tpl_domains.json; same $D/tpl_stars.json tpl_stars.json
echo "== build-year-content.mjs --gate"; clean; node tools/build-year-content.mjs --gate $P/../gate-lock.json | tail -1; same $D/tpl_domains.json tpl_domains.json; same $D/tpl_stars.json tpl_stars.json
echo "== build-year-content.mjs --adopt (the year batch files; a probe key planted beside units in tpl_year)"; clean
node -e "const fs=require('fs');const f='$X/$D/tpl_year.json';const d=JSON.parse(fs.readFileSync(f,'utf8'));d.candidates.s3_probe='probe';fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')"
node tools/build-year-content.mjs --adopt | tail -1; node -e "const d=require('$X/$D/tpl_year.json');console.log('  tpl_year.json probe key kept:', d.candidates.s3_probe==='probe')"
same $D/tpl_domains.json tpl_domains.json; same $D/tpl_stars.json tpl_stars.json
echo "== sync-md-to-station.mjs --dry, then sync (an edit of frames.read in the tpl_domains md twin)"; clean
MD=$X/Reading/Database/templates/by_axis/md/TEMPLATED/tpl_domains.md
grep -c '| `frames.read` | Read {domain} |' $MD | sed 's/^/  rows found in the twin: /'
sed -i 's/| `frames.read` | Read {domain} |/| `frames.read` | Read {domain} now |/' $MD
node tools/sync-md-to-station.mjs --dry 2>&1 | grep -i "frames.read\|would" | head -3; same $D/tpl_domains.json "tpl_domains.json after --dry"
node tools/sync-md-to-station.mjs > /tmp/s3sync.txt 2>&1; echo "  sync exit $?"
node -e "
const d=require('$X/$D/tpl_domains.json'); const h=JSON.parse(require('child_process').execSync('git -C $X show HEAD:$D/tpl_domains.json'));
const c=d.candidates, o=h.candidates; const mine=['claim','domain_intro','seat_head','seat_meta','gap_label','period_label','notes','frames'];
console.log('  frames.read now:', JSON.stringify(c.frames.read), '| old word in __ore:', JSON.stringify(Object.values(c.__ore).find(s=>s && s['frames.read'])?.['frames.read'] ?? Object.entries(c.__ore).filter(([k])=>/md_edit/.test(k)).map(([,v])=>v)));
const f2={...c.frames}; f2.read=o.frames.read;
console.log('  the other S3 keys unchanged:', mine.every(k=>JSON.stringify(k==='frames'?f2:c[k])===JSON.stringify(o[k])), '| candidates order kept:', JSON.stringify(Object.keys(c).filter(k=>!/__ore/.test(k)))===JSON.stringify(Object.keys(o).filter(k=>!/__ore/.test(k))));
"
same $D/tpl_stars.json tpl_stars.json
clean; echo "== clean"
