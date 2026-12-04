// Moved here from ComparativeAnalysis/Prompts/out/handoff/2026-11-14-domains-rulings/gate.mjs (2026-11-29, Domains open item 7),
// so every later Domains edit is gated by npm run check through tools/qa-domains-gate.mjs. Added since: the re-audit
// rulings AU-2, AU-3, AU-4, AU-5, AU-6, AU-9, AU-13 (owner 2026-11-29). Those run only when asked for, until their content
// lands: DOMAINS_GATE_AU=all (every AU rule) or a list ("3,4"); tools/qa-domains-gate.mjs sets it from --au / --au=3,4.
// THE DOMAINS + BLUEPRINT gate, the rulings round (owner R1–R17, G1, MN all A, 2026-11-14). node gate.mjs <file.json> [more.json …]
// A content file is { units: [{ key, kind, page, family, text }] }. It keeps every check of the depth gate
// (2026-10-21-domains-blueprint/gate.mjs): budgets, punctuation and bans, the prediction law, the reader as the subject
// of the last sentence, tense by key, chart invariance, and no five-word run shared by two units of one page.
// It adds the rulings:
//   R10  a seat's units in one domain (headline, How you are, lived, past, ahead) are one page: no shared five-word run
//   R11  a gap line claims no loss
//   R12  a Love ahead beat states no shared home as fact
//   R13  a past version (.lived_past) is in the simple past: no "since", "so far", "have been"
//   R14  no "at least once" or "more than once"
//   R15  a unit keyed by a character never uses another character's reserved words (verbs.json); a Day or Hour seat
//        beat uses at least one of its own character's words
//   R16  at most one in eight units of one family closes on ", and you" (so a page rarely shows two); decade lines never restate "these years";
//        no opening shared by more than two units of a frame family (missing, need, seen)
// Added 2026-12-03 with the Domains rewrite batch (Beta 1 content audit, owner AD-ALL A and CS-ALL A, 2026-12-01). Always on:
//   P-4    no sentence of a How you are recognition opens on Because or Since
//   P-1    a Day-seat beat outside Love that is read now or as lived (recognition, lived, lived_past), a Family decade
//          line and a Family year line state no household, no "your home is" and no "with a partner" as fact
//   DOM-2  an Hour-seat beat and an Hour gap row hold none of "affairs", "arrangement(s)", "set aside for", "learn only
//          later", "go where you direct", "papers"
//   DOM-6  a bond's .lived_past version is in the simple past (R13), and never prints beside its other versions
// Added 2026-12-04 with the Domains corrective batch (the re-score corrective, owner option A, 2026-12-01). Always on:
//   P-1    (re-score rule 1) a past or present Day-seat or Day Gate sentence (a Day-seat beat other than ahead, a bond line
//          with the Day Gate other than its coming version, a Day gap row, a Day year-bond line; the Love domain excepted)
//          that states a partner, a relationship or a household as the reader's fact (FACT, the pattern of
//          domains/rescore/batch/measure.py) fails unless it opens on the conditional above
//   DOM-3  (re-score rule 4) no domain unit (a seat beat, a pattern line) closes on a "you do best / at your best / stay
//          well / last longest when" sentence (BEST, the pattern of measure.py; a past fact and a worst-when excepted)
//   note   the Domains notes (tpl_domains domain_note.*, kind note), person first (re-score rule 6)
// Added 2026-12-04 with the Domains final pass (the corrective pass after the second re-score). Always on:
//   item 4 a decade line's two sentences do not both open on "You" (measure.py's opener, "You" as a word; "Your" is not it)
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const files = process.argv.slice(2).filter((a) => a.endsWith('.json')); const C = { units: [], _approved: [] };
for (const f of files) { const j = JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')); C.units.push(...(j.units || [])); C._approved.push(...(j._approved || [])); }
const VERBS = JSON.parse(fs.readFileSync(HERE + 'verbs.json', 'utf8'));
const words = (t) => (t.match(/[A-Za-z']+/g) || []).length;
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
// [words lo, hi, sentences lo, hi]
const BUDGET = {
  // the domain units (the 2026-10-17 domains gate)
  headline: [3, 12, 1, 1], recognition: [30, 65, 2, 3], lived: [22, 50, 2, 2], lived_past: [22, 50, 2, 2], ahead: [20, 55, 2, 2],
  decade: [18, 45, 1, 2], gap: [14, 32, 1, 1], pattern: [14, 32, 1, 1], fused: [10, 24, 1, 1], unruled: [20, 45, 1, 2], waiting: [20, 45, 1, 2],
  // the Blueprint and By-year units (the depth gate)
  structure: [22, 50, 2, 3], structure_rule: [18, 45, 2, 2], status: [12, 36, 1, 2], rescue: [12, 30, 1, 1],
  strongest: [12, 32, 1, 1], missing: [22, 45, 2, 2], season: [30, 60, 2, 3], season_need: [14, 32, 1, 1], seen: [9, 22, 1, 1], seen_close: [6, 16, 1, 1],
  bond: [12, 30, 1, 1], bond_none: [12, 30, 1, 1], pattern_bp: [14, 32, 1, 1], year_domain: [14, 30, 1, 1],
  // the Domains notes (re-score rule 6, 2026-12-04) and the Day year-bond lines walked for P-1
  note: [6, 24, 1, 1], year_bond: [12, 30, 1, 1],
};
const HEADLIKE = new Set(['headline']);
const BAN = [/[—–;]/, /\b(room|verdict|legitimate|institutional|destiny|destined|fate|fated|karma|cosmic|universe|palace|pillars?|ten gods?|bazi|day master|luck|lucky|luckily)\b/i,
  /\b(delve|tapestry|testament|pivotal|crucial|intricate|robust|seamless|foster|underscore|showcase|leverage|vibrant|nestled|profound|realm|unlock|elevate|resonat\w*|navigate|landscape|journey)\b/i,
  /\b(trauma|trigger|boundaries|attachment style|regulate|nervous system)\b/i, /\bahead of\b/i, /,\s+so\b/i, /[一-鿿]/, /\d/, /[$£€%]/,
  /\b(illness|disease|cancer|diagnos\w*|surgery|death|die|dies|died|dying|divorce\w*|miscarr\w*|bankrupt\w*|accident\w*|curse\w*|doom\w*|misfortune|disaster)\b/i,
  /\b(may|might|perhaps|probably|likely|should|often|sometimes|usually)\b/i, /\b(you may feel|tends? to)\b/i,
  /\b(he|she|his|her|hers|him|husband|wife|boyfriend|girlfriend|brother|sister|mother|father|son|daughter)\b/i,
  /\b(old age|to the end|elderly|retire(d|ment)?|sore|stiff|aching|aches|ache|pain|painful|injur\w*|hurt|hurts)\b/i,
  /\b(at least once|more than once|at least one|more than one)\b/i]; // R14
const IMP = /^(Let|Keep|Ask|Take|Give|Make|Pick|Choose|Try|Say|Spend|Set|Put|Hand|Allow|Leave|Stop|Start|Go|Do|Don't|Find|Tell|Trust|Show|Read|Write|Call|Sit|Sleep|Eat|Share|Save|Send|Stay|Wait|Hold|Use|Offer|Finish|Listen|Learn|Rest|Step|Speak|Remember|Notice|Look|Watch|Protect|Guard|Build|Fix|Price|Marry|Audit|Name|Hire|Join|Chase|Enter|Accept|Close|Expect|Seek|Avoid|Embrace|Welcome|Beware)\b/;
const PERSONAS = { 比肩: 'Twin', 劫财: 'Rival', 食神: 'Artisan', 伤官: 'Virtuoso', 偏财: 'Horizon', 正财: 'Steward', 七杀: 'General', 正官: 'Magistrate', 偏印: 'Alchemist', 正印: 'Sage' };
const GOD_ID = { bijian: '比肩', jiecai: '劫财', shishen: '食神', shangguan: '伤官', piancai: '偏财', zhengcai: '正财', qisha: '七杀', zhengguan: '正官', pianyin: '偏印', zhengyin: '正印' };
const STRUCT_GOD = { zhengguan: '正官', qisha: '七杀', zhengcai: '正财', piancai: '偏财', zhengyin: '正印', pianyin: '偏印', shishen: '食神', shangguan: '伤官', jianlu: '比肩', yueren: '劫财', yuejie: '劫财' };
const ownerOf = (key) => { const m = key.match(/^(?:POSITION|GOD) ([a-z]+)/); if (m) return PERSONAS[GOD_ID[m[1]]]; const s = key.match(/^STRUCTURE ([a-z]+)_ge\b/); return s ? PERSONAS[STRUCT_GOD[s[1]]] : null; };
const has = (t, w) => new RegExp(`\\b${w.replace(/ /g, '\\s+')}`, 'i').test(t);
const ANDYOU = (t) => /,\s+and\s+(\S+\s+){0,2}(you|your)\b/i.test(sents(t).slice(-1)[0] || '');
// P-1 (re-score rule 1): FACT and the conditional openers are measure.py's (domains/rescore/batch), word for word
const FACT = /\b(the relationship|inside the relationship|in a relationship|the romance|in the romance|for two|neither of you|either of you|the one you love|the person you love|(the )?people you (live|lived) with|the people at home|nobody at home|shared accounts|households?|home you share|home you made with|life you share with|your life with a partner|with a partner(?! who)|a partner (thinks|can|could|brings|backing|and the|and your)|kept a partner|keeping a partner|held a partner|holding a partner|give a partner|bring a partner|a partner met|your home life runs|home life fills|love and your money|in one pot)\b/i;
const CONDITIONAL = /^(If|In a shared|With a partner|When you (have|share|live with)|Any home you share|Wherever you live)\b/;
// DOM-3 close (re-score rule 4): measure.py's BEST
const BEST = /\byou (\w+ ){0,3}?(do best|best|better|longest|strongest|sharpest|healthiest|steadiest|at your best|your best|your finest|stay well|keep well|well) (when|with|where|in|on|once|if|after|under|by|while|beside|among|around|as|through|whenever|at|from|for|inside)\b|\b(at (its|your) best|stays? well) (when|with|in|on|once|if|after)\b/i;
const AUSET = new Set((process.env.DOMAINS_GATE_AU || '').split(',').map((x) => x.trim()).filter(Boolean));
const au = (n) => AUSET.has('all') || AUSET.has(String(n));
const fails = []; const units = C.units;
function check(u) {
  const { key, kind, text: t } = u; const F = (m) => fails.push(`${key} [${kind}]: ${m}`);
  if (!BUDGET[kind]) return F('unknown kind');
  if (typeof t !== 'string' || !t.trim()) return F('missing');
  const tt = t.replace(/\{(\w+)\}/g, 'Wood');
  const [lo, hi, smin, smax] = BUDGET[kind]; const w = words(tt), s = sents(tt);
  if (w < lo || w > hi) F(`${w} words (${lo}-${hi})`);
  if (s.length < smin || s.length > smax) F(`${s.length} sentences (${smin}-${smax})`);
  if (s.join(' ').length + 1 < tt.trim().length - 1) F('text outside a sentence (missing final stop?)');
  for (const re of BAN) { const m = tt.match(re); if (m) F(`banned "${m[0]}"`); }
  if (/:/.test(tt)) F('colon');
  s.forEach((x, i) => { const c = (x.match(/,/g) || []).length; if (c > 2) F(`sentence ${i + 1} has ${c} commas`); if (IMP.test(x)) F(`sentence ${i + 1} reads as advice`); });
  const last = s[s.length - 1] || '';
  const readerLast = /^(\S+ ){0,3}you\b/i.test(last) || /^[^,]{0,45},\s+you\b/.test(last) || /^(Your|What you)\b/.test(last) || /,\s+(and|but)\s+(\S+ ){0,2}you\b/i.test(last);
  // a Domains note (re-score rule 6) may also have the reader's own life as its subject ("From here your work goes …")
  const noteLast = kind === 'note' && /^(\S+ ){0,3}your\b/i.test(last);
  if (!HEADLIKE.has(kind) && !readerLast && !noteLast && !(C._approved || []).includes(key)) F('the reader is not the subject of the last sentence');
  if (!HEADLIKE.has(kind) && words(last) < 5) F('last sentence under five words');
  if (/\.(lived|lived_past)\b/.test(key) && /\bwill\b/i.test(tt)) F('"will" in a lived unit');
  if (/\.(ahead|coming)\b/.test(key) && /\bsince your\b/i.test(tt)) F('"since" in a coming unit');
  if (kind === 'lived_past' && /\b(since|so far|have been|has been|you have|you've|still)\b/i.test(tt)) F('a past version stays in the simple past (R13)');
  if (/· bond\..*\.lived_past$/.test(key) && /\b(since|so far|have been|has been|you have|you've|still)\b/i.test(tt)) F('a past version of a bond stays in the simple past (R13, DOM-6)');
  // the Beta 1 audit rulings (owner 2026-12-01)
  if (kind === 'recognition' && s.some((x) => /^(Because|Since)\b/.test(x))) F('a sentence of How you are opens on Because or Since (P-4)');
  if (/^POSITION \w+_day_\w+ · domain_climb\.(?!Love\.)\w+\.(recognition|lived|lived_past)$/.test(key) || /· decade_lines\.Family\./.test(key) || /· year_domain\.Family$/.test(key)) {
    const P1 = /\bhouseholds?\b(?!'s|’s| (bill|bills|chore|chores|job|jobs|budget|accounts?)\b)|\bhousehold['’]s\b|\byour home is\b|\bwith a partner\b(?! who\b)/i;
    const x = s.find((y) => P1.test(y) && !/^(If|In a shared|With a partner|When you (have|share|live with)|Any home you share|Wherever you live)\b/.test(y));
    if (x) F(`states a household or a partner as fact, "${x.match(P1)[0]}" (P-1)`);
  }
  // P-1 (re-score rule 1, 2026-12-04): a partner, a relationship or a household stated as fact, past or present, at the Day Gate
  if (/^POSITION \w+_day_\w+ · domain_climb\.(?!Love\.)\w+\.(headline|recognition|lived|lived_past)$/.test(key) || /^TEMPLATED tpl_depth · bond\.\w+\.[a-z_]*day[a-z_]*(\.lived|\.lived_past)?$/.test(key)
    || /^TEMPLATED tpl_depth · year_bond\.\w+\.day$/.test(key) || /domain_gaps\.(?!Love\.)\w+\.day$/.test(key)) {
    const x = s.find((y) => FACT.test(y) && !CONDITIONAL.test(y));
    if (x) F(`states a partner or a household as the reader's fact, "${x.match(FACT)[0]}" (P-1, re-score rule 1)`);
  }
  // DOM-3 (re-score rule 4, 2026-12-04): a domain unit never closes on the best-when shape
  if (/· domain_climb\.\w+\.(recognition|lived|ahead|lived_past)$/.test(key) || /^TG_PATTERN \w+ · domain_lines\./.test(key)) {
    const m = (last || '').match(BEST); if (m && !/\b(have|had|did|wear|wears|tire|tires)\b/i.test(m[0])) F(`closes on a best-when sentence, "${m[0]}" (DOM-3, re-score rule 4)`);
  }
  if (/^POSITION \w+_hour_\w+ · domain_climb\./.test(key) || /domain_gaps\.\w+\.hour$/.test(key)) { const m = tt.match(/\b(affairs|arrangements?|set(s|ting)? aside for|learn(s|ed)? only later|go(es)? where you direct|papers)\b/i); if (m) F(`settling for a time after, "${m[0]}" (DOM-2)`); }
  if (kind === 'gap' && /\b(less|fewer|lost|lose|missed|miss|neglect\w*|gave up|went without|cost|thinner|drifted)\b/i.test(tt)) F('a gap line claims no loss (R11)');
  if (/· domain_climb\.Love\.ahead$/.test(key) && /\b(a|your|the|one) (shared )?home\b|\bhome together\b|\bmove in\b|\blive together\b|\bset up house\b/i.test(tt)) F('a Love ahead beat states no shared home (R12)');
  if (kind === 'decade' && s.length === 2 && s.every((x) => /^You\b/.test(x))) F('both sentences of a decade line open on "You" (final pass, item 4)');
  if (kind === 'decade' && /\b(these|those) (ten )?years\b|\b(this|that) decade\b/i.test(tt)) F('a decade line never restates its period (R16)');
  // the re-audit rulings (owner AU-1 to AU-16 A, 2026-11-29)
  const dayHour = /^POSITION \w+_(day|hour)_\w+ · domain_climb\./.test(key) || /domain_gaps\.\w+\.(day|hour)$/.test(key) || /· bond\.\w+\.[a-z_]*(day|hour)/.test(key);
  if (au(3) && dayHour) { const m = tt.match(/\b(marry|married|marriage|wedding|vows?|spouse|in-laws?|partners|your partner|grandchildren|heirs?)\b|\byour children\b/i); if (m) F(`states "${m[0]}" as the reader's fact (AU-3)`); }
  // AU-3 at the Day Gate: no partner asserted ("the two of you"), and no Love past beat that counts partners or ends a bond (DB-001)
  const day = /^POSITION \w+_day_\w+ · domain_climb\./.test(key) || /domain_gaps\.\w+\.day$/.test(key) || /· bond\.\w+\.[a-z_]*day/.test(key);
  if (au(3) && day) { const m = tt.match(/\b(the two of you|you both|both of you|marrying)\b/i); if (m) F(`states "${m[0]}" as the reader's fact (AU-3)`); }
  if (au(3) && /^POSITION \w+_day_\w+ · domain_climb\.Love\.(lived|lived_past)$/.test(key)) { const m = tt.match(/\b(relationships|homes|the others|afterwards|faded|broke|stayed longest|with each of them|each of them)\b/i); if (m) F(`a Day Gate past beat counts partners or ends a bond, "${m[0]}" (AU-3, DB-001)`); }
  // AU-4 on every Domains and Blueprint unit: no lifespan, legacy or ending framing
  if (au(4)) { const m = tt.match(/\b(descendants?|legacy|succession|inherit\w*|estate|outliv\w*|outlast people|keeps? you young|stays? young|the ones who remain|late companions?|after you are gone|when you are gone)\b/i); if (m) F(`frames the reader's end, "${m[0]}" (AU-4)`); }
  // AU-5 (D-003, Beta 1 audit): the first clause of a decade line has the reader as its subject; ", and you" does not stand in for it there
  if (au(5) && kind === 'decade' && !(/^(\S+ ){0,3}you\b/i.test(s[0] || '') || /^[^,]{0,45},\s+you\b/.test(s[0] || ''))) F('a decade line opens on something other than the reader (AU-5, D-003)');
  if (au(5) && kind === 'decade') s.forEach((x, i) => { if (!(/^(\S+ ){0,3}you\b/i.test(x) || /^[^,]{0,45},\s+you\b/.test(x) || /,\s+(and|but)\s+(\S+ ){0,2}you\b/i.test(x))) F(`decade sentence ${i + 1} without the reader as its subject (AU-5)`); });
  if (au(9) && /than you went in\b/i.test(tt)) F('the "come out of … than you went in" frame (AU-9)');
  if (au(6) && kind === 'season_need') { const m = tt.match(/\b(branch(es)?|stems?|main stem|minor stem)\b|\b(lacks?|runs short|short of it|with (almost )?none|hardly any|gives (you )?(little|nothing)|offers (it )?(little|nothing))\b/i); if (m) F(`season need: "${m[0]}" (AU-6)`); }
  if (au(13) && /· bond\..*\.coming$/.test(key) && /\bwill\b/i.test(tt)) F('a coming bond line forecasts with "will" (AU-13, DOM-P2)');
  // chart invariance: a unit keyed by a character names no other character
  const own = ownerOf(key);
  if (own || /^(TEMPLATED|SEASON)/.test(key)) for (const p of Object.values(PERSONAS)) if (p !== own && new RegExp(`\\b${p}s?\\b`).test(tt) && !/^TG_PATTERN/.test(key)) F(`names the ${p} (chart invariance)`);
  // R15: no other character's reserved words; a Day or Hour seat beat uses its own
  if (own) {
    for (const [p, v] of Object.entries(VERBS)) if (p !== own && !p.startsWith('_')) for (const r of v.reserved) if (has(tt, r)) F(`uses the ${p}'s reserved "${r}" (R15)`);
    if (/^POSITION \w+_(day|hour)_\w+ · domain_climb\.\w+\.(recognition|lived|lived_past|ahead)$/.test(key) && !VERBS[own].own.some((x) => has(tt, x))) F(`uses none of the ${own}'s own words (R15)`);
  }
}
units.forEach(check);
// no five-word run shared by two units of one page (R10: a seat's units in one domain are one page)
const runs = (t) => { const ws = (t || '').toLowerCase().match(/[a-z']+/g) || []; const r = new Set(); for (let i = 0; i + 5 <= ws.length; i++) { const x = ws.slice(i, i + 5).join(' '); if (!/\b(teens|twenties|thirties|forties|fifties|sixteen|chapter)\b/.test(x)) r.add(x); } return r; };
// DOM-6: a bond's past version prints once the reader has left its later gate, and a coming line prints before the reader
// reaches its later gate, so the two share a page only when the past bond's later gate comes before the coming bond's
const GATE_N = { year: 0, month: 1, day: 2, hour: 3 };
const laterGate = (k, tense) => { const m = k.match(new RegExp(`· bond\\.\\w+\\.([a-z_]+)\\.${tense}$`)); return m ? GATE_N[m[1].split('_').pop()] : null; };
const neverTogether = (a, b) => { const p = laterGate(a, 'lived_past'), c = laterGate(b, 'coming'); return p != null && c != null && c <= p; };
const byPage = {}; for (const u of units) (byPage[u.page] ||= []).push(u);
// a lived beat and its past version never print together, so they may tell the same pattern
const pastPair = (a, b) => [a, b].sort().join('|').replace(/\.lived_past\|.*\.lived$|\.lived\|.*\.lived_past$/, '') !== [a, b].sort().join('|') && a.replace(/\.lived(_past)?$/, '') === b.replace(/\.lived(_past)?$/, '');
for (const list of Object.values(byPage)) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
  if (pastPair(list[i].key, list[j].key)) continue;
  const base = (k) => k.replace(/\.(lived|coming|lived_past)$/, ''); if (/· bond\./.test(list[i].key) && base(list[i].key) === base(list[j].key)) continue; // a bond's versions never print together
  if (neverTogether(list[i].key, list[j].key) || neverTogether(list[j].key, list[i].key)) continue;
  const a = runs(list[i].text); for (const x of runs(list[j].text)) if (a.has(x)) { fails.push(`${list[i].key} and ${list[j].key}: shared run "${x}"`); break; }
}
// AU-2 (R10 extended): a lived or past beat says what those years built, sharing at most two content words with How you are
const STOP = new Set('a an the and or but so of to in on at by for with from as is are was were be been being it its this that these those you your yours yourself not no than then too very just more most less some any each every all both one two first own same other such only also into over under about after before while when where which who what how why because if until up out off again here there can will would could have has had having get gets got make makes made keep keeps kept give gives gave take takes took come comes came go goes went late through chapter'.split(' ')); // "In your Late Chapter" spends no shared word (beats-c writer)
const cw = (t) => new Set(((t || '').toLowerCase().match(/[a-z’']+/g) || []).filter((w) => w.length > 2 && !STOP.has(w)));
if (au(2)) for (const list of Object.values(byPage)) { const rec = list.find((u) => u.kind === 'recognition'); if (!rec) continue; const R = cw(rec.text);
  for (const u of list) if (u.kind === 'lived' || u.kind === 'lived_past') { const shared = [...cw(u.text)].filter((w) => R.has(w)); if (shared.length > 2) fails.push(`${u.key} [${u.kind}]: retells How you are (${shared.join(', ')}); say what those years built (AU-2)`); } }
// AU-9: the Early Chapter frames, at most three Year Gate lived beats per domain on each
const yr = {}; for (const u of units) { const m = u.key.match(/^POSITION \w+_year_\w+ · domain_climb\.(\w+)\.lived$/); if (m) (yr[m[1]] ||= []).push(u); }
if (au(9)) for (const [d, list] of Object.entries(yr)) for (const fr of ['first home', 'older relative']) { const n = list.filter((u) => (u.text || '').toLowerCase().includes(fr)).length; if (n > 3) fails.push(`domain ${d}: "${fr}" in ${n} Early Chapter beats (at most three, AU-9)`); }
// R16: the close budget per family, and distinct openings in the frame families
const byFam = {}; for (const u of units) if (u.family) (byFam[u.family] ||= []).push(u);
for (const [fam, list] of Object.entries(byFam)) {
  if (list.length >= 4) { const n = list.filter((u) => ANDYOU(u.text)).length; const cap = Math.floor(list.length * 0.12); if (n > cap) fails.push(`family ${fam}: ${n} of ${list.length} units close on ", and you" (at most ${cap}, R16: a page shows up to six of a family, so at most one in eight may use it)`); }
  if (/^(missing|need|seen)/.test(fam)) {
    const open = {}; for (const u of list) { const o = (u.text.toLowerCase().match(/[a-z']+/g) || []).slice(0, 3).join(' '); (open[o] ||= []).push(u.key); }
    for (const [o, ks] of Object.entries(open)) if (ks.length > 2) fails.push(`family ${fam}: ${ks.length} units open "${o}" (at most two, R16)`);
    for (const fr of ['nobody inside it', 'your season asks for', 'you come across as']) { const n = list.filter((u) => u.text.toLowerCase().includes(fr)).length; if (n > 3) fails.push(`family ${fam}: "${fr}" in ${n} units (at most three, R16)`); }
  }
}
if (fails.length) { console.log(fails.join('\n')); console.log(`\n${fails.length} problem(s) across ${units.length} units.`); process.exit(1); }
console.log(`PASS: ${units.length} units clean.`);
