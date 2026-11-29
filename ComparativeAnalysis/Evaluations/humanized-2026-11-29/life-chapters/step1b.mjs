// Second sort (read-informed): every unit opens on a ruled energy-first frame (owner 2026-10-21) except the landings.
// Body = the sentences after the frame. A body fails test 1 when any of its sentences has a subject that is not the reader,
// or test 2/4 on the stock carries ("carry you", "sees you through", "stay open to you", "within reach").
import fs from 'node:fs';
const U = JSON.parse(fs.readFileSync('/home/user/Elementum/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json', 'utf8')).candidates.units;
const kind = (k) => /· chapter\./.test(k) ? 'chapter' : /chapter_domain/.test(k) ? 'domain' : /chapter_manual/.test(k) ? 'manual' : /· decade\./.test(k) ? 'decade' : /favours\./.test(k) ? 'favours' : /· year\./.test(k) ? 'year' : /land\.year/.test(k) ? 'landing' : 'ground';
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
const reader = (s) => /^(\S+ ){0,3}(you|your)\b/i.test(s) || /^[^,]{0,60}, (you|your)\b/i.test(s) || /^(What|Each|Every|When|As|Once|After|Since|Up|Before|Between|From|Through|In|At|With) [^,]{0,70}, (and )?you\b/i.test(s);
const STOCK = /\b(carr(y|ies|ied) you|sees? you through|saw you through|stays? open to you|within reach|yours to call on|steadies you)\b/i;
const out = {}; const ex = {};
for (const [k, t] of Object.entries(U)) {
  const kd = kind(k); const r = (out[kd] ||= { n: 0, frame: 0, bodyPass: 0, bodyFail: 0 }); r.n++;
  if (kd === 'favours') { r.bodyPass++; continue; }
  const ss = sents(t); const framed = kd !== 'landing'; if (framed) r.frame++;
  let body = framed && ss.length > 1 ? ss.slice(1) : ss;
  if (kd === 'domain' || kd === 'ground') body = [t.replace(/^[^,]+, this chapter favours [^,]+,\s*|^Under it (runs|ran) [^,]+,\s*/, '')].map((x) => x.replace(/^(and|but) /, ''));
  const bad = body.filter((s) => !reader(s) && !/^(and |but )?(you|your|what you)\b/i.test(s));
  const fail = bad.length > 0 || STOCK.test(body.join(' '));
  if (fail) { r.bodyFail++; (ex[kd] ||= []).push([k, t]); } else r.bodyPass++;
}
console.log(out); fs.writeFileSync(new URL('./step1b-fails.json', import.meta.url), JSON.stringify(ex, null, 1));
