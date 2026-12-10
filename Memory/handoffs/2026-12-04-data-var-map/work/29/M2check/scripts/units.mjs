// print the units of the given variables (flattened) from a tree's content files: node units.mjs <App dir> var...
import fs from 'node:fs';
const [dir, ...vars] = process.argv.slice(2);
const live = JSON.parse(fs.readFileSync(dir + '/src/content/reading-content.json'));
let dev = {}; try { dev = JSON.parse(fs.readFileSync(dir + '/src/content/reading-content.dev.json')); } catch {}
const flat = (o, p, out) => { if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) flat(v, p ? p + ' > ' + k : k, out); } else out.push([p, o]); return out; };
for (const v of vars) {
  for (const [nm, src] of [['live', live.variables], ['dev', dev.variables || {}]]) {
    if (!src[v]) continue;
    for (const [p, t] of flat(src[v], '', [])) console.log(`${nm} | ${v} | ${p} | ${JSON.stringify(t)}`);
  }
}
