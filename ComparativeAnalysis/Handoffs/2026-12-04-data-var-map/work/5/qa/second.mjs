// Phase 5 buddy check, check 2: second blocks by reader, run and frame height. usage: node second.mjs <dir>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs'; import { oracle } from './oracle.mjs';
const dir = process.argv[2]; const src = loadSource(); const t = {}; const pairs = {};
const fam = (leaf) => (/^chapters$/.test(leaf) ? 'Life Chapters' : /^domain-/.test(leaf) ? 'a domain' : leaf === 'stars' ? 'Stars' : leaf === 'blueprint' ? 'Blueprint' : /^almanac-/.test(leaf) ? 'Almanac readers' : null);
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(dir, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) {
  const r = JSON.parse(l); const F = fam(r.fp.leaf || ''); if (!F) continue; const fin = r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j; const [c, tier, h] = r.run.split(':');
  const k = `${F} at ${h}`; const s = (t[k] ||= { stops: 0, runs: new Set(), with_two_blocks: 0, second_fields_shown: 0, second_fields_not_on_the_page: 0, no_page: 0 }); s.stops++; s.runs.add(`${c}:${tier}`);
  if (!fin.tabIds.length) s.no_page++;
  if (fin.second.length) { s.with_two_blocks++; const pk = fin.tabIds.join(' + '); pairs[`${pk} @${h}`] = (pairs[`${pk} @${h}`] || 0) + 1; for (const id of fin.second) { const only = fin.pages[id].only || []; s.second_fields_shown += only.length; for (const fi of only) if ((r.mine[id] || [])[fi] === 0) s.second_fields_not_on_the_page++; } }
}
for (const [k, s] of Object.entries(t).sort()) console.log(k.padEnd(26), `stops ${String(s.stops).padStart(4)}  runs ${[...s.runs].join(',').padEnd(40)} two blocks ${String(s.with_two_blocks).padStart(3)}  fields of second blocks shown ${String(s.second_fields_shown).padStart(3)}, of which not on the page ${s.second_fields_not_on_the_page}  no page ${s.no_page}`);
console.log('pairs met:'); for (const [k, v] of Object.entries(pairs).sort()) console.log('  ', v, k);
