// node f17.mjs <base url> <out dir> <suffix> : the Mentor's first-use privacy notice (phone, 390 x 844 at scale 2), its words,
// and the request the app sends once the reader agrees and sends a message (an owner of a Self-Report, the fullest case).
import fs from 'node:fs';
import { launch, session, sleep } from '../lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT OF THE READER, typed in the Self-Report.', at: '2026-11-20T09:00:00.000Z' };
let P = await session(b, base, { tier: 'advisor', selfReport: SR }); await P.hash('app-consultant', 5500);
const notice = await P.page.evaluate(() => { const p = [...document.querySelectorAll('.el-frame p')].find((e) => /AI provider/.test(e.textContent)); return p ? { text: p.textContent.replace(/\s+/g, ' ').trim(), strong: p.querySelector('strong').textContent, nodes_in_strong: p.querySelector('strong').childNodes.length } : null; });
console.log(suffix, 'notice:', JSON.stringify(notice)); await P.shot(`${out}/F17_${suffix}.png`); await P.ctx.close();
P = await session(b, base, { tier: 'advisor', selfReport: SR, consent: true }); await P.hash('app-consultant', 6000);
await P.page.fill('input', 'What should I pay attention to this month?'); await P.page.keyboard.press('Enter'); await sleep(2500);
const req = P.sent[0]; const ctx = JSON.parse(req.context);
const walk = (o, pre, acc) => { if (o && typeof o === 'object' && !Array.isArray(o)) for (const [k, v] of Object.entries(o)) walk(v, pre ? `${pre}.${k}` : k, acc); else acc.push(pre); return acc; };
const top = Object.keys(ctx);
fs.writeFileSync(`${out}/F17_request_${suffix}.json`, JSON.stringify({ request_keys: Object.keys(req), headers_sent: 'Content-Type, Authorization (the session token of the account, read by our worker and not passed on)', messages: req.messages, context_keys: top, context_leaves: [...new Set(walk(ctx, '', []).map((k) => k.replace(/\.\d+(\.|$)/g, '$1')))], context: JSON.parse(JSON.stringify(ctx, (k, v) => (typeof v === 'string' && /PERSONAL TEXT/.test(v) ? '[personal text cut]' : v))) }, null, 1));
const flat = req.context;
console.log(suffix, 'request keys', Object.keys(req).join(','), '| context keys', top.join(','), '| chars', flat.length, '| holds: the Self-Report text', /PERSONAL TEXT/.test(flat), ', the email', /example\.test/.test(flat), ', the account id', /00000000-0000-4000/.test(flat), ', the word Beijing (birth place)', /Beijing/.test(flat), ', gender', /"gender"|"male"|"female"/.test(flat), ', a birth date field', /birthDate|"birth/.test(flat), '| messages', JSON.stringify(req.messages));
await b.close();
