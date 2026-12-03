// Life Chapters rewrite batch (2026-12-03): builds batch.json and batch-new-keys.json from the writer's source files
// (src-*.json: existing keys; new-*.json: new keys), reading every `old` from the live station now, and writes the gate
// overlays next to them (overlay.json, overlay-new.json, almanac-land.json). It edits no station, code or gate.
//   node batch-tools/build.mjs
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/'; const OUT = path.resolve(HERE, '..') + '/';
const ROOT = path.resolve(HERE, '../../../../..') + '/';
const FILE = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json';
const station = JSON.parse(fs.readFileSync(ROOT + FILE, 'utf8')).candidates.units;
export const kindOf = (k) => /· favours\./.test(k) ? 'favours' : /· chapter_domain\./.test(k) ? 'chapter_domain' : /· chapter_manual\./.test(k) ? 'manual' : /· chapter\./.test(k) ? 'chapter_energy'
  : /· decade\./.test(k) ? (/\.now$/.test(k) ? 'decade_now' : 'decade_energy') : /· year\./.test(k) ? 'year_energy' : /· land\.year\./.test(k) ? 'land' : /· ground\./.test(k) ? 'ground' : '?';
const SHARED = (k) => /· (year\.|land\.year\.)/.test(k);
const ORDER = ['action', 'body', 'expression', 'mind', 'order', 'shared'];
const batch = []; const fresh = []; const warn = [];
for (const kind of ['src', 'new']) for (const g of ORDER) {
  const f = `${HERE}${kind}-${g}.json`; if (!fs.existsSync(f)) continue; const src = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const [short, row] of Object.entries(src.units)) {
    const key = (src.prefix || '') + short; const [ruling, text, note, extra] = row; const old = station[key];
    if (kind === 'src') { if (old == null) { warn.push('not in the station: ' + key); continue; } if (old === text) { warn.push('unchanged, left out: ' + key); continue; }
      batch.push({ id: '', ruling, key, file: FILE, old, new: text, ...(note || SHARED(key) ? { note: [note, SHARED(key) && !/Almanac/.test(note || '') ? 'Shared with Your Almanac\'s Year page.' : ''].filter(Boolean).join(' ') } : {}) }); }
    else { if (old != null) { warn.push('a new key that is already in the station: ' + key); continue; }
      fresh.push({ id: '', ruling, key, file: FILE, old: '', new: text, note, ...(extra || {}) }); }
  }
}
batch.forEach((u, i) => { u.id = 'LC-R' + String(i + 1).padStart(3, '0'); }); fresh.forEach((u, i) => { u.id = 'LC-N' + String(i + 1).padStart(3, '0'); });
fs.writeFileSync(OUT + 'batch.json', JSON.stringify(batch, null, 1) + '\n'); fs.writeFileSync(OUT + 'batch-new-keys.json', JSON.stringify(fresh, null, 1) + '\n');
const units = (list) => ({ units: list.map((u) => ({ key: u.key, kind: kindOf(u.key), text: u.new })) });
fs.writeFileSync(HERE + 'base.json', JSON.stringify({ units: Object.entries(station).map(([key, text]) => ({ key, kind: kindOf(key), text })) }, null, 1));
fs.writeFileSync(HERE + 'overlay.json', JSON.stringify(units(batch), null, 1)); fs.writeFileSync(HERE + 'overlay-new.json', JSON.stringify(units(fresh), null, 1));
// the Almanac gate reads one file: every year landing as it would stand after the batch, the new landing keys included
const land = Object.fromEntries(Object.entries(station).filter(([k]) => /· land\.year\./.test(k))); for (const u of [...batch, ...fresh]) if (/· land\.year\./.test(u.key)) land[u.key] = u.new;
fs.writeFileSync(HERE + 'almanac-land.json', JSON.stringify({ units: Object.entries(land).map(([key, text]) => ({ key, kind: 'land', text })) }, null, 1));
const count = {}; for (const u of batch) for (const r of u.ruling.split(' + ')) count[r.replace(/ LC-m\d+/, '')] = (count[r.replace(/ LC-m\d+/, '')] || 0) + 1;
console.log(`batch.json ${batch.length} units, batch-new-keys.json ${fresh.length} units`); console.log(JSON.stringify(count)); if (warn.length) console.log(warn.join('\n'));
