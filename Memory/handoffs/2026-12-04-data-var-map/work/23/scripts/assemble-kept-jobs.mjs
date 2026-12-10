// The kept jobs of a capture of tools/qa-words-same.mjs (jobs/<case>__<tier>.json) put together as a capture of those
// tiers alone, with no browser: screens.json, meta.json, log.txt, and shots linked to the capture's own.
//   node assemble-kept-jobs.mjs <capture dir> <out dir> <case> <tier,tier>
import fs from 'node:fs'; import path from 'node:path';
const [src, out, c, tiersArg] = process.argv.slice(2); const tiers = tiersArg.split(',');
fs.mkdirSync(out, { recursive: true }); const screens = {}; const log = []; let timeouts = 0;
for (const t of tiers) { const j = JSON.parse(fs.readFileSync(path.join(src, 'jobs', `${c}__${t}.json`), 'utf8')); Object.assign(screens, j.screens); log.push(...j.log); timeouts += j.timeouts || 0; }
const routes = [...new Set(Object.keys(screens).map((k) => k.split('|')[2]))];
fs.writeFileSync(path.join(out, 'screens.json'), JSON.stringify(Object.fromEntries(Object.keys(screens).sort().map((k) => [k, screens[k]]))) + '\n');
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ tool: 'tools/qa-words-same.mjs', assembled_from: path.resolve(src), label: `kept jobs of ${path.basename(src)}: ${c} ${tiers.join(', ')}`, cases: [c], tiers, routes, depth: 1, deep: ['c08', 'c13', 'nohour', 'y丁未'], max_states: 120, screens: Object.keys(screens).length, waits_ran_out: timeouts }, null, 1) + '\n');
fs.writeFileSync(path.join(out, 'log.txt'), log.join('\n') + '\n');
try { fs.symlinkSync(path.resolve(src, 'shots'), path.join(out, 'shots')); } catch { /* there already */ }
console.log(`${out}: ${Object.keys(screens).length} screens of ${c} ${tiers.join(', ')}, ${routes.length} routes, ${timeouts} waits ran out, ${log.length} notes`);
