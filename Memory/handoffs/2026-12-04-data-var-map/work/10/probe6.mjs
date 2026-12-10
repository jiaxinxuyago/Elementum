// the dev bar's Schema tab on the page of a year with no reading: which page of the map it names, and whether each field's element is found
import { launch, session, sleep } from './lib.mjs';
const base = process.argv[2]; const b = await launch();
const P = await session(b, base, { tier: 'seeker', date: '2027-03-01' }); await P.hash('app-today', 900); await P.hash('app-year', 2000);
const at = async (label) => { const r = await P.page.evaluate(() => window.__schemaPage({ probe: true })); console.log(label, JSON.stringify(r.ids), r.rows.map((x) => `${x.field}: ${x.on}`).filter((x, i, a) => a.indexOf(x) === i).join(' | ').slice(0, 700)); };
await at('this year (written)   ');
await P.page.evaluate(() => [...document.querySelectorAll('.yr-switch button')].find((e) => /year before/i.test(e.textContent)).click()); await sleep(1500);
await at('the year before (none)');
await P.page.evaluate(() => [...document.querySelectorAll('.yr-switch button')].find((e) => /This year/i.test(e.textContent)).click()); await sleep(1500);
await at('back to this year     ');
console.log('page errors', P.errs.length);
await b.close();
