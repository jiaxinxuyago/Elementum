// Copied 2026-12-04 from ../../rescore/tools/law-check.mjs for the Life Chapters final pass: reads rescore3/batch.json and
// rescore3/batch-new-keys.json; rule 3 now reads the final pass's opener bank (item 1), and N3 "short of" is checked.
// Copied 2026-12-04 from ../../batch-tools/law-check.mjs for the re-score corrective batch: reads rescore/batch.json and
// rescore/batch-new-keys.json, and adds the rule-8 gate change (no element name after "on" at all) and the rule-3 check.
// Life Chapters rewrite batch (2026-12-03): the checks the section gate does not make, run over the station as it would
// stand after the batch (live text + batch.json + batch-new-keys.json). It reads only.
//   node batch-tools/law-check.mjs
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/'; const ROOT = path.resolve(HERE, '../../../../../..') + '/';
const st = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json', 'utf8')).candidates.units;
const batch = JSON.parse(fs.readFileSync(HERE + '../batch.json', 'utf8')); const fresh = JSON.parse(fs.readFileSync(HERE + '../batch-new-keys.json', 'utf8'));
const all = { ...st }; for (const u of [...batch, ...fresh]) all[u.key] = u.new; const mine = new Set([...batch, ...fresh].map((u) => u.key));
const prose = Object.entries(all).filter(([k]) => !/favours/.test(k)); const out = []; const say = (h, list) => { out.push(`${list.length ? '✗' : '✓'} ${h}: ${list.length}`); for (const x of list) out.push('     ' + x); };
const find = (re, pool = prose) => pool.filter(([, t]) => re.test(t)).map(([k, t]) => `${k}  «${t.match(re)[0]}»`);
const written = prose.filter(([k]) => mine.has(k));
// the laws, over every unit this batch writes
say('laws: hedge, "you can", fate word, banned mark, italic (written units)', find(/\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|usually|you can|fate|fated|destiny|lucky|luck|fortune|verdict)\b|[—–;:*_]/i, written));
say('WM8: the nouns catalyst and friction (written units)', find(/\b(catalysts?|frictions?)\b/i, written));
say('written units that changed nothing', [...batch].filter((u) => u.old === u.new).map((u) => u.key));
// LC-4, the gate rule to add, over the whole station after the batch
const LC4 = /(?<!\b(draw|draws|drew|drawn|drawing|lean|leans|leaned|leaning) )\bon \{(el|e)\}|\bunder \{(el|e)\}|\b(bring|brings|bringing|brought)( you| me| us)? \{(el|e)\}|\bshaped by \{(el|e)\}|\bwhole of the \{(el|e)\}/i;
say('LC-4: "on {el}" (draw on and lean on excepted), "under {el}", "bring {el}", "shaped by {el}", "the whole of the {el}" (whole station)', find(LC4));
// rule 8 (2026-12-04): the gate change proposed, no exception for draw on or lean on, and "on the {g}" / "on a matching {g}" read too
const LC4B = /\bon (the |a |an )?(\w+ )?\{(el|e|g)\}|\bunder \{(el|e)\}|\b(bring|brings|bringing|brought)( you| me| us)? \{(el|e)\}|\bshaped by \{(el|e)\}|\bwhole of the \{(el|e)\}/i;
say('rule 8 (proposed gate rule): no element name after "on" at all, "draw on" and "lean on" no longer excepted (whole station, ground lines included)', find(LC4B, Object.entries(all)));
say('rule 3: "that decade" inside a coming decade line, past its opener', find(/(?<!^(In|When|Once) )\bthat decade\b/i, prose.filter(([k]) => /decade\..*coming\.[ab]$/.test(k))));
const BANK = /^(In that decade you|By then you|When that decade opens, you|Once that decade starts, you|Through those ten years you|Later on, you)\b/;
const coming = prose.filter(([k]) => /· decade\.(grow|release)\.(late\.)?coming\.[ab]$/.test(k));
say('item 1: a coming decade line opens on a time phrase from the bank', coming.filter(([, t]) => !BANK.test(t)).map(([k, t]) => `${k}  «${t.slice(0, 40)}»`));
{ const c = {}; for (const [, t] of coming) { const o = (t.match(BANK) || ['?'])[1]; c[o] = (c[o] || 0) + 1; } const top = Math.max(...Object.values(c));
  out.push(`${top * 3 <= coming.length ? '✓' : '✗'} item 1: openers over ${coming.length} coming decade lines (none above a third): ${JSON.stringify(c)}`); }
const early = prose.filter(([k]) => /· year\.[a-z_]+\.early$/.test(k)); { const c = {}; for (const [, t] of early) { const o = t.split(/\s+/).slice(0, 3).join(' ').toLowerCase().replace(/[,.]/g, ''); c[o] = (c[o] || 0) + 1; } const top = Math.max(...Object.values(c));
  out.push(`${top * 3 <= early.length ? '✓' : '✗'} item 6: three-word openers over the ${early.length} first-year child lines, largest ${top}: ${JSON.stringify(Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 5)))}`); }
say('item 4 (N3 A): "short of" in a year.need line', find(/short of/i, prose.filter(([k]) => /· year\.need/.test(k))));
say('item 4 (AM3): "surplus" in a Body current decade (decade.release.now)', find(/surplus/i, prose.filter(([k]) => /body · decade\.release\.now$/.test(k))));
say('item 4 (M5): workplace words in a .late Month Gate landing', find(/\b(work|works|working|workplace|colleagues?|office)\b/i, Object.entries(all).filter(([k]) => /land\.year\.\w+\.month\.late/.test(k))));
say('item 5: "more to chase than you catch with"', find(/catch with/i));
// P-1
say('P-1: "partner" in a lived or now Home Chapter line', find(/\bpartner/i, prose.filter(([k]) => /chapter\.day\.(grow|release)\.(lived|now)$/.test(k))));
// P-4
say('P-4: "this chapter" in a domain line', find(/this chapter/i, prose.filter(([k]) => /chapter_domain/.test(k))));
say('P-4: "this decade" in a coming decade line', find(/this decade/i, prose.filter(([k]) => /decade\..*coming/.test(k))));
say('rule 4: an adult word in a child line (job, boss, career, partner, salary, wage, office, colleague, pay, paid, earn, money, bills)', find(/\b(jobs?|boss|career|partners?|salary|wages?|office|colleagues?|pay|paid|earn\w*|money|bills?)\b/i, prose.filter(([k]) => /\.early$/.test(k) && /year\.|chapter\.day/.test(k))));
const dec = prose.filter(([k]) => /· decade\./.test(k) && !/teen|early\.now/.test(k)); const meetAs = dec.filter(([, t]) => /\b(meet|met|face|faced) \{el\} (this decade |in that decade |in these years |in those years )?as\b/i.test(t));
const anyAs = dec.filter(([, t]) => /\{el\}( \w+){0,4} as\b/.test(t.split('.')[0]));
out.push(`${anyAs.length * 4 <= dec.length ? '✓' : '✗'} P-4: "<verb> {el} … as" (the wider frame: {el} then "as" within four words) in ${anyAs.length} of ${dec.length} decade lines, "meet/face {el} as" in ${meetAs.length} (cap one in four)`);
const yr = prose.filter(([k]) => /· year\./.test(k));
out.push(`  P-4: year lines with "whole year": ${yr.filter(([, t]) => /whole year/.test(t)).map(([k]) => k.replace('ENERGY ', '')).join(', ')}`);
out.push(`  P-4: year lines with "second year running": ${yr.filter(([, t]) => /second year running/.test(t)).map(([k]) => k.replace('ENERGY ', '')).join(', ')}`);
out.push(`  P-4: lines with "than your chart can use": ${prose.filter(([, t]) => /than your chart can use/.test(t)).map(([k]) => k.replace('ENERGY ', '')).join(', ')}`);
say('P-2 (gate rule to add): the last sentence of a year line opens on "You"', yr.filter(([, t]) => !/^You\b/.test((t.match(/[^.]+\.$/) || [''])[0].trim())).map(([k, t]) => `${k}  «${(t.match(/[^.]+\.$/) || [''])[0].trim()}»`));
// LC-5
say('LC-5: amount pictures in a Body release line', find(/\b(overflow\w*|brimming|brim|runs? over|running over|flush|heavy with|plenty|piled|already full|too much)\b/i, prose.filter(([k]) => /^ENERGY body/.test(k) && /release|core_over/.test(k))));
// LC-6
const rel = (fn) => prose.filter(([k]) => new RegExp('^ENERGY ' + fn + ' ').test(k) && /release|heavy|core_over/.test(k));
for (const fn of ['action', 'body', 'expression', 'mind', 'order']) { const r = rel(fn); const c = (w) => r.filter(([, t]) => new RegExp('\\b' + w + 's?\\b', 'i').test(t)).map(([k]) => k.split(' · ')[1]);
  for (const w of ['hour', 'walk', 'hand']) { const l = c(w); out.push(`${l.length * 5 <= r.length ? '✓' : '✗'} LC-6: "${w}" in ${l.length} of ${r.length} ${fn} release lines (cap one in five)${l.length ? ': ' + l.join(', ') : ''}`); } }
say('LC-6: "one finished over several begun" outside Action', find(/\b(finish\w*|filled) (one|what you start\w*)\b[^.]*\b(than|before|over)\b|\bone \w+ (finished|done well) [^.]*than|\bthan [^.]*\b(several|three|five|ten) (begun|half)/i, prose.filter(([k]) => !/^ENERGY action/.test(k))));
console.log(out.join('\n'));
