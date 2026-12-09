// ===================================================================
// ELEMENTUM · the lock base of a word the app still shows from code (B26, the round 2 check's should fix 1)
// ===================================================================
// A variable B26 moved from code to the station is locked while its record lists, under source.also, code files the
// app still reads (shownFromCode in load.mjs). The md twin shows its words read-only. This module closes the JSON side:
// the record holds `lock_base`, a hash of each word as it was moved, by station file and key
// ("FAMILY/core.json · fn_word": "<12 hex>"). A locked word in the station that is not its lock base (a hand edit of
// the JSON, a key renamed or removed, a key with no base) is drift:
//   build-reading-content.mjs   refuses to build, so the content file keeps the words the app shows (and --check fails)
//   sync-md-to-station.mjs      --check fails (it is in npm run check), and the sync stops at the content step
// Each is named with the word, its variable and the code file that still shows it. The base goes with the lock: when a
// screen batch takes the code places out of source.also it takes lock_base out too (load.mjs fails otherwise).
//
//   node tools/datamap/lockBase.mjs --write <variable id> ...   records the base of each named locked variable from the
//                                                               station of today. It never writes over a base that
//                                                               differs: such a word is named and nothing is written.
//   node tools/datamap/lockBase.mjs --check                      the drift, exit 1 on any
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadMap, MapError, TEXT_TYPES, shownFromCode, REPO_ROOT } from './load.mjs';
import { buildTemplates, TemplateError } from './templates.mjs';

const AXIS_JSON = 'Reading/Database/templates/by_axis/json/';
export const lockAddress = (file, key) => `${String(file).replace(AXIS_JSON, '')} · ${String(key).replace(/^candidates\.?/, '')}`;
export const lockHash = (w) => crypto.createHash('sha256').update(String(w)).digest('hex').slice(0, 12);
const stepsOf = (key) => [...String(key).replace(/^candidates/, '').matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));

// The locked words of today: [{ variable, address, file, key, word, shown, base }] for every pointer slot of a locked
// text variable, and the base addresses no slot reaches any more.
export function lockedWords(map, files, root = REPO_ROOT) {
  const record = new Map(map.variables.map((v) => [v.id, v]));
  const docs = new Map();
  const read = (file, key) => {
    if (!docs.has(file)) { try { docs.set(file, JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))); } catch { docs.set(file, null); } }
    let at = docs.get(file) && docs.get(file).candidates;
    for (const x of stepsOf(key)) at = at == null ? at : at[x];
    return typeof at === 'string' ? at : null;
  };
  const words = []; const gone = [];
  for (const f of files) {
    const v = record.get(f.variable);
    const shown = shownFromCode(v);
    if (!shown.length || !TEXT_TYPES.includes(f.type)) continue;
    const base = v.lock_base || {};
    const seen = new Set();
    for (const s of JSON.parse(f.content).slots || []) {
      if (s.state !== 'pointer' || !s.at || s.at.kind !== 'station' || typeof s.at.key !== 'string') continue;
      const address = lockAddress(s.at.file, s.at.key);
      seen.add(address);
      words.push({ variable: v.id, address, file: s.at.file, key: s.at.key, word: read(s.at.file, s.at.key), shown, base: base[address] });
    }
    for (const a of Object.keys(base)) if (!seen.has(a)) gone.push({ variable: v.id, address: a, shown });
  }
  return { words, gone };
}
// The drift: [{ variable, address, word, shown, why }]
export function lockDrift(map, files, root = REPO_ROOT) {
  const { words, gone } = lockedWords(map, files, root);
  const out = [];
  for (const w of words) {
    if (w.base === undefined) out.push({ ...w, why: 'has no lock base: the record does not say what was moved' });
    else if (w.word === null || lockHash(w.word) !== w.base) out.push({ ...w, why: 'is not the word that was moved from code' });
  }
  for (const g of gone) out.push({ ...g, word: null, why: 'is in the lock base, and no slot of the map reaches it now (the key was renamed or removed)' });
  return out;
}
export const driftLine = (d) => `  ${d.address} (${d.variable}): the station word${d.word === null ? '' : ` "${d.word.length > 70 ? `${d.word.slice(0, 70)}…` : d.word}"`} ${d.why}. The app still shows this word from ${d.shown.join(', ')}. Put the word back as it was moved. It can change once its screen reads the content file (its B26 batch takes the code place out of source.also, and lock_base with it).`;
export const DRIFT_HEAD = (n) => `✗ ${n} locked ${n === 1 ? 'word' : 'words'} in the station ${n === 1 ? 'is' : 'are'} not as moved from code (B26 lock). The app still shows the code's words, so the content file keeps them as they were:`;

// ---- run alone
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let map;
  try { map = loadMap(); } catch (e) { if (e instanceof MapError) { console.log(e.message); process.exit(1); } throw e; }
  let files;
  try { ({ files } = buildTemplates(map, { root: REPO_ROOT })); } catch (e) { if (e instanceof TemplateError) { console.log(`✗ lockBase: ${e.message}`); process.exit(1); } throw e; }
  if (args[0] === '--write') {
    const ids = args.slice(1);
    const VARS = path.join(REPO_ROOT, 'Reading/Database/datamap/variables.json');
    const text = fs.readFileSync(VARS, 'utf8');
    const doc = JSON.parse(text);
    if (JSON.stringify(doc, null, 2) + '\n' !== text) { console.log('✗ variables.json is not in the layout this tool writes back. Nothing written.'); process.exit(1); }
    const { words } = lockedWords(map, files);
    const bad = [];
    let n = 0;
    for (const id of ids) {
      const v = doc.variables.find((x) => x.id === id);
      const mine = words.filter((w) => w.variable === id);
      if (!v || !mine.length) { bad.push(`  ${id}: not a locked variable with words in the station`); continue; }
      const base = { ...(v.lock_base || {}) };
      for (const w of mine) {
        if (w.word === null) { bad.push(`  ${w.address} (${id}): no word in the station`); continue; }
        const h = lockHash(w.word);
        if (base[w.address] && base[w.address] !== h) { bad.push(`  ${w.address} (${id}): the base holds another word. A base is never written over`); continue; }
        base[w.address] = h;
      }
      v.lock_base = Object.fromEntries(Object.keys(base).sort().map((k) => [k, base[k]]));
      n += mine.length;
    }
    if (bad.length) { console.log('✗ nothing written:'); for (const b of bad) console.log(b); process.exit(1); }
    fs.writeFileSync(VARS, JSON.stringify(doc, null, 2) + '\n');
    console.log(`lock base written: ${n} words of ${ids.length} variables`);
  } else {
    const d = lockDrift(map, files);
    if (!d.length) { console.log(`Every locked word is as moved from code (${lockedWords(map, files).words.length} words).`); process.exit(0); }
    console.log(DRIFT_HEAD(d.length)); for (const x of d) console.log(driftLine(x)); process.exit(1);
  }
}
