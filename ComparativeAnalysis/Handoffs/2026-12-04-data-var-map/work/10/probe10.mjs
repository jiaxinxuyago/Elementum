// the hour title "11am–1pm" as built, and two ways to make its figures read as figures (tried in the browser only, not in code)
import { launch, session, sleep, GOLD } from './lib.mjs';
const b = await launch(); const P = await session(b, process.argv[2], { tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } });
await P.hash('chart-resonance'); await P.clickText(/^Begin/, 'button'); await sleep(500);
for (const i of [2, 1, 1]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(500); }
const title = () => P.page.evaluate(() => { const d = [...document.querySelectorAll('.el-frame div')].find((e) => e.children.length === 0 && /^\d.*(am|pm)$/.test(e.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) === 26); window.__t = d; return d ? d.textContent : null; });
console.log('title', await title());
const clip = { x: 60, y: 84, width: 270, height: 150 };
await P.page.screenshot({ path: 'shots/F7_figures_as_built.png', clip });
await P.page.evaluate(() => { window.__t.style.fontVariantNumeric = 'lining-nums'; }); await sleep(300); await P.page.screenshot({ path: 'shots/F7_figures_option_lining.png', clip });
await P.page.evaluate(() => { window.__t.style.fontVariantNumeric = ''; window.__t.style.fontFamily = "'EB Garamond', Georgia, serif"; }); await sleep(300); await P.page.screenshot({ path: 'shots/F7_figures_option_ebgaramond.png', clip });
await b.close();
