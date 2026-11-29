// ===================================================================
// ELEMENTUM · qa-seat-gate — the seat readings' gate (owner AU-12 A, 2026-11-29)
// ===================================================================
// The seat card's fields for all 70 seats (POSITION station): teaser, reading, domain_readings, relations, the two turn
// lines, the shadow and the health line. The defline is locked naming and not gated here.
//   node tools/qa-seat-gate.mjs                     the station as it stands (npm run check)
//   node tools/qa-seat-gate.mjs --with out.json     the station with a writer's units laid over it ({ units: [{ key, text }] })
//   --only <file>                                   report only problems on the overlay's keys
//   --au34                                          report only AU-3 and AU-4 (marriage, children, the people list, endings)
// Laws: REA_16 §2c budgets and voice (no colon, semicolon or dash, at most two commas a sentence, whole sentences, no
// hedge, no "you can", no fate word, British spelling); the humanized rules (H1–H5: the reader acts, no system word, no
// chapter as a subject); AU-3 (no marriage, spouse or in-laws, no children or heirs stated as fact; Q10's people
// range not printed as one fixed list); AU-4 (no death, estate, inheritance, grief or lifespan framing); AU-12 (advice
// only in the turn lines, mid-sentence included; one claim per field: no five-word run shared by two fields of one seat;
// Month seats for a reader of 18 to 34); AU-3 at the Day Gate (no partner asserted, counted or ended); Q10 gender-neutral.
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';

const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ST = path.resolve(HERE, '../../Reading/Database/templates/by_axis/json/POSITION') + '/';
const argv = process.argv.slice(2); const opt = (n) => { const i = argv.indexOf('--' + n); return i >= 0 ? argv[i + 1] : null; };
const overlay = {}; if (opt('with')) for (const f of opt('with').split(',')) for (const u of JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).units) overlay[u.key] = u.text;
const ONLY = argv.includes('--only');
// --au34: report only the AU-3 and AU-4 problems (npm run check, while the owner settles when the other twelve rulings land)
const AU34 = argv.includes('--au34');

const BUDGET = { teaser: [10, 30], reading: [55, 85], domain_readings: [35, 60], relations: [30, 55], turn_catalyst: [10, 30], turn_friction: [10, 30], shadow_line: [10, 30], health_line: [10, 30] };
const words = (t) => (t.match(/[A-Za-z’']+/g) || []).length;
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
const IMPERATIVE = /^(Take|Give|Keep|Let|Ask|Say|Tell|Choose|Pick|Name|Write|Set|Put|Hold|Leave|Make|Build|Start|Stop|Finish|Spend|Save|Share|Trust|Rest|Plan|Check|Learn|Hire|Be|Unclench|Collect|Explain|Publish|Teach|Watch|Listen|Wait|Slow|Speak|Bring|Call|Offer|Accept|Treat|Skip|Drop|Add|Find|Show|Lead|Follow|Join|Try|Turn|Open|Count|Mark|Note|Book|Protect|Guard|Match|Answer|Return|Agree|Decide|Commit|Sleep|Eat|Walk|Move|Breathe|Look|Read|Use|Do|Go|Come|Sit|Stand|Stay|Send|Hand|Pay|Notice|Remember|Practise|Practice|Honour|Aim|Invest|Earn|Refuse|Welcome|Visit|Celebrate|Thank|Forgive|Mend|Repair|Clear|Schedule|Budget|Train|Reach|Pause|Guard|Fold|Deserve|Retire|Bank|Lean|Invite|Seek|Value|Respect|Own|Claim|Allow|Protect|Feed|Cook|Host|Call|Phone|Let)\b/;
const US = /\b(honor\w*|favor\w*|neighbor\w*|center(s|ed)?|apologiz\w+|traveling|traveled|traveler|candor|polariz\w+|organiz\w+|enroll|program(s)?|cozy|checkbook\w*|judgment\w*|color\w*|behavior\w*|labor(s|ed|ing|er|ers)?|harbor\w*|rumor\w*|savor\w*|endeavor\w*|realiz\w+|recogniz\w+|prioritiz\w+|criticiz\w+|apologize\w*|defense|offense|gray|mom|catalog)\b/;
const RULES = [
  [/[—–;:]/, 'punctuation (no colon, semicolon or dash)'],
  [/\b(may|might|perhaps|probably|possibly|likely|tends? to|often|usually|sometimes)\b/i, 'hedge'],
  [/\byou can\b/i, '"you can"'],
  [/\b(destiny|destined|fate|fated|lucky|luck|fortunes?|verdict|karma|cosmic|universe)\b/i, 'fate word'],
  [/\broom\b/i, '"room" (rationed)'],
  [/\b(gates?|seats?|stems?|branch(es)?|pillars?|palace|ten gods?|bazi|day master)\b/i, 'system word'],
  [/\bthe (Twin|Rival|Artisan|Virtuoso|Horizon|Steward|General|Magistrate|Alchemist|Sage)s?\b/, 'character name'],
  [/\b(he|she|his|hers|him|himself|herself)\b/i, 'gendered word (Q10)'],
  [/\bher\b/i, 'gendered word (Q10)'],
  [/\b(marry|married|marries|marrying|marriage|wedding|wed|vows?|spouse|husband|wife|wives|husbands|in-laws?|engagement ring)\b/i, 'marriage stated (AU-3)'],
  [/\b(your (children|kids|son|daughter|sons|daughters|grandchildren)|grandchildren|grandkids|heirs?|descendants?|children raised)\b/i, 'children or heirs stated as fact (AU-3)'],
  [/children or younger relatives or someone you train/i, 'the fixed people list (AU-9)'],
  [/\b(death|die|dies|dying|dead|funeral|grave|grief|grieve|grieving|mourn\w*|estate|inherit\w*|inheritance|lifespan|outlive\w*|deathbed|bury|buried|after you are gone|when you are gone|final years|last years|end of your life|to the end of your days|(?<!through )to the end(?! of (a|an|the|each|every|this|that)\b)|legacy|succession plan|keeps? you young|stays? young|outlast people|the ones who remain|late companions?|rarer than being missed)\b/i, 'death, estate or lifespan framing (AU-4)'],
  [/\b(illness|disease|diagnos\w*|surgery|cancer|symptom\w*|medication|medicine|cure[sd]?|nervous system|pain(ful)?|hurts?|stings?|wince\w*|agony|aches?)\b/i, 'medical or pain word'],
  [/\b(delve|tapestry|testament|pivotal|crucial|intricate|seamless|foster|underscore|showcase|leverage|vibrant|realm|unlock|elevate|resonat\w*|navigate|landscape|journey)\b/i, 'stock word'],
];
// AU-12: advice in the middle of a sentence ("so let it show", "so trust the strange teachers") and an order opening on a
// verb the list above cannot hold without catching description ("Balance it", "State that condition")
const MID_ADVICE = /\bso (let|learn|explain|trust|claim|make|keep|take|give|ask|tell|choose|hire|serve|treat|try|pick|bank|put|leave|stop|start|build|protect|guard|forgive|collect|show|share|spend|save|hold|say|teach|publish|write|balance|unclench|settle) (it|them|that|the|a|an|your|yourself|to|only|one|people|others|each|every|this|those|these|what|how|when|someone|time)\b/i;
const OPEN_ORDER = /^(Balance|State|Settle|Serve) (it|them|that|this|your|the)\b/;
// AU-3 at the Day Gate: "a partner", singular, never asserted ("your partner"), counted ("partners") or ended
const DAY_PARTNER = /\b(your partner|partners|relationships|the two of you|you both|both of you)\b/i;
// AU-12: Month seats speak to a reader of 18 to 34, never a finished career
const FINISHED = /\b(you built your working life|your working life (was|has been)|over your career|you have (built|spent|led) (a|your) (career|working life)|your career (was|has been))\b/i;
const runs = (t) => { const ws = t.toLowerCase().match(/[a-z’']+/g) || []; const r = new Set(); for (let i = 0; i + 5 <= ws.length; i++) r.add(ws.slice(i, i + 5).join(' ')); return r; };

const fails = []; let n = 0;
for (const f of fs.readdirSync(ST).filter((x) => x.endsWith('.json')).sort()) {
  const seat = f.slice(0, -5); const c = JSON.parse(fs.readFileSync(ST + f, 'utf8')).candidates;
  const fields = [];
  for (const k of ['teaser', 'reading', 'relations', 'turn_catalyst', 'turn_friction', 'shadow_line', 'health_line']) if (typeof c[k] === 'string') fields.push([k, k]);
  for (const d of Object.keys(c.domain_readings || {})) fields.push([`domain_readings.${d}`, 'domain_readings']);
  const units = fields.map(([p, kind]) => { const key = `POSITION ${seat} · ${p}`; const text = overlay[key] ?? (p.startsWith('domain_readings.') ? c.domain_readings[p.split('.')[1]] : c[p]); return { key, kind, text, mine: key in overlay }; });
  for (const u of units) {
    n++; const F = (m) => { if (!ONLY || u.mine) fails.push(`${u.key}: ${m}`); };
    const t = u.text || ''; if (!t.trim()) { F('empty'); continue; }
    const w = words(t); const [lo, hi] = BUDGET[u.kind]; if (w < lo || w > hi) F(`${w} words (${lo}-${hi})`);
    const s = sents(t); if (s.join(' ').length + 1 < t.trim().length - 1) F('text outside a sentence');
    if (s.some((x) => (x.match(/,/g) || []).length > 2)) F('more than two commas in a sentence');
    if (s.some((x) => (x.match(/[A-Za-z’']+/g) || []).length <= 3)) F('a sentence of three words or fewer');
    for (const [re, name] of RULES) { const m = t.match(re); if (m) F(`${name} "${m[0]}"`); }
    const us = t.match(US); if (us) F(`American spelling "${us[0]}"`);
    if (/\b(Your|The) (Early|Rising|Home|Late) Chapter (is|was|brings|carries|holds|gives|makes|turns|opens|asks)\b/.test(t)) F('a chapter as the subject');
    if (!['turn_catalyst', 'turn_friction'].includes(u.kind) && s.some((x) => IMPERATIVE.test(x) || OPEN_ORDER.test(x) || MID_ADVICE.test(x) || /\bshould\b/i.test(x))) F('advice outside the turn lines (AU-12)');
    if (seat.includes('_day_')) { const m = t.match(DAY_PARTNER); if (m) F(`a partner asserted, counted or ended at the Day Gate (AU-3) "${m[0]}"`); }
    if (seat.includes('_month_')) { const m = t.match(FINISHED); if (m) F(`a finished career on a Month seat (AU-12) "${m[0]}"`); }
    const you = s.filter((x) => /\b(you|your)\b/i.test(x.split(/\s+/).slice(0, 8).join(' ')) || IMPERATIVE.test(x)).length;
    if (you * 2 < s.length) F('the reader is the subject of under half the sentences');
  }
  for (let i = 0; i < units.length; i++) for (let j = i + 1; j < units.length; j++) {
    if (ONLY && !units[i].mine && !units[j].mine) continue;
    const a = runs(units[i].text || ''); for (const x of runs(units[j].text || '')) if (a.has(x)) { fails.push(`${units[i].key} and ${units[j].key}: one claim twice, shared run "${x}" (AU-12)`); break; }
  }
}
if (AU34) fails.splice(0, fails.length, ...fails.filter((f) => /\(AU-3\)|\(AU-4\)|fixed people list/.test(f)));
if (fails.length) { console.log(fails.join('\n')); console.log(`\n${fails.length} problem(s) across ${n} seat units.`); process.exit(1); }
console.log(`PASS: ${n} seat units clean${AU34 ? ' of AU-3 and AU-4' : ''}.`);
