#!/bin/bash
# G6: the adopt paths of the four tools moved to tools/obsolete write the same station as the tools before the move.
# Two sandboxes, old (the tools at b3de6e95 in tools/) and new (the tools of the worktree in tools/obsolete/), each with
# a copy of the four TEMPLATED station files, the modules the old stars tool reads, and the same made-up handoff
# folders (a gate that passes, units that replace one station text and add one key). Never touches the repo.
WT=$1; SB=$2; rm -rf "$SB"; set -e
for side in old new; do
  R=$SB/$side; mkdir -p $R/Elementum_App/tools/obsolete $R/Elementum_App/src/content $R/Reading/Database/templates/by_axis/json/TEMPLATED $R/ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template
  for f in tpl_almanac tpl_depth tpl_stars tpl_chapters; do git -C $WT show b3de6e95:Reading/Database/templates/by_axis/json/TEMPLATED/$f.json > $R/Reading/Database/templates/by_axis/json/TEMPLATED/$f.json; done
  for m in depth depthStars almanac depthChaptersEnergy; do git -C $WT show b3de6e95:Elementum_App/src/content/$m.js > $R/Elementum_App/src/content/$m.js; done
  echo 'process.exit(0)' > $R/Elementum_App/tools/build-push-copy.mjs
  for t in almanac depth stars chapters; do
    if [ $side = old ]; then git -C $WT show b3de6e95:Elementum_App/tools/build-$t-content.mjs > $R/Elementum_App/tools/build-$t-content.mjs
    else cp $WT/Elementum_App/tools/obsolete/build-$t-content.mjs $R/Elementum_App/tools/obsolete/build-$t-content.mjs; fi
  done
done
node - "$SB" <<'JS'
const fs = require('fs'); const path = require('path'); const SB = process.argv[2];
for (const side of ['old', 'new']) {
  const R = path.join(SB, side); const st = (f) => JSON.parse(fs.readFileSync(path.join(R, 'Reading/Database/templates/by_axis/json/TEMPLATED', f + '.json'), 'utf8')).candidates.units;
  const mk = (dir, files) => { fs.mkdirSync(path.join(R, dir), { recursive: true }); fs.writeFileSync(path.join(R, dir, 'gate.mjs'), 'process.exit(0)\n'); for (const [f, units] of Object.entries(files)) fs.writeFileSync(path.join(R, dir, f), JSON.stringify({ units }, null, 1)); };
  const two = (u, extra) => { const ks = Object.keys(u).slice(0, 3); return [{ key: ks[0], text: 'SANDBOX replaced ' + ks[0] }, { key: ks[1], text: u[ks[1]] }, { key: extra, text: 'SANDBOX new unit' }]; };
  // almanac: the handoff replaces the station's units whole (template.json and out-1.json)
  const a = st('tpl_almanac'); const ak = Object.keys(a);
  mk('ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template', { 'template.json': ak.slice(0, 200).map((k, i) => ({ key: k, text: i === 0 ? 'SANDBOX replaced' : a[k] })), 'out-1.json': [...ak.slice(200, 380).map((k) => ({ key: k, text: a[k] })), { key: 'TEMPLATED tpl_almanac · echo.sandbox', text: 'SANDBOX new unit' }] });
  mk('handoff/depth', { 'approved.json': two(st('tpl_depth'), 'TEMPLATED tpl_depth · seen.sandbox') });
  const s = st('tpl_stars'); const sk = Object.keys(s);
  mk('handoff/stars', { 'approved.json': sk.slice(0, 250).map((k, i) => ({ key: k, text: i === 0 ? 'SANDBOX replaced' : s[k] })), 'kept.json': sk.slice(250, 280).map((k) => ({ key: k, text: s[k] })), 'out-1.json': [{ key: 'STAR sandbox · line', text: 'SANDBOX new unit' }] });
  const c = st('tpl_chapters'); const ck = Object.keys(c);
  mk('handoff/chapters', { 'approved.json': ck.slice(0, 600).map((k, i) => ({ key: k, text: i === 0 ? 'SANDBOX replaced' : c[k] })), 'out-1.json': [{ key: 'ENERGY body · chapter_manual.sandbox', text: 'SANDBOX new unit' }] });
  mk('handoff/polish', { 'base.json': ck.slice(0, 40).map((k) => ({ key: k, kind: 'x', text: c[k] })), 'out-1.json': [{ key: ck[1], kind: 'x', text: 'SANDBOX polished' }] });
  fs.writeFileSync(path.join(R, 'fixes.json'), JSON.stringify([{ key: ck[2], text: 'SANDBOX fixed', id: 'F-1' }]));
  fs.mkdirSync(path.join(R, 'handoff/fix'), { recursive: true }); fs.writeFileSync(path.join(R, 'handoff/fix/gate.mjs'), 'process.exit(0)\n'); fs.writeFileSync(path.join(R, 'handoff/fix/approved.json'), JSON.stringify({ units: ck.slice(0, 600).map((k) => ({ key: k, text: c[k] })) }, null, 1));
}
JS
run() { local side=$1; shift; local tool=$1; shift; local R=$SB/$side; local p=$R/Elementum_App/tools/build-$tool-content.mjs; [ $side = new ] && p=$R/Elementum_App/tools/obsolete/build-$tool-content.mjs
  (cd $R/Elementum_App && node $p "$@" > $SB/$side.$tool.$(echo "$@" | tr ' /' '__').log 2>&1; echo "$side $tool $* exit $?" >> $SB/exits.txt) || true; }
for side in old new; do R=$SB/$side
  run $side almanac --adopt
  run $side depth --adopt $R/handoff/depth
  run $side stars --adopt $R/handoff/stars
  run $side chapters --adopt $R/handoff/chapters
  run $side chapters --polish $R/handoff/polish --retire "$(node -e "console.log(Object.keys(require('$R/handoff/polish/base.json').units)[5] || '')" 2>/dev/null)"
  run $side chapters --fix $R/fixes.json $R/handoff/fix
done
for f in tpl_almanac tpl_depth tpl_stars tpl_chapters; do
  a=$SB/old/Reading/Database/templates/by_axis/json/TEMPLATED/$f.json; b=$SB/new/Reading/Database/templates/by_axis/json/TEMPLATED/$f.json
  o=$(git -C $WT show b3de6e95:Reading/Database/templates/by_axis/json/TEMPLATED/$f.json | sha1sum | cut -c1-8)
  echo "$f: station before $o, old tool $(sha1sum < $a | cut -c1-8), new tool $(sha1sum < $b | cut -c1-8), $(cmp -s $a $b && echo SAME || echo DIFFER)"
done
