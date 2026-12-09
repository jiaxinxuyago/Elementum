// ===================================================================
// The reading words a live build ships, held against main's live build (the director, 9 December 2026)
// ===================================================================
// The owner's rule: elementum.life stays the older version for everything. A wave that moves words into the content
// file must not make a word fetchable from the live site that main's live site does not hold (wave 1 shipped the
// year reading's 1,225 units that way: work/28/W1check/CHECK.md S2).
//
// What it does. It takes every unit of the content files of a tree (src/content/reading-content*.json: the whole
// file, its parts, the early slice). A unit SHIPS in the tree's live dist when the dist holds the unit's file (known
// by the file's mark, or its digest where it has no mark), or holds the unit's own words (a unit of 40 letters or more). Each unit that ships is then looked for
// in main's live dist. Words are held by their letters and digits alone, so the quotes and escapes of a bundle do
// not hide them. A line with fill-ins ({element}) is held by its typed parts, since main typed it as a template.
// A unit of fewer than 4 letters cannot be told and is counted apart.
// A unit that main's code builds from smaller pieces (`${godHz}在${slot.zh}`) is in no dist as typed. It passes only
// through live-words-explained.json beside this script: the list names the variable and its forms, main's file and
// line, and the strings of that line that main's live dist must hold. A unit neither found nor named there fails.
//
//   node live-words-in-main.mjs --tree <the tree's Elementum_App> --dist <its live dist> --main <main's live dist> [--list <n>|all] [--explained <json>]
// Exit 1 when a unit ships that main's live dist does not hold.
// Run it again after every wave, on the stack's live dist against main's (scratchpad/L0b/dist_m2_live today).
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';

const arg = (k, d = null) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const TREE = arg('tree'); const DIST = arg('dist'); const MAIN = arg('main'); const LIST = arg('list', '40');
if (!TREE || !DIST || !MAIN) { console.log('usage: node live-words-in-main.mjs --tree <Elementum_App> --dist <live dist> --main <main\'s live dist> [--list <n>|all]'); process.exit(2); }

// the letters and digits of a text. A bundle writes a line break as \n and may write a character as \uXXXX.
const unescape = (s) => s.replace(/\\u\{([0-9a-fA-F]+)\}/g, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\x([0-9a-fA-F]{2})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\[ntr]/g, ' ');
const letters = (s) => s.normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '');
const jsOf = (dir) => { const out = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.(js|mjs|html|json|webmanifest)$/.test(e.name)) out.push(f); } }; walk(dir); return out; };
const textOf = (dir) => { const files = jsOf(dir); const raw = files.map((f) => fs.readFileSync(f, 'utf8')); return { files: files.length, raw: raw.join('\n'), letters: raw.map((t) => letters(unescape(t))).join('|') }; };
const dist = textOf(DIST); const main = textOf(MAIN);

// the content files of the tree
const dir = path.join(TREE, 'src', 'content');
const files = fs.readdirSync(dir).filter((f) => /^reading-content(\.[\w-]+)?\.json$/.test(f)).sort();
function* unitsOf(variables) { for (const [id, signs] of Object.entries(variables || {})) for (const [g, members] of Object.entries(signs)) for (const [m, forms] of Object.entries(members)) for (const [f, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) yield [`${id} > ${g === '-' ? '' : `sign ${g} > `}${m} > ${f} > ${a}`, w, id]; }
const seen = new Map();   // address -> { words, file, shipsBy }
const perFile = [];
for (const f of files) {
  const c = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); if (!c || !c.variables) continue;
  // a part carries a mark only it holds (the main file names each part's digest, so a part's digest is in every dist)
  const digest = String(c.digest || '').replace(/^sha256:/, ''); const token = c.mark || digest; const inDist = Boolean(token) && dist.raw.includes(token);
  let n = 0; let ships = 0;
  for (const [addr, w, id] of unitsOf(c.variables)) {
    n++;
    const L = letters(w); const own = L.length >= 40 && dist.letters.includes(L);
    if (inDist || own) { ships++; if (!seen.has(addr)) seen.set(addr, { words: w, id, file: f, by: inDist ? 'its file is in the dist' : 'its own words are in the dist' }); }
  }
  perFile.push(`  ${f}: ${n} units${c.part ? `, part "${c.part}"${c.dev_only ? ' (dev only)' : ''}` : ''}, digest ${digest.slice(0, 12) || 'none'} ${inDist ? 'IN the live dist' : 'not in the live dist'}, ${ships} of its units ship`);
}
console.log(`tree ${TREE}\nlive dist ${DIST} (${dist.files} files read)\nmain's live dist ${MAIN} (${main.files} files read)`);
for (const l of perFile) console.log(l);

// each unit that ships, looked for in main's live dist
const EXPLAINED = (() => { const p = arg('explained', path.join(path.dirname(new URL(import.meta.url).pathname), 'live-words-explained.json')); try { return { file: p, entries: JSON.parse(fs.readFileSync(p, 'utf8')).entries || [] }; } catch { return { file: p, entries: [] }; } })();
// the entry that names this unit, when every string it needs is in main's live dist (and each group of its shape)
const explainedBy = (u, addr) => {
  const [, member, form] = /^(?:.*?) > (?:sign [^>]+ > )?(.*) > ([^>]*) > [^>]*$/.exec(addr.slice(u.id.length)) ? [null, ...addr.slice(u.id.length + 3).replace(/^sign [^>]+ > /, '').split(' > ').slice(0, 2)] : [];
  for (const e of EXPLAINED.entries) {
    if (e.variable !== u.id) continue;
    const named = e.every_member ? (e.forms || []).includes(form) : (e.forms || []).includes(`${member} > ${form}`);
    if (!named) continue;
    const lacks = (e.needs || []).filter((x) => !main.raw.includes(x));
    if (lacks.length) return { entry: e, why: `main's live dist does not hold ${lacks.map((x) => JSON.stringify(x)).join(', ')}` };
    if (e.shape) { const m = new RegExp(e.shape, 'u').exec(u.words); if (!m) return { entry: e, why: `the unit is not of the shape ${e.shape}` }; const gone = m.slice(1).filter((x) => letters(x).length >= 2 && !main.letters.includes(letters(x))); if (gone.length) return { entry: e, why: `main's live dist does not hold the piece ${gone.map((x) => JSON.stringify(x)).join(', ')}` }; }
    return { entry: e };
  }
  return null;
};
const res = { whole: 0, parts: 0, short: 0, explained: new Map(), absent: [] };
for (const [addr, u] of seen) {
  const L = letters(u.words);
  if (L.length < 4) { res.short++; continue; }
  if (main.letters.includes(L)) { res.whole++; continue; }
  // a line with fill-ins: main typed it as a template, so its typed parts are held (each of 3 letters or more)
  const segs = u.words.split(/\{[^{}]+\}/).map(letters).filter((x) => x.length >= 3);
  if (/\{[^{}]+\}/.test(u.words) && segs.length && segs.every((x) => main.letters.includes(x))) { res.parts++; continue; }
  const ex = explainedBy(u, addr);
  if (ex && !ex.why) { const k = `${ex.entry.variable} (${ex.entry.main})`; res.explained.set(k, (res.explained.get(k) || 0) + 1); continue; }
  res.absent.push([addr, u, ex ? `named in the list, but ${ex.why}` : null]);
}
console.log(`units that ship in the live dist: ${seen.size}`);
console.log(`  in main's live dist word for word: ${res.whole}`);
console.log(`  a line with fill-ins, each typed part in main's live dist: ${res.parts}`);
console.log(`  fewer than 4 letters, cannot be told: ${res.short}`);
const nEx = [...res.explained.values()].reduce((a, n) => a + n, 0);
console.log(`  built from smaller pieces by main's code, each named in ${path.basename(EXPLAINED.file)} with main's file and line: ${nEx}`);
for (const [k, n] of res.explained) console.log(`      ${n}  ${k}`);
console.log(`  NOT in main's live dist and not explained: ${res.absent.length}`);
if (res.absent.length) {
  const by = {}; for (const [, u] of res.absent) by[u.id] = (by[u.id] || 0) + 1;
  const fam = {}; for (const [id, n] of Object.entries(by)) { const k = id.split(' · ')[0].split('.')[0]; fam[k] = (fam[k] || 0) + n; }
  console.log(`  by family of variable: ${Object.entries(fam).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ')}`);
  console.log(`  by variable (${Object.keys(by).length}): ${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(' | ')}`);
  const max = LIST === 'all' ? Infinity : Number(LIST) || 40;
  for (const [addr, u, why] of res.absent.slice(0, max)) console.log(`    ${addr} (${u.file}, ${u.by}${why ? `. ${why}` : ''}): ${JSON.stringify(u.words.slice(0, 110))}`);
  if (res.absent.length > max) console.log(`    and ${res.absent.length - max} more (--list all)`);
}
console.log(res.absent.length ? `✗ ${res.absent.length} units ship in the live dist whose words main's live dist does not hold` : `✓ every reading word the live dist ships is in main's live dist${nEx ? `, ${nEx} of them as pieces main's code puts together (the list)` : ''}`);
process.exit(res.absent.length ? 1 : 0);
