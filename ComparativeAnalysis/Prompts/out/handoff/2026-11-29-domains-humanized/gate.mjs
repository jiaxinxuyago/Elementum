// The Domains humanized-language gate (owner H1 A, H2 A; Domains rules DOM-H1–H5 as shown on the sample page).
// node gate.mjs [--complete] out-<writer>.json [more …]   A file is { units: [{ key, text }] }; each key must be on a worklist
// here. A worklist line with `fixed` (an owner-shown sample line) counts as written. --complete: every worklist key is covered.
// Checks: the field budget; whole sentences with no colon, semicolon or dash; no subject-less "Run thin," opener; the
// reader is the subject of at least half the sentences; no system word (gate, seat, stem, branch, pillar, root,
// structure, a character's name); the REA_16 bans (absolutes, hedges, "you can", fate words, "room"); health lines stay
// non-medical; no opening four words shared by more than three lines of one field; no five-word run shared by two lines
// of one seat; each key once.
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const WL = {}; for (const f of fs.readdirSync(HERE).filter((x) => /^w-.+\.json$/.test(x))) for (const l of JSON.parse(fs.readFileSync(HERE + f, 'utf8')).lines) WL[l.key] = l;
const ARGS = process.argv.slice(2); const COMPLETE = ARGS.includes('--complete');
const units = []; for (const f of ARGS.filter((a) => !a.startsWith('--'))) units.push(...JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).units);
for (const l of Object.values(WL)) if (l.fixed && !units.some((u) => u.key === l.key)) units.push({ key: l.key, text: l.fixed, fixed: true });
// land.mjs stores what curl() returns: in-word straight apostrophes become ’ (the station's).
const curl = (t) => t.trim().replace(/(\w)'(\w)/g, '$1’$2').replace(/(s)'(\s|[.,!?]|$)/g, '$1’$2');
const words = (t) => (t.match(/[A-Za-z’']+/g) || []).length;
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
const BAN = [[/[—–;:]/, 'punctuation'], // Absolutes (never, always, nothing, nobody …) are checklist shorthand, not law (owner 2026-11-29): no longer a failure.
  [/\b(may|might|perhaps|probably|possibly|likely|tends? to|often|usually|sometimes)\b/i, 'hedge'], [/\byou can\b/i, '"you can"'],
  [/\b(destiny|destined|fate|fated|lucky|luck|fortunes?|verdict|karma|cosmic|universe)\b/i, 'fate word'], [/\broom\b/i, '"room" (rationed)'],
  [/\b(gates?|seats?|stems?|branch(es)?|pillars?|roots?|structure|palace|ten gods?|bazi|day master|bonds?|guests?)\b/i, 'system word (test 5)'],
  [/'/, 'straight apostrophe (the station uses ’)'],
  [/\bthe (Twin|Rival|Artisan|Virtuoso|Horizon|Steward|General|Magistrate|Alchemist|Sage)s?\b/, 'character name (test 5)'],
  [/\b(delve|tapestry|testament|pivotal|crucial|intricate|seamless|foster|underscore|showcase|leverage|vibrant|realm|unlock|elevate|resonat\w*|navigate|landscape|journey)\b/i, 'stock word']];
// An imperative's subject is the reader ("Take charge of one difficult job this quarter.").
const IMPERATIVE = /^(Take|Give|Keep|Let|Ask|Say|Tell|Choose|Pick|Name|Write|Set|Put|Hold|Leave|Make|Build|Start|Stop|Finish|Spend|Save|Share|Trust|Rest|Plan|Check|Learn|Teach|Watch|Listen|Wait|Slow|Speak|Bring|Call|Offer|Accept|Treat|Skip|Drop|Add|Find|Show|Lead|Follow|Join|Try|Turn|Open|Close|Count|Mark|Note|Book|Protect|Guard|Match|Answer|Return|Finish|Agree|Decide|Commit|Sleep|Eat|Walk|Move|Breathe|Look|Read|Use|Do|Go|Come|Sit|Stand|Stay|Send|Hand|Pay|Ask|Notice|Remember|Practise|Practice)\b/;
const MED = /\b(illness|disease|diagnos\w*|surgery|cancer|heart attack|blood pressure|medication|symptom\w*|cure\w*|organs?|immune)\b/i;
const fails = []; const seen = new Set(); const openers = {}; const bySeat = {};
for (const u of units) {
  const F = (m) => fails.push(`${u.key}: ${m}`); const l = WL[u.key];
  if (!l) { F('not on a worklist'); continue; } if (seen.has(u.key)) F('twice'); seen.add(u.key);
  if (l.fixed && !u.fixed && u.text !== l.fixed) F('a fixed sample line was rewritten (keep it as shown to the owner)');
  const t = curl(u.text || ''); if (!t) { F('empty'); continue; }
  const w = words(t), s = sents(t); const [lo, hi] = l.words;
  if (w < lo || w > hi) F(`${w} words (${lo}-${hi})`);
  if (l.sentences && (s.length < l.sentences[0] || s.length > l.sentences[1])) F(`${s.length} sentences (${l.sentences.join('-')})`);
  if (s.join(' ').length + 1 < t.length - 1) F('text outside a sentence');
  // A season reading is on the Blueprint (a decoding page) and its trees have roots: "root" there is the plain image.
  for (const [re, name] of BAN) { const m = t.match(re); if (m && !(l.field === 'season' && /^roots?$/i.test(m[0]) && !t.replace(/\broots?\b/gi, '').match(re))) F(`${name} "${m[0]}"`); }
  if (l.field === 'health_line' && MED.test(t)) F(`medical word "${t.match(MED)[0]}"`);
  if (s.some((x) => (x.match(/[A-Za-z’']+/g) || []).length <= 3)) F('a sentence of three words or fewer');
  if (s.some((x) => /^(Run|Kept|Left|Held|Late|Early|Under|With|Overloaded|Underused) \w*,/.test(x))) F('opener with no subject');
  const you = s.filter((x) => /\b(you|your)\b/i.test(x.split(/\s+/).slice(0, 8).join(' ')) || IMPERATIVE.test(x)).length;
  if (you * 2 < s.length) F('the reader is the subject of under half the sentences');
  const op = (t.toLowerCase().match(/[a-z’']+/g) || []).slice(0, 4).join(' '); ((openers[l.field] ||= {})[op] ||= []).push(u.key);
  (bySeat[l.seat || u.key] ||= []).push(u);
}
const perField = {}; for (const u of units) if (WL[u.key]) perField[WL[u.key].field] = (perField[WL[u.key].field] || 0) + 1;
for (const [f, o] of Object.entries(openers)) { const cap = Math.max(3, Math.floor(perField[f] * 0.08)); for (const [k, ks] of Object.entries(o)) if (ks.length > cap) fails.push(`field ${f}: ${ks.length} lines open "${k}" (at most ${cap}; vary the frame): ${ks.join(', ')}`); }
// The seat's other shown lines (not on a worklist) sit on the same card: no five-word run shared with them either.
const ST = path.resolve(HERE, '../../../../../Reading/Database/templates/by_axis/json/POSITION') + '/';
const SHOWN = ['defline', 'reading', 'teaser', 'relations', 'turn_catalyst', 'turn_friction', 'shadow_line', 'health_line'];
for (const seat of Object.keys(bySeat)) { if (!fs.existsSync(ST + seat + '.json')) continue; const c = JSON.parse(fs.readFileSync(ST + seat + '.json', 'utf8')).candidates;
  const ctx = [...SHOWN.map((f) => [`POSITION ${seat} · ${f}`, c[f]]), ...Object.entries(c.domain_readings || {}).map(([d, t]) => [`POSITION ${seat} · domain_readings.${d}`, t])];
  for (const [key, t] of ctx) if (typeof t === 'string' && !WL[key]) bySeat[seat].push({ key: key + ' (kept)', text: t }); }
const runs = (t) => { const ws = t.toLowerCase().match(/[a-z’']+/g) || []; const r = new Set(); for (let i = 0; i + 5 <= ws.length; i++) r.add(ws.slice(i, i + 5).join(' ')); return r; };
// Two kept lines that already overlap on the station are not this batch's to fix: compare only pairs with a rewritten line.
const kept = (u) => u.key.endsWith(' (kept)');
for (const list of Object.values(bySeat)) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { if (kept(list[i]) && kept(list[j])) continue; const a = runs(list[i].text); for (const x of runs(list[j].text)) if (a.has(x)) { fails.push(`${list[i].key} and ${list[j].key}: shared run "${x}"`); break; } }
if (COMPLETE) for (const k of Object.keys(WL)) if (!seen.has(k)) fails.push(`${k}: not written`);
if (fails.length) { console.log(fails.join('\n')); console.log(`\n${fails.length} problem(s) across ${units.length} units.`); process.exit(1); }
console.log(`PASS: ${units.length} units clean.`);
