// node f17.mjs <base url> <out dir> <suffix> [before] : the Mentor's first-use privacy notice (390 x 844 at scale 2) and the
// request the app sends once the reader agrees and sends a message. The reader owns a Self-Report (the fullest case).
// With "before" (a build with the dev tools only), the dev bar's "before" view is turned on first (localStorage elm.dev.design).
// Writes F17_<suffix>.png and F17_request_<suffix>.json (the personal text of the Self-Report cut out).
import fs from 'node:fs';
import { launch, session, sleep } from '../lib.mjs';
const [base, out, suffix, view] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT OF THE READER, typed in the Self-Report.', at: '2026-11-20T09:00:00.000Z' };
const open = async (consent) => {
  const P = await session(b, base, { tier: 'advisor', selfReport: SR, consent, date: '2026-12-05' });
  if (view === 'before') { await P.page.evaluate(() => localStorage.setItem('elm.dev.design', 'before')); await P.page.reload({ waitUntil: 'load' }); await sleep(1200); }
  P.cls = await P.page.evaluate(() => document.documentElement.className.split(/\s+/).filter((c) => /^dp/.test(c)).sort().join(' '));
  await P.hash('app-consultant', 5500); return P;
};
let P = await open(false);
const notice = await P.page.evaluate(() => { const p = [...document.querySelectorAll('.el-frame p')].find((e) => /AI provider/.test(e.textContent)); return p ? { text: p.textContent.replace(/\s+/g, ' ').trim(), strong: p.querySelector('strong').textContent } : null; });
console.log(suffix, 'html classes', JSON.stringify(P.cls), 'notice:', JSON.stringify(notice)); await P.shot(`${out}/F17_${suffix}.png`); await P.ctx.close();
P = await open(true);
await P.page.fill('input', 'What should I pay attention to this month?'); await P.page.keyboard.press('Enter'); await sleep(2500);
await P.page.fill('input', 'And next month?'); await P.page.keyboard.press('Enter'); await sleep(2500);
const req = P.sent[P.sent.length - 1]; const ctx = JSON.parse(req.context); const flat = req.context;
const walk = (o, pre, acc) => { if (o && typeof o === 'object' && !Array.isArray(o)) for (const [k, v] of Object.entries(o)) walk(v, pre ? `${pre}.${k}` : k, acc); else acc.push(pre); return acc; };
const holds = {
  'the Self-Report text': /PERSONAL TEXT/.test(flat), 'a selfReport field': /"selfReport"/.test(flat), 'the composed Self-Report': /"composedReport"/.test(flat),
  'the email': /example\.test/.test(flat), 'the account id': /00000000-0000-4000/.test(flat), 'the birth place (Beijing)': /Beijing/i.test(flat),
  'gender': /"gender"|"male"|"female"/.test(flat), 'a birth date field': /birthDate|"birth|"dob"/i.test(flat), 'the birth date 1995-04-29': /1995-04-29|29 April 1995|April 29/.test(flat),
  'a name field': /"name"\s*:/.test(flat), 'the token': /test\.token/.test(flat),
};
fs.writeFileSync(`${out}/F17_request_${suffix}.json`, JSON.stringify({ requests_sent: P.sent.length, request_keys: Object.keys(req), messages: req.messages, context_keys: Object.keys(ctx), context_chars: flat.length, holds, context_leaves: [...new Set(walk(ctx, '', []).map((k) => k.replace(/\.\d+(\.|$)/g, '$1')))], context: JSON.parse(JSON.stringify(ctx, (k, v) => (typeof v === 'string' && /PERSONAL TEXT/.test(v) ? '[personal text cut]' : v))) }, null, 1));
console.log(suffix, 'request keys', Object.keys(req).join(','), '| context keys', Object.keys(ctx).join(','), '| chars', flat.length, '| holds', JSON.stringify(Object.fromEntries(Object.entries(holds).filter(([, v]) => v))), '| messages', JSON.stringify(req.messages));
await b.close();
