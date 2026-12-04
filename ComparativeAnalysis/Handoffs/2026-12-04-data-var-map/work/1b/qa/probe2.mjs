import { boot, CHARTS, sleep } from './lib.mjs';
const W = await boot({}); await W.seed(CHARTS.ref, 'advisor');
await W.jgo('domain', 'Career');
console.log('tabs', await W.has('.dpp-tab'), 'role tab', await W.has('[role="tab"]'), 'next', await W.has('button[aria-label="Next card"]'));
console.log((await W.text()).slice(0, 700).replace(/\n+/g, ' | '));
console.log(await W.page.evaluate(() => [...document.querySelectorAll('.jscreen.active button')].map((b) => (b.className + ':' + (b.getAttribute('aria-label') || b.textContent.slice(0, 30)))).slice(0, 30)));
await W.shot('shot-domain-career-p1.png');
await W.close();
