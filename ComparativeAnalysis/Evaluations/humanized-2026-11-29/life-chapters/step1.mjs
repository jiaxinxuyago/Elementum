// Humanized-language pass, steps 1-2 (CHECKLIST.md §5): sort the shown Life Chapters lines into passes, fails and locked.
// The nets of §5.1 plus two of this page's own: the reader is not the subject of most sentences (test 1), and the
// ruled energy-first opening sentence (owner 2026-10-21) is treated as locked frame, not counted against test 1.
import fs from 'node:fs';
const ST = '/home/user/Elementum/Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json';
const U = JSON.parse(fs.readFileSync(ST, 'utf8')).candidates.units;
const kind = (k) => /· chapter\./.test(k) ? 'chapter' : /chapter_domain/.test(k) ? 'domain' : /chapter_manual/.test(k) ? 'manual' : /decade\.\w+\.now$|decade\.\w+\.late\.now$/.test(k) ? 'decade_now' : /· decade\./.test(k) ? 'decade' : /favours\./.test(k) ? 'favours' : /· year\./.test(k) ? 'year' : /land\.year/.test(k) ? 'landing' : /ground\./.test(k) ? 'ground' : 'other';
const FRAME = /^(Your (Early|Rising|Home|Late) Chapter (carries|carried)|This decade brings|These years brought|\{el\} brings|This chapter|Under it (runs|ran)|In \w+,|At home,|With friends,|In your thinking,)/;
const SYS = /\b(gate|gates|seat|seats|twin|steward|structure|bond|guest|pillar|pillars|branch|root)\b/i;
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
const readerSubj = (s) => /^(\S+ ){0,3}(you|your)\b/i.test(s) || /^[^,]{0,60}, (you|your)\b/i.test(s) || /, (and|but|so|while) (\S+ ){0,2}you\b/i.test(s) || /^(What|Each|Every) [^,]{0,30}\byou\b/i.test(s);
const res = {}; const ex = {};
for (const [k, t] of Object.entries(U)) {
  const kd = kind(k); const r = (res[kd] ||= { n: 0, pass: 0, fail: 0, locked: 0, why: {} });
  r.n++;
  if (kd === 'favours') { if (SYS.test(t)) { r.fail++; (r.why.system ||= 0); r.why.system++; } else r.pass++; continue; } // short field: tests 2, 5, 7
  const ss = sents(t); const why = [];
  if (/\w: [a-z]/.test(t)) why.push('colon');
  if (ss.some((s) => (s.match(/[A-Za-z']+/g) || []).length <= 4)) why.push('short');
  if (/^(Run|Kept|Left|Held|Late|Early|Under|With) \w+,/.test(t) || /^Under it/.test(t)) why.push('no-subject opener');
  if (/\b(reads as|is the|becomes the)\b/.test(t)) why.push('reads-as');
  if (SYS.test(t.replace(/\{g\}|\{e\}|\{el\}/g, ''))) why.push('system word');
  const body = ss.filter((s, i) => !(i === 0 && FRAME.test(s) && ss.length > 1));
  const rs = body.filter(readerSubj).length;
  if (body.length && rs * 2 < body.length + (ss.length === 1 ? 0 : 0)) why.push('reader not the subject');
  if (ss.length === 1 && FRAME.test(t) && !readerSubj(ss[0])) why.push('reader not the subject');
  if (why.length) { r.fail++; for (const w of new Set(why)) r.why[w] = (r.why[w] || 0) + 1; (ex[kd] ||= []).push([k, [...new Set(why)].join(', '), t]); } else r.pass++;
}
console.log(JSON.stringify(res, null, 1));
fs.writeFileSync(new URL('./step1-fails.json', import.meta.url), JSON.stringify(ex, null, 1));
