// Lands the Domains humanized-language batch (owner H1 A, H2 A; the Domains rules DOM-H1–H5 as ruled on the sample page)
// through the station. Run from the repo root: node ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/land.mjs [--dry]
// It refuses unless gate.mjs passes with --complete over every out-*.json here. Each line: the station field is replaced, the
// old text goes to candidates.__ore.retired_2026-11-29_humanized under the same path, one $provenance row per field, and the
// seat fields are mirrored in src/content/positions.js (the transcription, checked by export-reading-templates.mjs --check).
// The sample lines the owner saw (`fixed` on the worklists) land exactly as shown.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ROOT = path.resolve(HERE, '../../../../..') + '/';
const ST = ROOT + 'Reading/Database/templates/by_axis/json/';
const JS = ROOT + 'Elementum_App/src/content/positions.js';
const ORE = 'retired_2026-11-29_humanized';
const RULING = 'owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged';
const dry = process.argv.includes('--dry');
const outs = fs.readdirSync(HERE).filter((f) => /^out-.+\.json$/.test(f)).map((f) => HERE + f);
try { execFileSync('node', [HERE + 'gate.mjs', '--complete', ...outs], { stdio: 'inherit' }); } catch { console.error('\nThe gate did not pass; nothing landed.'); process.exit(1); }
const curl = (t) => t.trim().replace(/(\w)'(\w)/g, '$1’$2').replace(/(s)'(\s|[.,!?]|$)/g, '$1’$2');
const WL = {}; for (const f of fs.readdirSync(HERE).filter((x) => /^w-.+\.json$/.test(x))) for (const l of JSON.parse(fs.readFileSync(HERE + f, 'utf8')).lines) WL[l.key] = l;
const text = {}; for (const l of Object.values(WL)) if (l.fixed) text[l.key] = curl(l.fixed);
for (const f of outs) for (const u of JSON.parse(fs.readFileSync(f, 'utf8')).units) text[u.key] ??= curl(u.text);
const files = {}; let js = fs.readFileSync(JS, 'utf8'); let n = 0, jsn = 0;
const load = (rel) => (files[rel] ??= JSON.parse(fs.readFileSync(ST + rel, 'utf8')));
for (const [key, l] of Object.entries(WL)) {
  const now = text[key]; if (!now) throw new Error(`${key}: no text`);
  let rel, c, holder, last, orePath;
  const pm = key.match(/^POSITION (\w+) · ([\w.]+)$/), sm = key.match(/^SEASON [\w.]+ · reading$/);
  if (pm) {
    rel = `POSITION/${pm[1]}.json`; c = load(rel).candidates; const ks = pm[2].split('.');
    holder = c; for (const k of ks.slice(0, -1)) holder = holder[k]; last = ks.at(-1); orePath = pm[2];
  } else if (sm) { rel = 'TEMPLATED/tpl_depth.json'; c = load(rel).candidates; holder = c.units; last = key; orePath = `units.${key}`; }
  else throw new Error(`${key}: unknown key form`);
  const old = holder[last];
  if (old !== l.now) throw new Error(`${key}: the station changed since the worklist was cut`);
  if (/[\\'\n]/.test(now)) throw new Error(`${key}: a backslash, straight apostrophe or newline would break positions.js`);
  holder[last] = now; ((c.__ore ??= {})[ORE] ??= {})[orePath] = old;
  (load(rel).$provenance ??= []).push({ field: orePath, adopted_from: 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/', date: '2026-11-29', ruling: RULING });
  n++;
  if (pm) { if (js.split(old).length !== 2) throw new Error(`${key}: positions.js holds the old text ${js.split(old).length - 1} times`); js = js.replace(old, () => now); jsn++; }
}
// H6: the 16 lines of the rest of Domains and the Blueprint that truly fail on a second read (h6.json; gated with the
// rulings gate over the whole Domains + Blueprint corpus). Station only: none of them is transcribed in positions.js.
const H6_RULING = 'owner H6 A (2026-11-29, the Domains sample): rewrite only the lines that truly fail on a second read';
let h6n = 0;
for (const l of JSON.parse(fs.readFileSync(HERE + 'h6.json', 'utf8')).lines) {
  const c = load(l.file).candidates; let holder = c, last;
  if (l.path.startsWith('units.')) { holder = c.units; last = l.path.slice(6); }
  else { const ks = l.path.split('.'); for (const k of ks.slice(0, -1)) holder = holder[k]; last = ks.at(-1); }
  if (holder[last] !== l.before) throw new Error(`${l.key}: the station changed since h6.json was cut`);
  holder[last] = l.after; ((c.__ore ??= {})[ORE] ??= {})[l.path] = l.before;
  (load(l.file).$provenance ??= []).push({ field: l.path, adopted_from: 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/h6.json', date: '2026-11-29', ruling: `${H6_RULING} (${l.why})` });
  h6n++;
}
console.log(`${n} batch fields and ${h6n} H6 fields in ${Object.keys(files).length} station files; ${jsn} positions.js fields${dry ? ' (dry run, nothing written)' : ''}.`);
if (!dry) {
  for (const [rel, st] of Object.entries(files)) fs.writeFileSync(ST + rel, JSON.stringify(st, null, 2) + '\n');
  fs.writeFileSync(JS, js);
  console.log('Next (Elementum_App/): node tools/build-depth-content.mjs · node tools/build-domains-content.mjs · node tools/build-template-twins.mjs · node tools/export-reading-templates.mjs --check · node tools/voice-audit.mjs · npm run check · npm run build · node tools/qa-reading-coverage.mjs');
}
