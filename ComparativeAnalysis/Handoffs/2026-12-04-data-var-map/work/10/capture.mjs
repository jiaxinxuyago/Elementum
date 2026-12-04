// node capture.mjs <base url> <out dir> <dev|live> <suffix> [job ...]
// Takes every screen the eight fixes touch, 390 x 844 at scale 2, and the Mentor payload.
// dev: the dev server (the design pass on). live: a build without dev tools (the pass off).
import fs from 'node:fs';
import { launch, session, sleep, GOLD } from './lib.mjs';
const [base, out, mode, suffix, ...only] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await launch(); const log = []; const say = (...a) => { console.log(...a); log.push(a.join(' ')); };
const file = (n) => `${out}/${n}_${suffix}.png`;
const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT OF THE READER, typed in the Self-Report.', at: '2026-11-20T09:00:00.000Z' };
const jobs = {
  // F1: the foot line of the birth chart
  F1: async () => {
    const P = await session(b, base, { tier: 'free' }); await P.hash('app-pillars'); await P.scrollTo('.codex-link'); await P.shot(file('F1'));
    const role = await P.page.evaluate(() => { const e = document.querySelector('.codex-link'); return { text: e.textContent, role: e.getAttribute('role'), cursor: getComputedStyle(e).cursor }; });
    await P.page.click('.codex-link'); await sleep(1600);
    const after = await P.page.evaluate(() => ({ hash: location.hash, open: [...document.querySelectorAll('[data-codex]')].filter((e) => e.textContent.length > 200).map((e) => e.getAttribute('data-codex')) }));
    say('F1', JSON.stringify(role), 'after tap', JSON.stringify(after)); await P.shot(file('F1_tap')); await P.ctx.close();
  },
  // F2: the profile with no place picked
  F2: async () => {
    const P = await session(b, base, { tier: 'free', birth: { ...GOLD, location: '' } }); await P.hash('app-profile'); await P.shot(file('F2'));
    say('F2', (await P.text()).replace(/\n+/g, ' | ').slice(0, 260)); await P.ctx.close();
  },
  // F6: a year with no reading (the clock set to 1 March 2027: the year before is the Fire Horse year, lived, not written)
  F6: async () => {
    for (const [tier, date, which, n] of [['seeker', '2027-03-01', 'before', 'F6'], ['advisor', '2027-08-01', 'after', 'F6b'], ['advisor', '2027-03-01', 'before', 'F6c']]) {
      const P = await session(b, base, { tier, date }); await P.hash('app-today', 900); await P.hash('app-year', 2000);
      const tabs = await P.page.evaluate((w) => { const x = [...document.querySelectorAll('.yr-switch button')]; const y = x.find((e) => new RegExp('year ' + w, 'i').test(e.textContent)); if (y) y.click(); return x.map((e) => e.textContent.replace(/\s+/g, ' ')); }, which); await sleep(1800);
      const st = await P.page.evaluate(() => ({ main: [...document.querySelectorAll('main')].map((m) => m.className), on: document.querySelector('.yr-switch button.on')?.textContent, text: (document.querySelector('.el-frame') || document.body).innerText.replace(/\n+/g, ' | ').slice(0, 420) }));
      say(n, tier, date, which, 'tabs', JSON.stringify(tabs), JSON.stringify(st), 'errors', P.errs.length); await P.shot(file(n)); await P.ctx.close();
    }
  },
  // F7: the hour finder's result (answers 2, 1, 4 give the hour of 9 to 11 am)
  F7: async () => {
    const P = await session(b, base, { tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } }); await P.hash('chart-resonance'); await P.clickText(/^Begin/, 'button'); await sleep(600);
    for (const i of [1, 0, 3]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(600); }
    say('F7', (await P.text()).replace(/\n+/g, ' | ').slice(0, 400)); await P.shot(file('F7')); await P.ctx.close();
  },
  // F8: the upgrade sheet, the welcome-back screen (dev hook only), the Mentor
  F8: async () => {
    let P = await session(b, base, { tier: 'free' }); await P.hash('app-profile'); await P.clickText(/Current plan/, 'div, button'); await sleep(1200);
    say('F8 sheet', await P.page.evaluate(() => document.querySelector('[role="dialog"][aria-label="Upgrade"]')?.innerText.replace(/\n+/g, ' | ').slice(0, 900)));
    await P.shot(file('F8'));
    await P.page.evaluate(() => { const d = document.querySelector('[role="dialog"][aria-label="Upgrade"]'); const sc = [d, ...d.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 20 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); if (sc) sc.scrollTop = sc.scrollHeight; }); await sleep(500);
    await P.shot(file('F8_low')); await P.ctx.close();
    if (mode === 'dev') {
      P = await session(b, base, { tier: 'seeker' }); await P.hash('app-profile');
      await P.page.evaluate(() => window.__welcomeSeeker()); await sleep(3200);
      say('F8b welcome', await P.page.evaluate(() => document.body.innerText.replace(/\n+/g, ' | ').match(/Welcome back.*?tap to continue/)?.[0] || 'not found')); await P.shot(file('F8b')); await P.ctx.close();
    } else say('F8b welcome: no caller in a build without dev tools (window.__welcomeSeeker is a dev hook), so no screen to take');
    P = await session(b, base, { tier: 'advisor' }); await P.hash('app-consultant', 5200); await P.clickText(/Context loaded/, 'button'); await sleep(500);
    say('F8c mentor', (await P.text()).replace(/\n+/g, ' | ').slice(0, 700)); await P.shot(file('F8c')); await P.ctx.close();
  },
  // F9: the context the app sends to the Mentor, for a reader who owns a Self-Report and for one who does not
  F9: async () => {
    for (const [n, sr] of [['F9_owner', SR], ['F9_plain', null]]) {
      const P = await session(b, base, { tier: 'advisor', selfReport: sr, consent: true }); await P.hash('app-consultant', 6500);
      await P.clickText(/Context loaded/, 'button'); await sleep(400);
      say(n, 'screen', (await P.text()).replace(/\n+/g, ' | ').slice(0, 420)); await P.shot(file(n));
      await P.page.fill('input', 'What should I pay attention to this month?'); await P.page.keyboard.press('Enter'); await sleep(2500);
      const body = P.sent[0]; if (!body) { say(n, 'NO REQUEST SENT', JSON.stringify(P.ext.slice(-4))); await P.ctx.close(); continue; }
      fs.writeFileSync(`${out}/${n}_${suffix}.context.txt`, body.context);
      const ctx = JSON.parse(body.context);
      const cut = JSON.parse(JSON.stringify(ctx, (k, v) => (typeof v === 'string' && /PERSONAL TEXT/.test(v) ? '[personal text cut]' : v)));
      fs.writeFileSync(`${out}/${n}_${suffix}.payload.json`, JSON.stringify({ request_keys: Object.keys(body), messages: body.messages, context: cut }, null, 2));
      say(n, 'request keys', Object.keys(body).join(','), 'context chars', body.context.length, 'keys', Object.keys(ctx).join(','), '| authoredVoice', Object.keys(ctx.authoredVoice || {}).join(','), '| selfReport', JSON.stringify(ctx.selfReport === undefined ? 'ABSENT' : ctx.selfReport ? Object.keys(ctx.selfReport) : null), '| personal text in context', /PERSONAL TEXT/.test(body.context), '| Self-Report words', (body.context.match(/self.?report/gi) || []).length);
      await P.ctx.close();
    }
  },
  // F14: the pills on Life Chapters and the Blueprint
  F14: async () => {
    let P = await session(b, base, { tier: 'advisor' });
    if (mode === 'dev') { await P.hash('app-reading', 2200); await P.page.evaluate(() => window.__journeyGo('chapters')); await sleep(1500); }
    else { await P.hash('app-reading', 2500); await P.clickText(/Your life chapters/i, 'button.v5-bt'); await sleep(1800); }
    let k = await P.reveal('.jscreen.active .lc-seek');
    say('F14 chapters', 'cards turned', k, await P.page.evaluate(() => ({ hash: location.hash, pills: [...document.querySelectorAll('.jscreen.active .lc-seek .role-pill')].filter((e) => e.offsetParent).map((e) => e.textContent), row: [...document.querySelectorAll('.jscreen.active .lc-seek')].filter((e) => e.offsetParent).map((e) => e.textContent.slice(0, 90)) })).then(JSON.stringify));
    await P.shot(file('F14')); await P.ctx.close();
    P = await session(b, base, { tier: 'advisor' });
    if (mode === 'dev') { await P.hash('app-reading', 2200); await P.page.evaluate(() => window.__journeyGo('blueprint')); await sleep(1500); }
    else { await P.hash('app-reading', 2500); await P.clickText(/Your blueprint/i, 'button.v5-bt'); await sleep(1800); }
    k = await P.reveal('.jscreen.active .bpf-se, .jscreen.active .dp-seekease');
    say('F14b blueprint', 'cards turned', k, await P.page.evaluate(() => ({ hash: location.hash, pills: [...document.querySelectorAll('.jscreen.active .bpf-se .role-pill, .jscreen.active .dp-seekease .role-pill')].filter((e) => e.offsetParent).map((e) => e.textContent) })).then(JSON.stringify));
    await P.shot(file('F14b')); await P.ctx.close();
  },
};
for (const [n, run] of Object.entries(jobs)) { if (only.length && !only.includes(n)) continue; try { await run(); } catch (e) { say(n, 'FAILED', String(e).slice(0, 300)); } }
fs.appendFileSync(`${out}/capture_${suffix}.log`, log.join('\n') + '\n');
await b.close();
