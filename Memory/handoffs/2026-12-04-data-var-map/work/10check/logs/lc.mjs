// node lc.mjs <base> <out dir> <suffix> [jobs...] : the checker's own wide capture of one build (390 x 844 unless set).
// Every screen goes to <out>/<name>_<suffix>.png and its text to <out>/texts_<suffix>.json. Mentor bodies to *.context.txt.
import fs from 'node:fs';
import { launch, session, sleep, GOLD } from './lib.mjs';
const [base, out, suffix, ...only] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const EXTRA = process.env.BEFORE ? { 'elm.dev.design': 'before' } : {};
const W = Number(process.env.W || 390), H = Number(process.env.H || 844);
const HIDE = !!process.env.HIDE;
const b = await launch(); const texts = {}; const errs = {};
const SR = { chapter: 'Transition', domains: ['Career', 'Love'], context: 'PERSONAL TEXT OF THE READER typed in the Self-Report.', at: '2026-11-20T09:00:00.000Z' };
const open = async (o = {}) => { const P = await session(b, base, { width: W, height: H, extra: EXTRA, ...o }); if (HIDE) await P.hide(); return P; };
const snap = async (P, n) => { if (HIDE) await P.hide(); texts[n] = (await P.text()).replace(/\s+/g, ' ').slice(0, 6000); await P.shot(`${out}/${n}_${suffix}.png`); if (P.errs.length) errs[n] = P.errs.slice(); };
const ROUTES = ['app-today', 'app-day', 'app-month', 'app-year', 'app-guidance', 'app-codex', 'app-draw', 'app-manual', 'app-selfreport', 'app-consultant', 'app-reading', 'app-daymaster', 'app-pillars', 'app-compat', 'compat-friends', 'app-profile', 'chart-resonance'];
const jobs = {
  routes: async () => {
    for (const [tier, o] of [['free', { tier: 'free' }], ['seeker', { tier: 'seeker' }], ['advisor', { tier: 'advisor', selfReport: SR }]]) {
      const P = await open(o);
      for (const r of ROUTES) { await P.hash(r, r === 'app-consultant' ? 5000 : 1600); await snap(P, `r_${tier}_${r}`); }
      await P.ctx.close();
    }
  },
  pillars: async () => {
    for (const tier of ['free', 'advisor']) {
      const P = await open({ tier }); await P.hash('app-pillars', 1800); await P.scrollTo('.codex-link'); await snap(P, `pill_${tier}`);
      const info = await P.page.evaluate(() => { const e = document.querySelector('.codex-link'); return e ? { role: e.getAttribute('role'), tab: e.getAttribute('tabindex'), cursor: getComputedStyle(e).cursor } : null; });
      await P.page.click('.codex-link').catch(() => {}); await sleep(1500);
      texts[`pill_${tier}_info`] = JSON.stringify(info) + ' after tap ' + (await P.page.evaluate(() => location.hash));
      await snap(P, `pill_${tier}_tap`);
      await P.page.goBack().catch(() => {}); await sleep(1500); texts[`pill_${tier}_back`] = await P.page.evaluate(() => location.hash); await snap(P, `pill_${tier}_back`);
      await P.ctx.close();
    }
  },
  profile: async () => {
    for (const [n, o] of [['empty', { birth: { ...GOLD, location: '' } }], ['null', { birth: { ...GOLD, location: null } }], ['missing', { drop: ['location'] }], ['typed', { birth: { ...GOLD, location: 'Lisbon' } }],
      ['picked', { birth: { ...GOLD, location: { name: 'Lisbon, Portugal', latitude: 38.72, longitude: -9.14, timezone: 'Europe/Lisbon' } } }]]) {
      const P = await open({ tier: 'free', ...o }); await P.hash('app-profile', 1800); await snap(P, `prof_${n}`);
      await P.page.evaluate(() => { const s = [...document.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); if (s) s.scrollTop = 600; else window.scrollTo(0, 600); }); await sleep(400); await snap(P, `prof_${n}_low`);
      await P.ctx.close();
    }
  },
  sheet: async () => {
    for (const tier of ['free', 'seeker']) {
      const P = await open({ tier }); await P.hash('app-profile', 1600); await P.clickText(/Current plan/, 'div, button'); await sleep(1300);
      await snap(P, `sheet_${tier}`);
      texts[`sheet_${tier}_dialog`] = await P.page.evaluate(() => document.querySelector('[role="dialog"]')?.innerText.replace(/\s+/g, ' ') || 'no dialog');
      await P.page.evaluate(() => { const d = document.querySelector('[role="dialog"]'); if (!d) return; const sc = [d, ...d.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 20 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); if (sc) sc.scrollTop = sc.scrollHeight; }); await sleep(500);
      await snap(P, `sheet_${tier}_low`); await P.ctx.close();
    }
  },
  hour: async () => {
    const P = await open({ tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } });
    for (let a = 0; a < 4; a++) for (let c = 0; c < 4; c++) for (let d = 0; d < 4; d++) {
      await P.hash('app-profile', 250); await P.hash('chart-resonance', 400); await P.clickText(/^Begin/, 'button'); await sleep(250);
      for (const i of [a, c, d]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(250); }
      await snap(P, `hour_${a}${c}${d}`);
      texts[`hour_${a}${c}${d}_aria`] = await P.page.evaluate(() => [...document.querySelectorAll('[aria-label],[title],img[alt]')].map((e) => (e.getAttribute('aria-label') || '') + '|' + (e.getAttribute('title') || '') + '|' + (e.getAttribute('alt') || '')).join(' ; '));
    }
    // apply one and see where the reader lands, as the chart then reads
    await P.hash('app-profile', 250); await P.hash('chart-resonance', 400); await P.clickText(/^Begin/, 'button'); await sleep(300);
    for (const i of [1, 0, 3]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(400); }
    await P.clickText(/Add this hour/, 'button'); await sleep(2200); texts.hour_applied_hash = await P.page.evaluate(() => location.hash); await snap(P, 'hour_applied');
    await P.hash('app-pillars', 1800); await snap(P, 'hour_applied_pillars'); await P.hash('app-profile', 1600); await snap(P, 'hour_applied_profile');
    await P.ctx.close();
  },
  year: async () => {
    for (const [tier, date] of [['free', '2027-03-01'], ['seeker', '2027-03-01'], ['advisor', '2027-03-01'], ['seeker', '2027-08-01'], ['advisor', '2027-08-01'], ['advisor', '2026-12-05'], ['free', '2027-08-01']]) {
      for (const which of ['before', 'now', 'after']) {
        const P = await open({ tier, date }); await P.hash('app-today', 900); await P.hash('app-year', 2000);
        const r = await P.page.evaluate((w) => { const x = [...document.querySelectorAll('.yr-switch button')]; const re = w === 'now' ? /This year/ : new RegExp('year ' + w, 'i'); const y = x.find((e) => re.test(e.textContent)); if (y && !y.disabled) { y.click(); return 'clicked ' + y.textContent; } return y ? 'disabled ' + y.textContent : 'no tab (' + x.length + ' tabs)'; }, which); await sleep(1800);
        texts[`year_${tier}_${date}_${which}_click`] = r + ' | main ' + (await P.page.evaluate(() => [...document.querySelectorAll('main')].map((m) => m.className).join(',')));
        await snap(P, `year_${tier}_${date}_${which}`); await P.ctx.close();
      }
    }
  },
  mentor: async () => {
    for (const [n, sr, consent] of [['owner', SR, true], ['plain', null, true], ['consentcard', SR, false]]) {
      const P = await open({ tier: 'advisor', selfReport: sr, consent }); await P.hash('app-consultant', 6000);
      await P.clickText(/Context loaded/, 'button'); await sleep(500); await snap(P, `mentor_${n}`);
      if (!consent) { await P.ctx.close(); continue; }
      await P.page.fill('input', 'What should I pay attention to this month?'); await P.page.keyboard.press('Enter'); await sleep(2500);
      const body = P.sent[0]; if (!body) { texts[`mentor_${n}_body`] = 'NO REQUEST'; await P.ctx.close(); continue; }
      fs.writeFileSync(`${out}/mentor_${n}_${suffix}.context.txt`, body.context);
      fs.writeFileSync(`${out}/mentor_${n}_${suffix}.body.json`, JSON.stringify(body));
      await snap(P, `mentor_${n}_sent`); await P.ctx.close();
    }
  },
  welcome: async () => {
    const P = await open({ tier: 'seeker' }); await P.hash('app-profile', 1500);
    const ok = await P.page.evaluate(() => { if (typeof window.__welcomeSeeker !== 'function') return false; window.__welcomeSeeker(); return true; }); await sleep(3500);
    texts.welcome_hook = String(ok); await snap(P, 'welcome'); texts.welcome_body = await P.page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 1500)); await P.ctx.close();
  },
  depth: async () => {
    // Life Chapters and the Blueprint, every card in turn, as Seeker and Advisor
    for (const tier of ['seeker', 'advisor']) for (const [name, re] of [['chapters', /Your life chapters/i], ['blueprint', /Your blueprint/i]]) {
      const P = await open({ tier }); await P.hash('app-reading', 2500);
      if (process.env.DEVGO) await P.page.evaluate((x) => window.__journeyGo(x), name); else await P.clickText(re, 'button.v5-bt'); await sleep(1800);
      const all = [];
      for (let i = 0; i < 40; i++) {
        if (i < 14) await snap(P, `depth_${tier}_${name}_${String(i).padStart(2, '0')}`);
        all.push(await P.page.evaluate(() => [...document.querySelectorAll('.jscreen.active, .dpp, main')].map((e) => e.innerText).join(' ').replace(/\s+/g, ' ')));
        const went = await P.page.evaluate(() => { const bs = [...document.querySelectorAll('button[aria-label="Next card"]')].filter((x) => x.offsetParent && !x.disabled && !x.closest('.jscreen:not(.active)')); const bt = bs[bs.length - 1]; if (!bt) return false; bt.click(); return true; });
        if (!went) break; await sleep(500);
      }
      texts[`depth_${tier}_${name}_all`] = all.join(' || ').slice(0, 60000);
      await P.ctx.close();
    }
  },
};
for (const [n, run] of Object.entries(jobs)) { if (only.length && !only.includes(n)) continue; try { await run(); console.log('done', n); } catch (e) { console.log(n, 'FAILED', String(e).slice(0, 300)); } }
const tf = `${out}/texts_${suffix}.json`; const prev = fs.existsSync(tf) ? JSON.parse(fs.readFileSync(tf)) : {};
fs.writeFileSync(tf, JSON.stringify({ ...prev, ...texts }, null, 1)); fs.writeFileSync(`${out}/errs_${suffix}.json`, JSON.stringify(errs, null, 1));
await b.close();
