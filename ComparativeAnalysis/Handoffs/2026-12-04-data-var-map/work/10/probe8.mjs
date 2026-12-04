// the dev bar's "before" view on the dev server (elm.dev.design = before): the same words as elementum.life
import { launch, session, sleep, GOLD } from './lib.mjs';
const base = process.argv[2]; const b = await launch();
const open = async (opts) => { const P = await session(b, base, opts); await P.page.evaluate(() => localStorage.setItem('elm.dev.design', 'before')); await P.page.reload({ waitUntil: 'load' }); await sleep(1200); return P; };
const t = async (P, n = 300) => (await P.text()).replace(/\n+/g, ' | ').slice(0, n);
let P = await open({ tier: 'free', birth: { ...GOLD, location: '' } }); await P.hash('app-profile'); console.log('classes', await P.page.evaluate(() => document.documentElement.className)); console.log('F2', (await t(P, 400)).match(/LOCATION \| [^|]+/)?.[0]);
await P.clickText(/Current plan/, 'div, button'); await sleep(900); console.log('F8', await P.page.evaluate(() => document.querySelector('[role="dialog"][aria-label="Upgrade"]')?.innerText.replace(/\n+/g, ' | ').match(/Energy Manual, full.*?Draw|Your Energy Manual[^|]*|Unlimited Elemental Draw/g))); await P.ctx.close();
P = await open({ tier: 'free' }); await P.hash('app-pillars'); await P.page.click('.codex-link'); await sleep(900); console.log('F1 tap goes to', await P.page.evaluate(() => location.hash));
await P.hash('chart-resonance'); await P.clickText(/^Begin/, 'button'); await sleep(500); for (const i of [1, 0, 3]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(500); } console.log('F7', (await t(P, 400)).match(/The .*? Hour.*?Rooster|The .*? Hour.*?pm/)?.[0]); await P.ctx.close();
P = await open({ tier: 'advisor', selfReport: { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT', at: '2026-11-20T09:00:00.000Z' }, consent: true }); await P.hash('app-consultant', 6500); await P.clickText(/Context loaded/, 'button'); await sleep(400); console.log('F8/F9', (await t(P, 500)).match(/Context loaded.*mind\./)?.[0]);
await P.page.fill('input', 'hello'); await P.page.keyboard.press('Enter'); await sleep(2000); const c = JSON.parse(P.sent[0].context); console.log('F9 payload keys', Object.keys(c).includes('selfReport'), Object.keys(c.authoredVoice).includes('composedReport')); await P.ctx.close();
await b.close();
