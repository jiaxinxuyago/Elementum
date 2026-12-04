// The Stars final corrective pass (owner A on every Stars ruling, 2026-12-01; ComparativeAnalysis/Evaluations/
// beta1-content-audit-2026-11-30/stars/rescore3/batch_src.py, item 2) adds, with --all: at most three year units (arriving.year)
// contain "than usual".
// The Stars re-score corrective batch (owner A on every Stars ruling, 2026-12-01; ComparativeAnalysis/Evaluations/
// beta1-content-audit-2026-11-30/stars/rescore/REPORT.md, rules 1, 2, 4 and 7) adds: a year unit carries none of the time openers
// "That year", "In a year it visits", "In a year like this", "During that time", "Over those months" (rule 2); within one unit at
// most one sentence holds ", and you" (rule 1); "late thirties" fails in a Day Gate reading and "fifties" in an Hour Gate reading
// (rule 4); no reason clause ("because", "since") in an Empty Seat note (rule 7).
// The Beta 1 content audit (owner CS-ALL A, 2026-12-01; rules as listed in
// ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/stars/BATCH_REPORT.md part 4) adds: ST-2 (no "later years",
// "working years" or "working life", and they no longer name a gate; no "your twenties" alone in a Month reading), P-2 (the reader
// is the subject of a decade or year unit: nothing is brought, and no decade or year acts), ST-4 (no time word in a decade chip),
// P-1 (no partner in a now or lived Day reading), P-4 (with --all: per gate and tense no opener on more than a third, "You still"
// closes at most a third of a lived group, four openers or more among the year units), ST-1, ST-7, ST-3 and N45 word lists,
// and ST-6 (a year unit reads true under a label of one year or several: no "that year").
// The humanized-language pass (owner H1 A, H2 A, 2026-11-29; ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md)
// adds: no chapter name or other system word inside a sentence (test 5), the gate said by ages and the part of life,
// no colon or short fragment (test 3).
// THE STARS gate (owner round 9 v5 all A, 2026-11-14), extended from THE DEPTH gate (owner P6 A, 2026-10-18). node gate.mjs <file.json>... [--all]
// Stars additions: P3/G0 rules, the gate words per key, tense, the year units' calendar neutrality, no guest named in its own text, and
// across all files given the cap on any one closing opener (R16).
// THE DEPTH gate (owner P6 A, 2026-10-18): Life Chapters, Stars and the Energy Blueprint. node gate.mjs <file.json>
// A content file is { units: [{ key, kind, page, text }] }. Every unit is checked against its kind's budget, the
// master prompt's punctuation and ban lists, the prediction law (extended to these sections by G1: no digits, no
// hedge, no illness/death/divorce/sums, no advice), the reader as the subject of the last sentence, tense by key
// (.lived never says "will", .coming never says "since your"), chart invariance (a unit names no character but its
// own), and no five-word run shared with another unit on the same page or with the same seat's domain units.
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../../..') + '/';
const files = process.argv.slice(2).filter((a) => !a.startsWith('--')); const ALL = process.argv.includes('--all'); const C = { units: [], _approved: [] };
for (const f of files) { const d = JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')); C.units.push(...(d.units || [])); C._approved.push(...(d._approved || [])); }
const words = (t) => (t.match(/[A-Za-z']+/g) || []).length;
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
// [words lo, hi, sentences lo, hi]
const BUDGET = {
  claim: [5, 16, 1, 1], chapter_at: [22, 45, 2, 2], chapter_inside: [16, 40, 1, 2], chapter_day: [30, 60, 2, 3],
  decade_now: [30, 60, 2, 3], decade_line: [14, 35, 1, 2], year_line: [20, 42, 2, 2], year_bond: [12, 30, 1, 1],
  structure: [22, 50, 2, 3], structure_rule: [18, 45, 2, 2], status: [12, 36, 1, 2], rescue: [12, 30, 1, 1],
  strongest: [12, 32, 1, 1], missing: [22, 45, 2, 2], season: [30, 60, 2, 3], season_need: [14, 32, 1, 1], seen: [9, 22, 1, 1], seen_close: [6, 16, 1, 1],
  bond: [12, 30, 1, 1], bond_none: [12, 30, 1, 1], pattern_bp: [14, 32, 1, 1],
  star_line: [5, 14, 1, 1], star_reading: [35, 65, 2, 3], star_arriving: [20, 45, 2, 2], star_void: [5, 16, 1, 1],
};
const HEADLIKE = new Set(['claim', 'star_line', 'star_void']);
const BAN = [/[—–;]/, /\b(room|verdict|legitimate|institutional|destiny|destined|fate|fated|karma|cosmic|universe|palace|pillars?|ten gods?|bazi|day master|luck)\b/i,
  /\b(delve|tapestry|testament|pivotal|crucial|intricate|robust|seamless|foster|underscore|showcase|leverage|vibrant|nestled|profound|realm|unlock|elevate|resonat\w*|navigate|landscape|journey)\b/i,
  /\b(trauma|trigger|boundaries|attachment style|regulate|nervous system)\b/i, /\bahead of\b/i, /,\s+so\b/i, /[一-鿿]/, /\d/, /[$£€%]/,
  /\b(illness|disease|cancer|diagnos\w*|surgery|death|die|dies|died|dying|divorce\w*|miscarr\w*|bankrupt\w*|accident\w*|curse\w*|doom\w*|misfortune|disaster)\b/i,
  /\b(may|might|perhaps|probably|likely)\b/i, /\b(you may feel|tends to|sometimes you|often you)\b/i,
  /\b(he|she|his|her|hers|him|husband|wife|boyfriend|girlfriend)\b/i,
  /\b(old age|to the end|elderly|retire(d|ment)?|sore|stiff|aching|aches|ache|pain|painful|injur\w*)\b/i];
const IMP = /^(Let|Keep|Ask|Take|Give|Make|Pick|Choose|Try|Say|Spend|Set|Put|Hand|Allow|Leave|Stop|Start|Go|Do|Don't|Find|Tell|Trust|Show|Read|Write|Call|Sit|Sleep|Eat|Share|Save|Send|Stay|Wait|Hold|Use|Offer|Finish|Listen|Learn|Rest|Step|Speak|Remember|Notice|Look|Watch|Protect|Guard|Build|Fix|Price|Marry|Audit|Name|Hire|Join|Chase|Enter|Accept|Close|Expect|Seek|Avoid|Embrace|Welcome|Beware)\b/;
const PERSONAS = { 比肩: 'Twin', 劫财: 'Rival', 食神: 'Artisan', 伤官: 'Virtuoso', 偏财: 'Horizon', 正财: 'Steward', 七杀: 'General', 正官: 'Magistrate', 偏印: 'Alchemist', 正印: 'Sage' };
const GOD_ID = { bijian: '比肩', jiecai: '劫财', shishen: '食神', shangguan: '伤官', piancai: '偏财', zhengcai: '正财', qisha: '七杀', zhengguan: '正官', pianyin: '偏印', zhengyin: '正印' };
const INVARIANT = /^(chapter_|decade_|year_line|star_|seen|missing|season)/; // shared by every chart that holds the unit
const INSIDE_OPEN = /^(Inside it|Beneath it|Under it|Behind it|Out of sight|In private)\b/;
const fails = []; const units = C.units || [];
// 2026-11-14: PL2 A (pillar 3, no fate or forecast words), R14 A (no "at least once"), R15 A (a star never uses a character's reserved words)
const PL2 = /\b(fate|fated|destiny|destined|lucky|luck|fortune\w*|verdict|expect\w*)\b/i; const R14 = /\b(at least once|more than once|at least one)\b/i;
let VERBS = {}; try { VERBS = JSON.parse(fs.readFileSync(ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-14-domains-rulings/verbs.json', 'utf8')); } catch { /* optional */ }
const RESERVED = Object.entries(VERBS).filter(([c]) => c[0] !== '_').flatMap(([c, v]) => v.reserved.map((w) => [c, new RegExp(`\\b${w}`, 'i')]));
function check(u) {
  const { key, kind, text: t } = u; const F = (m) => fails.push(`${key} [${kind}]: ${m}`);
  if (!BUDGET[kind]) return F('unknown kind');
  if (typeof t !== 'string' || !t.trim()) return F('missing');
  const [lo, hi, smin, smax] = BUDGET[kind]; const w = words(t), s = sents(t);
  if (w < lo || w > hi) F(`${w} words (${lo}-${hi})`);
  if (s.length < smin || s.length > smax) F(`${s.length} sentences (${smin}-${smax})`);
  if (s.join(' ').length + 1 < t.trim().length - 1) F('text outside a sentence (missing final stop?)');
  for (const re of BAN) { const m = t.match(re); if (m) F(`banned "${m[0]}"`); }
  if (/:/.test(t)) F('colon');
  { let m; if ((m = t.match(PL2))) F(`PL2 "${m[0]}"`); if ((m = t.match(R14))) F(`R14 "${m[0]}"`); }
  if (/^STAR |tpl_stars/.test(key)) for (const [c, re] of RESERVED) if (re.test(t)) F(`R15 uses the ${c}'s reserved word`);
  if (/^STAR |tpl_stars/.test(key)) starChecks(u, F);
  s.forEach((x, i) => { const c = (x.match(/,/g) || []).length; if (c > 2) F(`sentence ${i + 1} has ${c} commas`); if (IMP.test(x)) F(`sentence ${i + 1} reads as advice`); });
  const last = s[s.length - 1] || '';
  const readerLast = /^(\S+ ){0,3}you\b/i.test(last) || /^[^,]{0,45},\s+you\b/.test(last) || /^(Your|What you)\b/.test(last) || /,\s+(and|but)\s+(\S+ ){0,2}you\b/i.test(last);
  if (!HEADLIKE.has(kind) && !readerLast && !(C._approved || []).includes(key)) F('the reader is not the subject of the last sentence');
  if (!HEADLIKE.has(kind) && words(last) < 5) F('last sentence under five words');
  if (/\.lived\b/.test(key) && /\bwill\b/i.test(t)) F('"will" in a lived unit');
  if (/\.coming\b/.test(key) && /\bsince your\b/i.test(t)) F('"since" in a coming unit');
  if (kind === 'chapter_inside' && !INSIDE_OPEN.test(t)) F('an inside seat opens with Inside it, Beneath it, Under it, Behind it, Out of sight or In private');
  if (kind === 'chapter_at' && !/^Your (Early|Rising|Late) Chapter\b/.test(t)) F('a stem seat opens its chapter by name');
  if (kind === 'chapter_day' && !/^Your Home Chapter\b/.test(t)) F('the Day seat opens the Home Chapter by name');
  if (INVARIANT.test(kind)) {
    const own = PERSONAS[GOD_ID[(key.match(/^(?:POSITION|GOD) ([a-z]+)/) || [])[1]]];
    for (const p of Object.values(PERSONAS)) if (p !== own && new RegExp(`\\b${p}s?\\b`).test(t)) F(`names the ${p} (chart invariance)`);
  }
}
function starChecks({ key, kind, text: t }, F) {
  const id = (key.match(/^STAR ([a-z]+) ·/) || [])[1]; const tail = key.split(' · ')[1] || '';
  if (/\bsits? in your\b/i.test(t)) F('G0: a guest visits, it never sits in your seat');
  { let m; if ((m = t.match(/\b(Early|Rising|Home|Late) Chapter\b/))) F(`H1 test 5: "${m[0]}" inside a sentence; say the ages and the part of life`);
    if ((m = t.match(/\b(guests?|gates?|pillars?|branch(es)?|stems?|bonds?)\b/i))) F(`H1 test 5: the system word "${m[0]}" inside a sentence`);
    if (/\w: [a-z]/.test(t)) F('H1 test 3: a colon inside a sentence');
    if (kind !== 'star_line' && kind !== 'star_void' && sents(t).some((x) => words(x) <= 4)) F('H1 test 3: a sentence of four words or fewer'); }
  if (/\bseats?\b/i.test(t) && id !== 'kongwang' && !/star_void/.test(key)) F('"seat" belongs to the Empty Seat only');
  if (id === 'kongwang' && (t.match(/\bempty seat\b/gi) || []).length > 1) F('H2: the Empty Seat image at most once');
  for (const n of GUEST_NAMES) if (new RegExp(`\\b${n}\\b`, 'i').test(t)) F(`names a guest ("${n}"); the card shows the name`);
  if (/^arriving\.year$/.test(tail) && /\b(this|next|last) year\b/i.test(t)) F('a year unit reads true for any of five years: no this/next/last year');
  // P-2 A: the reader is the subject of the first clause ("Your next decade puts…" made the decade the subject)
  if (tail === 'arriving.decade.now' && !/^(In this decade|This decade),? you\b/.test(t)) F('P-2: a decade-now unit opens "In this decade you" or "This decade you"');
  if (tail === 'arriving.decade.coming' && !/^In your next decade,? you\b/.test(t)) F('P-2: a decade-coming unit opens "In your next decade you"');
  if (tail === 'arriving.year') {
    // ST-6 A: one row per guest under a label that holds every year it visits, so the unit reads true for one year or several
    if (/\b(that|the|this|each|every) year\b/i.test(t)) F('ST-6: a year unit reads true under one year or several: no "that year" or "the year"');
    if (!/^(You\b|(In|Over|During|Through|Across|All through) (\S+ ){1,4}?you\b)/.test(t)) F('P-2: a year unit opens on the reader, or on a short time phrase and then "you"');
  }
  { let m; // ST-2 A: a span phrase is true at both ends of its span
    if ((m = t.match(/\b(later years|working years|working life)\b/i))) F(`ST-2 "${m[0]}"`);
    if (/^reading\.month\./.test(tail) && /\byour twenties\b/i.test(t) && !/\b(teens|thirties)\b/i.test(t)) F('ST-2: "your twenties" alone in a Month reading; say the teens or the thirties with it');
    // MINOR N45: hedges the ban list did not hold ("the people around you can follow" is not the reader's "you can")
    if ((m = t.match(/\b(often|at times)\b/i) || t.match(/(?<!around )\byou (both )?can\b/i))) F(`N45 "${m[0]}"`);
    if (/^arriving\./.test(tail) || tail === 'line.arriving') {
      if ((m = t.match(P2))) F(`P-2 "${m[0]}": nothing is brought to the reader, and no decade or year acts`);
      if ((m = t.match(/\b(paid|pay|exams?|applications?|line of work|seniors?|older hands|admirers?)\b/i))) F(`ST-7 "${m[0]}": a decade or year unit holds at any age`);
    }
    if (tail === 'line.arriving' && (m = t.match(/\b(decade|years?|next)\b/i))) F(`ST-4 time word "${m[0]}" in a decade chip; the label gives the decade`);
    if (/^reading\.day\.(now|lived)$/.test(tail) && (m = t.match(/\b(partner|partnership|couples?)\b/i))) F(`P-1 "${m[0]}" in a now or lived Day reading`);
    if (id === 'hongluan' && tail !== 'line' && (m = t.match(/\b(admirers?|attention|who gets close|who comes near)\b/i))) F(`ST-1 "${m[0]}"`);
    if (/star_void/.test(key) && (m = t.match(/\b(late|later|early)\b/i))) F(`ST-3 time word "${m[0]}": the note speaks of size, not time`);
    // re-score corrective batch (2026-12-04), rules 1, 2, 4 and 7
    if (tail === 'arriving.year' && (m = t.match(/\b(that year|in a year it visits|in a year like this|during that time|over those months)\b/i))) F(`RS-2 time opener "${m[0]}" in a year unit`);
    { const n = sents(t).filter((x) => /, and you\b/.test(x)).length; if (n > 1) F(`RS-1 ", and you" in ${n} sentences of one unit (max 1)`); }
    if (/^reading\.day\./.test(tail) && (m = t.match(/\blate thirties\b/i))) F(`RS-4 "${m[0]}" in a Day Gate reading; the gate opens in the mid-thirties`);
    if (/^reading\.hour\./.test(tail) && (m = t.match(/\bfifties\b/i))) F(`RS-4 "${m[0]}" in an Hour Gate reading; the gate opens in the late forties and has no upper end`);
    if (/star_void/.test(key) && (m = t.match(/\b(because|since)\b/i))) F(`RS-7 reason clause "${m[0]}" in an Empty Seat note`);
  }
  const m = tail.match(/^reading\.(year|month|day|hour)\.(lived|now|coming)$/);
  if (m) {
    if (!GATE_WORDS[m[1]].test(t)) F(`the ${m[1]} gate is not named in words (${GATE_WORDS[m[1]].source})`);
    if (m[2] === 'lived' && !/\b(was|were|had|did|gave|took|made|came|grew|kept|left|ran|knew|felt|learned|learnt|found|spent|got|brought|taught|meant|\w+ed)\b/i.test(t)) F('a lived unit uses the past tense');
    if (m[2] === 'coming' && (t.match(/\bwill\b/gi) || []).length > 1) F('a coming unit uses "will" at most once');
    if (/^(The|This) [A-Z]/.test(t) && /visits your/.test(t)) F('reads like the draft line');
  }
  if (kind === 'star_reading' && !/^STAR [a-z]+ · reading\./.test(key)) F('star_reading kind on a non-reading key');
}
const GUEST_NAMES = ['Noble Helper', 'Bright Scholar', 'Heavenly Guardian', 'Moon Mender', 'Rice Planter', 'Golden Courtier', 'Banner Captain', 'Red Matchmaker', 'Joyful Herald', 'Temple Poet', 'Post Rider', 'Blossom Charmer', 'Ram Warrior', 'Swift Hunter', 'Masked Actor', 'Lone Watcher', 'Quiet Hermit', 'Thunder Champion'];
const P2 = /\b(brings|reach(es)? you|finds? you|(decade|year) (is|was|has|carries|gives|puts|turns|makes|keeps|ties|warms|sharpens|softens|hardens|helps|sets|draws|quickens|takes|asks|lets|leaves|opens|holds|tests|teaches|shows|pulls|pushes|lifts|moves))\b/i;
const GATE_WORDS = {
  year: /\b(first home|as a child|childhood|growing up|school|younger than|young|early years)\b/i,
  month: /\b(teens|twenties|early thirties|first jobs?|study|at work|colleagues)\b/i,
  day: /\b(mid-thirties|thirties|partner|home|household)\b/i,
  hour: /\b(late forties|forties|fifties|people after you|younger people)\b/i,
};
units.forEach(check);
// R16 across every file given: no one closing opener (the last sentence's first four words) more than six times among the readings,
// and "You get the most from" at most twelve times in all
{ const op = {}; let most = 0;
  for (const u of units) { if (u.kind !== 'star_reading' && u.kind !== 'star_arriving') continue; const s = sents(u.text); const last = (s[s.length - 1] || '').toLowerCase(); const k = (last.match(/[a-z']+/g) || []).slice(0, 4).join(' '); (op[k] ||= []).push(u.key); if (/^you get the most from/.test(last)) most++; }
  for (const [k, v] of Object.entries(op)) if (v.length > 6) fails.push(`R16: ${v.length} closes open "${k}" (max 6): ${v.slice(0, 4).join(', ')}…`);
  if (most > 12) fails.push(`R16: "You get the most from" closes ${most} units (max 12)`); }
// P-4 A (owner 2026-12-01), on the whole corpus (--all): per gate and tense, and among the year units, no opener leads more than a
// third of the group; "You still" closes at most a third of a lived group; the year units have four openers or more. Not applied
// to the decade units, which have one ruled opener (next decade) or two (this decade). An opener is the longest phrase of the bank
// that leads the text (mirrored phrases count as one), else the text's first four words; the bank is batch_build.py's.
const OPENER_BANK = ['as a child', 'growing up', 'in class and in your first home', 'in your first home', 'in your early years', 'in these early years', 'right now',
  'at school and at home|at home and at school', 'at school',
  'from your late teens into your early thirties', 'between your late teens and your early thirties', 'from your late teens', 'once you reach your late teens',
  'when study and first jobs begin', 'as study and first jobs begin', 'in study and in your first jobs', 'through your twenties and early thirties',
  'in your years of study and first jobs', 'as a student and in your first jobs', 'through study and your first jobs', 'in study and at work|at work and in study',
  'in study, at work and among friends', 'in class or at work', 'where you study or work', 'with colleagues and friends', 'with classmates, colleagues and friends',
  'these days at home', 'these days', 'from your mid-thirties into your forties', 'from your mid-thirties', 'in your late thirties and forties',
  'once you reach your mid-thirties', 'in the home you build after your mid-thirties', 'since your mid-thirties', 'at home (in )?these years', 'under your own roof',
  'across your mid-thirties and forties', 'through your mid-thirties and forties', 'at home in your late thirties and forties',
  'from your late forties on', 'from your late forties', 'once you reach your late forties', 'in your late forties and after', 'when you come to your late forties',
  'since your late forties', 'at this stage( of life)?', 'with the people after you', 'in the years after your late forties', 'once you were past your late forties',
  'through your twenties', 'in a year it visits', 'in a year like this', 'over those months', 'during that time'];
const opener = (t) => { let best = null;
  for (const b of OPENER_BANK) { const m = t.match(new RegExp(`^(${b})\\b`, 'i')); if (m && (!best || m[1].length > best[1].length)) best = [b, m[1]]; }
  return best ? best[0] : (t.toLowerCase().match(/[a-z']+/g) || []).slice(0, 4).join(' '); };
if (ALL) { const groups = {};
  for (const u of units) { const tl = (u.key.match(/^STAR [a-z]+ · (reading\.\w+\.\w+|arriving\.year)$/) || [])[1]; if (tl) (groups[tl] ||= []).push(u); }
  for (const [tl, list] of Object.entries(groups)) { const lim = Math.floor(list.length / 3); const by = {};
    for (const u of list) (by[opener(u.text)] ||= []).push(u.key);
    for (const [o, v] of Object.entries(by)) if (v.length > lim) fails.push(`P-4 ${tl}: "${o}" opens ${v.length} of ${list.length} (max ${lim}): ${v.slice(0, 4).join(', ')}…`);
    if (tl === 'arriving.year' && Object.keys(by).length < 4) fails.push(`P-4 arriving.year: ${Object.keys(by).length} openers among the year units (four or more)`);
    if (/\.lived$/.test(tl)) { const ys = list.filter((u) => /^You still\b/.test(sents(u.text).pop() || '')); if (ys.length > lim) fails.push(`P-4 ${tl}: "You still" closes ${ys.length} of ${list.length} (max ${lim})`); } } }
// Final pass item 2 (owner 2026-12-01), on the whole corpus (--all): at most three year units contain "than usual"
if (ALL) { const yu = units.filter((u) => /^STAR [a-z]+ · arriving\.year$/.test(u.key) && /\bthan usual\b/i.test(u.text)).map((u) => u.key);
  if (yu.length > 3) fails.push(`FP-2 arriving.year: "than usual" in ${yu.length} year units (max 3): ${yu.slice(0, 4).join(', ')}…`); }
// no five-word run shared by two units of one page, or by a chapter unit and its seat's domain units
const runs = (t) => { const ws = (t || '').toLowerCase().match(/[a-z']+/g) || []; const r = new Set(); for (let i = 0; i + 5 <= ws.length; i++) { const x = ws.slice(i, i + 5).join(' '); if (!/\b(teens|twenties|thirties|forties|fifties|sixteen)\b/.test(x)) r.add(x); } return r; };
const byPage = {}; for (const u of units) (byPage[u.page] ||= []).push(u);
for (const list of Object.values(byPage)) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
  const a = runs(list[i].text); for (const x of runs(list[j].text)) if (a.has(x)) { fails.push(`${list[i].key} and ${list[j].key}: shared run "${x}"`); break; }
}
let DOM = null; try { DOM = (await import(ROOT + 'Elementum_App/src/content/domains.js')).DOMAINS_CONTENT; } catch { /* the app content is optional */ }
let POS = null; try { POS = (await import(ROOT + 'Elementum_App/src/content/positions.js')); } catch { /* optional */ }
if (DOM) for (const u of units) {
  const id = (u.key.match(/^POSITION ([a-z_]+) ·/) || [])[1]; if (!id || !DOM.seats?.[id]) continue;
  const mine = runs(u.text);
  for (const [d, du] of Object.entries(DOM.seats[id].domains || {})) for (const [k, t] of Object.entries(du)) for (const x of runs(t)) if (mine.has(x)) { fails.push(`${u.key}: shares "${x}" with its ${d}.${k} domain unit`); break; }
}
if (fails.length) { console.log(fails.join('\n')); console.log(`\n${fails.length} problem(s) across ${units.length} units.`); process.exit(1); }
console.log(`PASS: ${units.length} units clean.`);
