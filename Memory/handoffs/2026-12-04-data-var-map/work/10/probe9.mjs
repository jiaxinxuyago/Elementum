// the dev bar's Schema tab on the hour finder's result: the page it names and whether each field's element is found
import { launch, session, sleep, GOLD } from './lib.mjs';
const b = await launch(); const P = await session(b, process.argv[2], { tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } });
await P.hash('chart-resonance'); await P.clickText(/^Begin/, 'button'); await sleep(500);
for (const i of [1, 0, 3]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(500); }
const r = await P.page.evaluate(() => window.__schemaPage({ probe: true }));
console.log(JSON.stringify(r.ids), r.rows.map((x) => `${x.field}: ${x.on}`).filter((x, i, a) => a.indexOf(x) === i).join(' | '));
await b.close();
