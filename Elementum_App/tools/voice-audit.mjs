// ===================================================================
// ELEMENTUM · voice audit v2 (REA_16 mechanical enforcement, registry-driven)
// ===================================================================
// Parses the AUDIT REGISTRY (REA_16 §2c) live — the doc is the law — and
// enforces each row's register rules over the surface it names:
//   station:<AXIS>.<field> · station:<AXIS>.* · code:dailyGuidance#…
// Row status governs severity: locked/live rows FAIL the run (`VOICE`),
// pending rows report informationally (`PEND`) so unauthored/undecided
// corpus (the ~80% still in design) is visible but never blocking.
// EXPANSION CONTRACT: an authored station field with NO registry row is
// itself a violation — new variables register in §2c first, and the
// audit follows with zero tool edits.
// The human half (swap test, angle fidelity, read-aloud) stays human.
//   node tools/voice-audit.mjs
// ===================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stationFolderNames } from './datamap/recount.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATION = path.resolve(__dirname, '../../Reading/Database/templates/by_axis/json');
const REA16 = path.resolve(__dirname, '../../Reading/Documents/REA_16_The_Voice.md');

// ── the law (parsed, never copied) ─────────────────────────────────
const md = fs.readFileSync(REA16, 'utf8');
const regSection = md.split('## §2c')[1]?.split(/\n## /)[0];
if (!regSection) { console.error('✗ REA_16 §2c audit registry not found — the law is missing; refusing to run.'); process.exit(2); }
const registry = [];
for (const m of regSection.matchAll(/^\| `([^`]+)` \| ([^|]+?) \| ([^|]*) \| (\w+) \| ([^|]*)\|$/gm)) {
  registry.push({ key: m[1].trim(), register: m[2].trim(), budget: m[3].trim(), status: m[4].trim(), notes: m[5].trim() });
}
if (!registry.length) { console.error('✗ REA_16 §2c parsed to zero rows — registry format drifted; refusing to run.'); process.exit(2); }

const ruleFor = (axis, field) =>
  registry.find((r) => r.key === `station:${axis}.${field}`) ||
  registry.find((r) => r.key === `station:${axis}.*`);

// ── shared vocab/pattern law (mirrors humanized-prose SKILL.md) ────
const BANNED_WORDS = [
  'delve', 'tapestry', 'testament', 'pivotal', 'crucial', 'intricate', 'robust',
  'seamless', 'foster', 'fostering', 'underscore', 'underscores', 'showcase',
  'showcasing', 'leverage', 'leveraged', 'boasts', 'vibrant', 'nestled',
  'profound', 'realm', 'unlock', 'elevate', 'resonate', 'resonance',
  // courtroom/institutional register (owner 2026-08-05 — everyday words only)
  'verdict', 'verdicts', 'legitimate', 'legitimacy', 'institutional',
];
const PARALLELISM = [
  /\bnot (?:just |only )?[\w' ]{1,30}?\bbut\b/i,
  /\bit'?s not\b[^.]{1,40},\s*it'?s\b/i,
  /\bno \w+, no \w+/i,
];
const words = (s) => s.split(/\s+/).filter((w) => /[a-zA-Z']/.test(w));

// Phrase law v6: a pool phrase runs to ≤3 everyday words. A fixed everyday
// idiom may run to four, by owner ruling 2026-09-20 — the allowlist below is
// that ruling's whole extent. Live sites: "Never calls it done" (STEM/ding),
// "Never forgets a kindness" (STEM/ji), "Plays the long game" (STEM/geng),
// "Ahead of the curve" and "Waits to be moved" (STEM/gui).
const IDIOMS_4W = new Set(['never calls it done', 'never forgets a kindness', 'plays the long game', 'ahead of the curve', 'waits to be moved']);

let fail = 0, pend = 0;
const pendByKey = new Map(); // registry key -> { n, examples }
function flag(rule, where, msg) {
  const blocking = rule.status === 'locked' || rule.status === 'live';
  if (blocking) { console.log(`VOICE  ${where} :: ${msg}`); fail++; return; }
  pend++;
  if (!pendByKey.has(rule.key)) pendByKey.set(rule.key, { n: 0, examples: [] });
  const e = pendByKey.get(rule.key);
  e.n++;
  if (e.examples.length < 2) e.examples.push(`${where} :: ${msg}`);
}

// budget forms: "≤17w ≤85c" · "30-55w" · "≤14w" · "—"
function checkBudget(rule, where, text) {
  const b = rule.budget;
  if (!b || b === '—') return;
  const w = words(text).length;
  const maxW = b.match(/≤(\d+)w/); if (maxW && w > +maxW[1]) flag(rule, where, `over budget: ${w}w > ${maxW[1]}w`);
  const band = b.match(/(\d+)-(\d+)w/); if (band && (w < +band[1] || w > +band[2])) flag(rule, where, `outside band: ${w}w (${band[1]}–${band[2]}w)`);
  const maxC = b.match(/≤(\d+)c/); if (maxC && text.length > +maxC[1]) flag(rule, where, `over budget: ${text.length}c > ${maxC[1]}c`);
}

function checkText(rule, where, text) {
  const notes = rule.notes;
  const prose = rule.register !== 'functional';
  for (const w of BANNED_WORDS) if (new RegExp(`\\b${w}\\b`, 'i').test(text)) flag(rule, where, `banned word "${w}"`);
  if (prose) {
    if (/[▸→•]/.test(text)) flag(rule, where, 'glyph structure in prose');
    if (!notes.includes('punct-exempt')) {
      if (text.includes('—')) flag(rule, where, 'em-dash (reading content targets zero)');
      if (text.includes(';')) flag(rule, where, 'semicolon');
    }
    for (const re of PARALLELISM) if (re.test(text)) flag(rule, where, 'negative parallelism');
    if (/\broom(s)?\b/i.test(text)) flag(rule, where, '"room" (rationed corpus-wide)');
  }
  if (notes.includes('you-open3') && !words(text).slice(0, 3).some((x) => /^you/i.test(x))) flag(rule, where, '"you" missing from first 3 words');
  else if (notes.includes('you-open') && !notes.includes('you-open3') && !/^You(\b|')/i.test(text.trim())) flag(rule, where, 'must open on "You"');
  if (notes.includes('the-open') && !/^The /.test(text.trim())) flag(rule, where, 'must open with the archetype name ("The …")');
  checkBudget(rule, where, text);
}

// ── station sweep (every axis, every authored field) ───────────────
const flatStrings = (v, prefix = '') => {
  if (typeof v === 'string') return [[prefix, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => flatStrings(x, `${prefix}[${i}]`));
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => flatStrings(x, prefix ? `${prefix}.${k}` : k));
  return [];
};

const gramSeen = new Map(); // `${key}|${gram}` -> Set(file)
const poolPhraseSeen = new Map(); // `${axis}.${field}|${phrase}` -> Set(file)
// Every station file: the files of the station folders (an axis names its folder as station_folder or held_in in
// datamap/axes.json, read by stationFolderNames), and the station files beside a card in a card folder (owner Q34: a
// class with no station folder keeps its station JSON beside its card). A card folder is every other folder whose name
// does not start with `_`, as readStation in tools/datamap/recount.mjs reads it. Its field is keyed by the folder,
// which is the id of its class: station:<CLASS>.<field>. The owner ruled the audit reads them (Q49, 10 December 2026).
// The station folders come first, so their findings print in the order they did before.
const STATION_FOLDERS = stationFolderNames();
const FOLDERS = fs.readdirSync(STATION).filter((d) => !d.startsWith('_') && fs.statSync(path.join(STATION, d)).isDirectory()).sort();
const CARD_FOLDERS = FOLDERS.filter((d) => !STATION_FOLDERS.has(d));
for (const axis of [...FOLDERS.filter((d) => STATION_FOLDERS.has(d)), ...CARD_FOLDERS]) {
  const dir = path.join(STATION, axis);
  // a placeholder template of the data variable map (<variable>.template.json) holds no reading words and is not audited
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.endsWith('.template.json'))) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const { __ore, ...vars } = data.candidates || {};
    for (const [field, value] of Object.entries(vars)) {
      if (value == null) continue;
      const rule = ruleFor(axis, field);
      const where = `${axis}/${f} :: ${field}`;
      if (!rule) { console.log(`VOICE  ${where} :: UNREGISTERED — authored field has no REA_16 §2c row (register it before authoring)`); fail++; continue; }
      // Tagged pools (REA_16 §3 pool laws): REGISTER SPLIT (v4) — keywords own
      // the label register; pool `phrase` = the situational register (2–3
      // everyday words, scene-in-miniature); `dim` = solely the ANGLE (the
      // life-facet lens) — never a phrase restatement. Dims and phrases
      // unique within the pool; phrase ≠ dim; no word-root shared with the
      // archetype's own keyword chips (catches Decisive/Indecisive collisions).
      if (Array.isArray(value) && value.length && value.every((it) => it && typeof it === 'object' && it.phrase && it.dim)) {
        for (const k of ['dim', 'phrase']) {
          const seen = new Map();
          for (const it of value) {
            const norm = String(it[k]).toLowerCase().trim();
            if (seen.has(norm)) { console.log(`VOICE  ${where} :: duplicate pool ${k} "${it[k]}" (Angle law — refork one item)`); fail++; }
            seen.set(norm, true);
          }
        }
        const kwStrip = (w) => String(w).toLowerCase().replace(/[^a-z]/g, '').replace(/^(un|in|non|dis|over|self)/, '');
        // The keyword chips (`stem_keywords`) were RETIRED from every surface on
        // 2026-09-10 (REA_16 §2c row: ore). The register split against them
        // guarded a collision that can no longer happen on screen, so it is
        // retired with them (owner's cold read, 2026-09-21: "Generous with
        // warmth", "Deep calm"). The keywords stay in the station as ore only.
        const kwRow = ruleFor(axis, 'stem_keywords');
        const kws = kwRow && kwRow.status !== 'ore' ? (vars.stem_keywords || []).map(kwStrip).filter((k) => k.length >= 4) : [];
        for (const it of value) {
          if (String(it.phrase).toLowerCase().trim() === String(it.dim).toLowerCase().trim()) { console.log(`VOICE  ${where} :: phrase equals dim ("${it.phrase}") — dim is the angle, not the trait`); fail++; }
          if (String(it.phrase).split(/\s+/).length > 3 && !IDIOMS_4W.has(String(it.phrase).toLowerCase().trim())) { console.log(`VOICE  ${where} :: phrase "${it.phrase}" over 3 words (phrase law v6)`); fail++; }
          for (const w of String(it.phrase).split(/\s+/).map(kwStrip).filter((x) => x.length >= 4)) {
            for (const k of kws) if (w.includes(k) || k.includes(w)) { console.log(`VOICE  ${where} :: phrase "${it.phrase}" shares a root with keyword chip (${w} ~ ${k}) — register split (REA_16 §3 v4)`); fail++; }
          }
        }
        for (const it of value) {
          const id = `${axis}.${field}|${String(it.phrase).toLowerCase().trim()}`;
          if (!poolPhraseSeen.has(id)) poolPhraseSeen.set(id, new Set());
          poolPhraseSeen.get(id).add(f);
        }
      }
      for (const [sub, text] of flatStrings(value)) {
        if (!text.trim()) continue;
        checkText(rule, sub ? `${where}.${sub}` : where, text);
        if (rule.notes.includes('swap-gram')) {
          const w = words(text.toLowerCase().replace(/[^a-z' ]/g, ' '));
          for (let i = 0; i + 4 <= w.length; i++) {
            const id = `${axis}.${field}|${w.slice(i, i + 4).join(' ')}`;
            if (!gramSeen.has(id)) gramSeen.set(id, new Set());
            gramSeen.get(id).add(f);
          }
        }
      }
    }
  }
}
for (const [id, files] of gramSeen) {
  if (files.size > 1) {
    const [key, gram] = id.split('|');
    console.log(`VOICE  scaffold repeat across stems (${key}): "${gram}" in ${[...files].join(' + ')}`); fail++;
  }
}
for (const [id, files] of poolPhraseSeen) {
  if (files.size > 1) {
    const [key, phrase] = id.split('|');
    console.log(`VOICE  pool phrase repeated across archetypes (${key}): "${phrase}" in ${[...files].join(' + ')}`); fail++;
  }
}

// ── THE REPETITION LAW (owner 2026-09-20, narrowed the same day; REA_16 §7) ──
// No phrase repeats across the fields of one cell on one page: definition,
// turn, advice, carry remedy. Mechanical form: no four-word run shared
// between two fields of one ELEMENT_PAIR cell. Stop-word-only runs are
// ignored.
// BOTH READINGS ARE CHECKED. Pass 1 is the yang reading (the cell's own
// `function`, `mechanism`, `carry`). Pass 2 is the MERGED YIN reading — what
// a yin day master (乙/丁/己/辛/癸) actually sees: `mechanism_yin` spread over
// `mechanism` field by field, and `carry_yin` spread over `carry` per pole,
// clause and remedy each on their own, exactly as journeyData.js merges them.
// 19 of the 25 cells carry a yin sibling. Findings are de-duplicated by
// cell + field pair + shared run across the two passes, so a yin field that
// is identical to its yang parent never reports twice; a yin line is tagged
// `(yin reading)` where it differs.
// Lawful matches (the only exemptions, and they are structural):
//   · carry ↔ mechanism — the carry law's cut: the carry clause/remedy IS
//     the turn's second half, lifted verbatim by design.
//   · carry ↔ carry — the poles draw on one clause bank, and only one pole
//     ever renders for a given chart.
//   · function.definition_catalyst ↔ function.definition_friction — the two
//     definitions' templated opening ("X is your Function, and as a…"),
//     which never shows on one chart.
// NOT covered, by the owner's ruling after reviewing Batch 2: a STEM pool
// item's desc echoing the ELEMENT_PAIR field its `echo_of` names. The chip
// sits on the Day Master page and the definition on the energy page, and
// the derivation law cuts the chip from the definition on purpose, exactly
// as the carry line is cut from the turn. The tight cut is the better line.
// Tier: BLOCKING when the field's §2c row carries `rep-block`; until then
// an inventory (REP lines).
{
  const REP_STOP = new Set(['the', 'a', 'an', 'and', 'of', 'to', 'in', 'on', 'it', 'is', 'you', 'your', 'that', 'for', 'with', 'as', 'at', 'by', 'one', 'this']);
  const repGrams = (t) => { const w = String(t || '').toLowerCase().replace(/[^a-z一-鿿\s']/g, ' ').split(/\s+/).filter(Boolean); const out = new Set(); for (let i = 0; i + 4 <= w.length; i++) { const g = w.slice(i, i + 4); if (g.every((x) => REP_STOP.has(x))) continue; out.add(g.join(' ')); } return out; };
  const repShared = (a, b) => { const A = repGrams(a), B = repGrams(b); return [...A].filter((g) => B.has(g)); };
  const pairDir = path.join(STATION, 'ELEMENT_PAIR');
  const pairs = {};
  for (const f of fs.readdirSync(pairDir).filter((x) => x.endsWith('.json') && !x.startsWith('_') && !x.endsWith('.template.json'))) pairs[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(pairDir, f), 'utf8')).candidates || {};
  let repN = 0; const repLines = [];
  const report = (rule, where, msg) => { if (rule?.notes.includes('rep-block')) { console.log(`VOICE  ${where} :: ${msg}`); fail++; } else { repN++; if (repLines.length < 12) repLines.push(`REP    ${where} :: ${msg}`); } };
  // fields within one pair cell
  const lawful = (a, b) => { const t = (x) => x.split('.')[0]; const [ta, tb] = [t(a), t(b)]; return (ta === 'carry' && tb === 'mechanism') || (ta === 'mechanism' && tb === 'carry') || (ta === 'carry' && tb === 'carry') || (a === 'function.definition_catalyst' && b === 'function.definition_friction'); };
  // the merged yin view: yin field over yang field, per field (mechanism) and
  // per pole clause/remedy (carry) — the same spread journeyData.js applies.
  const yinView = (c) => {
    const out = { ...c };
    if (c.mechanism_yin) out.mechanism = { ...(c.mechanism || {}), ...c.mechanism_yin };
    if (c.carry_yin) out.carry = Object.fromEntries([...new Set([...Object.keys(c.carry || {}), ...Object.keys(c.carry_yin)])].map((k) => [k, { ...(c.carry?.[k] || {}), ...(c.carry_yin[k] || {}) }]));
    return out;
  };
  const fieldsOf = (c) => {
    const F = [];
    for (const k of ['definition_catalyst', 'definition_friction', 'advise_catalyst', 'advise_friction']) if (c.function?.[k]) F.push([`function.${k}`, c.function[k]]);
    for (const k of ['base', 'catalyst_turn', 'friction_turn']) if (c.mechanism?.[k]) F.push([`mechanism.${k}`, c.mechanism[k]]);
    for (const [k, v] of Object.entries(c.carry || {})) F.push([`carry.${k}`, [v?.clause, v?.remedy].filter(Boolean).join(' ')]);
    return F;
  };
  const repSeen = new Set(); // `cell|fieldA|fieldB|gram` — one finding per run, across both passes
  const sweepCell = (cell, c, tag) => {
    const F = fieldsOf(c);
    for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) {
      if (lawful(F[i][0], F[j][0])) continue;
      const sh = repShared(F[i][1], F[j][1]);
      if (!sh.length) continue;
      const id = `${cell}|${F[i][0]}|${F[j][0]}|${sh[0]}`;
      if (repSeen.has(id)) continue;
      repSeen.add(id);
      report(ruleFor('ELEMENT_PAIR', F[i][0].split('.')[0]), `ELEMENT_PAIR/${cell}.json :: ${F[i][0]} ↔ ${F[j][0]}${tag}`, `shared run "${sh[0]}" — phrase law v6`);
    }
  };
  for (const [cell, c] of Object.entries(pairs)) sweepCell(cell, c, '');
  for (const [cell, c] of Object.entries(pairs)) if (c.carry_yin || c.mechanism_yin) sweepCell(cell, yinView(c), ' (yin reading)');
  if (repN) { console.log(`— repetition inventory (phrase law v6, non-blocking until the row carries rep-block) — ${repN} finding(s)`); repLines.forEach((l) => console.log(l)); }
}

// ── consultant charter canon-sync (the runtime-generation guarantee) ──
// The charter can't be audited after the fact (it GENERATES language live),
// so the guarantee is prompt-side: verify the worker's VOICE_CHARTER still
// carries the canon — the HOW YOU WRITE block, every banned word named in
// its ban list, angle fidelity, and exemplars that neither dash nor
// demonstrate a banned word.
const charterRow = registry.find((r) => r.key === 'code:workers/llm#VOICE_CHARTER');
if (charterRow) {
  const where = 'workers/llm/index.js :: VOICE_CHARTER';
  const src = fs.readFileSync(path.resolve(__dirname, '../workers/llm/index.js'), 'utf8');
  const cm = src.match(/const VOICE_CHARTER = `([\s\S]*?)`;/);
  if (!cm) flag(charterRow, where, 'VOICE_CHARTER block not found');
  else {
    const c = cm[1];
    if (!c.includes('HOW YOU WRITE')) flag(charterRow, where, 'HOW YOU WRITE humanization block missing (canon drift)');
    if (!/REA_16/.test(c)) flag(charterRow, where, 'canon marker "REA_16" missing');
    if (!c.includes('ANGLE FIDELITY')) flag(charterRow, where, 'ANGLE FIDELITY instruction missing');
    if (!/em-dash/i.test(c)) flag(charterRow, where, 'em-dash rule missing');
    const cl = c.toLowerCase();
    const BANNED = ['delve', 'tapestry', 'testament', 'pivotal', 'crucial', 'intricate', 'robust', 'seamless', 'foster', 'underscore', 'showcase', 'leverage', 'boasts', 'vibrant', 'nestled', 'profound', 'realm', 'unlock', 'elevate', 'resonate', 'verdict', 'legitimate', 'institutional'];
    for (const w of BANNED) {
      if (!cl.includes(w)) flag(charterRow, where, `banned word "${w}" not named in the charter's ban list`);
    }
    const exemplars = c.split('EXEMPLARS')[1] || '';
    if (exemplars.includes('—')) flag(charterRow, where, 'em-dash inside an exemplar (the charter teaches the tell it bans)');
    // Naming a word in the ban list is not enough: an exemplar that USES it
    // teaches the register by demonstration, and few-shot form outweighs an
    // instruction line (precedent: "verdict" survived the 08-11 courtroom
    // purge inside the quit-your-job exemplar).
    const usedBanned = BANNED.filter((w) => new RegExp(`\\b${w}`, 'i').test(exemplars));
    if (usedBanned.length) flag(charterRow, where, `banned word(s) "${usedBanned.join('", "')}" USED inside an exemplar (the charter demonstrates the register it bans)`);
  }
}

// ── code-resident content (declared via code: keys) ────────────────
const { RELATIONS } = await import('../src/content/dailyGuidance.js');
for (const row of registry.filter((r) => r.key.startsWith('code:dailyGuidance#RELATIONS.'))) {
  const part = row.key.split('RELATIONS.')[1];
  for (const [rel, def] of Object.entries(RELATIONS)) {
    const v = def[part];
    if (v == null) continue;
    const texts = typeof v === 'function' ? [v('{dm}', '{today}')] : Array.isArray(v) ? v : [v];
    texts.forEach((t, i) => checkText(row, `dailyGuidance:${rel}.${part}${texts.length > 1 ? `[${i}]` : ''}`, t));
  }
}

// Full live-module coverage (owner 2026-08-05: "every word in the app").
// Each module is a pending-tier registry row until its content is ruled;
// flatStrings walks every string it exports (functions skipped).
const CODE_SOURCES = {
  'code:archetypeSource#STEM_CARD_DATA': async () => (await import('../src/content/archetypeSource.js')).STEM_CARD_DATA,
  'code:archetypeSource#TG_CARD_DATA': async () => (await import('../src/content/archetypeSource.js')).TG_CARD_DATA,
  'code:stemVariants#STEM_VARIANTS': async () => (await import('../src/content/stemVariants.js')).STEM_VARIANTS,
  'code:readingContent#DM_READING': async () => (await import('../src/content/reading/readingContent.js')).DM_READING,
  'code:reading#FACE_CARD': async () => (await import('../src/content/reading/index.js')).FACE_CARD,
  'code:reading#ENERGY_TILE': async () => (await import('../src/content/reading/index.js')).ENERGY_TILE,
  'code:readingResolve#PERSONA_COPY': async () => (await import('../src/components/reading/readingResolve.js')).PERSONA_COPY,
};
for (const row of registry) {
  const load = CODE_SOURCES[row.key];
  if (!load) continue;
  const obj = await load().catch(() => null);
  if (!obj) { flag(row, row.key, 'module import failed'); continue; }
  for (const [sub, text] of flatStrings(obj)) {
    if (typeof text === 'string' && text.trim()) checkText(row, `${row.key.split('#')[1]}.${sub}`, text);
  }
}

if (pend) {
  console.log('— pending-tier inventory (unruled corpus, non-blocking; the remediation map) —');
  for (const [k, e] of [...pendByKey].sort((a, b) => b[1].n - a[1].n)) {
    console.log(`PEND   ${k} :: ${e.n} finding(s)   e.g. ${e.examples[0]}`);
  }
}
if (fail) { console.log(`✗ ${fail} blocking voice violation(s)${pend ? ` (+${pend} pending findings across ${pendByKey.size} unruled surfaces)` : ''} — REA_16 §2c`); process.exit(1); }
console.log(`✓ voice audit clean: ${registry.length} registry rows enforced${pend ? ` · ${pend} pending findings across ${pendByKey.size} unruled surfaces (non-blocking inventory above)` : ''}`);
