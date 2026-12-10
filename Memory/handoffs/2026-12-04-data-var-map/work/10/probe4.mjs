import { launch, session, sleep } from './lib.mjs';
const [base, out] = process.argv.slice(2); const b = await launch();
const P = await session(b, base, { tier: 'seeker', date: '2027-03-01' }); await P.hash('app-today', 900); await P.hash('app-year', 2000);
await P.shot(out + '_cat.png');
await P.page.click('.yc-tile-energy'); await sleep(1500); await P.shot(out + '_energy.png');
await P.page.evaluate(() => document.querySelector('.backrow, .al-back, [aria-label="Back"]')?.click()); await sleep(1200);
await P.page.click('.yc-tile-zodiac'); await sleep(1500); await P.shot(out + '_zodiac.png');
console.log(await P.page.evaluate(() => document.querySelector('main.al.yc')?.outerHTML.slice(0, 1500)));
await b.close();
