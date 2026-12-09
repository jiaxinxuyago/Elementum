// assemble.mjs <dir with jobs/ and shots/> <out dir> <a meta.json of the same tool and scope> <tier,tier> <label> [<dist the jobs were walked on>]
// Makes the screens.json and meta.json the tool's own read-back would write for the kept jobs of the tiers named,
// without starting a browser (the read-back starts one and so must wait for a slot). screens.json: the screens of the
// jobs, keys sorted. meta.json: the given meta with its tiers, label and screen count set. The screenshots are linked.
import fs from 'node:fs'; import path from 'node:path';
const [from, out, metaFile, tiersArg, label, dist] = process.argv.slice(2); const tiers = tiersArg.split(',');
fs.mkdirSync(out, { recursive: true }); const sc = {};
for (const t of tiers) Object.assign(sc, JSON.parse(fs.readFileSync(path.join(from, 'jobs', `c08__${t}.json`), 'utf8')).screens);
fs.writeFileSync(path.join(out, 'screens.json'), JSON.stringify(Object.fromEntries(Object.keys(sc).sort().map((k) => [k, sc[k]])), null, 0) + '\n');
const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ ...meta, tiers, label, dist: dist || meta.dist, screens: Object.keys(sc).length, assembled_by: 'work/28/G1/scripts/assemble.mjs, from kept jobs, no browser' }, null, 1) + '\n');
try { fs.symlinkSync(path.join(path.resolve(from), 'shots'), path.join(out, 'shots')); } catch { /* already linked */ }
console.log(`${out}: ${Object.keys(sc).length} screens of the tiers ${tiers.join(', ')}`);
