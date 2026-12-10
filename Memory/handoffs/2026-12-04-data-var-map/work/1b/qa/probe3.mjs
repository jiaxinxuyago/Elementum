import fs from 'node:fs'; import { boot, CHARTS, sleep } from './lib.mjs';
const W = await boot({}); await W.seed(CHARTS.ref, 'seeker'); const p = () => W.page;
// 1 the words note on the reading tab, and the condition word tapped
await W.go('app-reading', 1600);
const wn = await p().evaluate(() => { const e = document.querySelector('.jscreen.active .wordsnote'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { top: Math.round(r.top), h: Math.round(r.height), display: cs.display, opacity: cs.opacity, vis: cs.visibility, text: e.innerText.replace(/\n/g, ' | ') }; });
console.log('wordsnote', JSON.stringify(wn)); await sleep(500);
await W.click('.wordsnote .role-pill.cond'); await sleep(600); await W.cap('reading tab cond word'); await W.shot('shot-readingtab-condword.png');
console.log('wp-body', await p().evaluate(() => document.querySelector('.wp-body')?.innerText));
await p().evaluate(() => document.querySelector('.wp-scrim')?.click()); await sleep(600);
// 2 the share card from the reading tab
const shareBtns = await p().evaluate(() => [...document.querySelectorAll('button')].filter((b) => /share/i.test((b.getAttribute('aria-label') || '') + b.className + b.textContent) && b.getClientRects().length && !b.closest('.jscreen:not(.active)')).map((b) => b.className + '|' + (b.getAttribute('aria-label') || b.textContent.slice(0, 30))));
console.log('share buttons', shareBtns);
if (shareBtns.length) { await p().evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /share/i.test((x.getAttribute('aria-label') || '') + x.className + x.textContent) && x.getClientRects().length && !x.closest('.jscreen:not(.active)')); b.click(); }); await sleep(1200); const t = await W.cap('share card'); console.log('share card open', await W.has('.scov.open'), '|', (await p().evaluate(() => document.querySelector('.scov .share-card')?.innerText || '')).replace(/\n+/g, ' | ').slice(0, 500)); await p().evaluate(() => document.querySelector('.scclose')?.click()); await sleep(600); }
// 3 the revelation
await W.go('reveal', 2500); await W.cap('reveal'); console.log('reveal hash', await p().evaluate(() => location.hash), '| rvl-inscr', await p().evaluate(() => document.querySelector('.rvl-inscr')?.innerText || null));
for (let i = 0; i < 14; i++) { await sleep(900); await W.cap(`reveal t${i}`); await p().mouse.click(195, 500).catch(() => {}); if (!(await W.next())) { /* tap to go on */ } }
console.log('reveal text sample', (await W.text()).replace(/\n+/g, ' | ').slice(0, 300));
// 4 the energy page: is there a door to the seats list (elsec dom)
await W.jgo('element', 'earth'); const doors = await p().evaluate(() => [...document.querySelectorAll('.jscreen.active button, .jscreen.active [role="button"]')].filter((e) => e.getClientRects().length).map((b) => b.className.split(' ').slice(0, 2).join('.') + '|' + (b.getAttribute('aria-label') || b.innerText.slice(0, 40).replace(/\n/g, ' '))));
console.log('element page doors', doors);
await W.jgo('elsec', 'earth', 'dom'); await W.cap('elsec earth dom (hook)'); console.log('elsec dom by hook: screen', await p().evaluate(() => document.querySelector('.jscreen.active')?.dataset.screen), '| text', (await W.text()).replace(/\n+/g, ' | ').slice(0, 260));
fs.writeFileSync('cap-probe3-ref-seeker-on.json', JSON.stringify({ stops: W.stops, errs: W.errs })); console.log('errs', W.errs.slice(0, 3)); await W.close();
