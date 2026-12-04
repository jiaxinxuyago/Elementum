import { launch, session, sleep } from './lib.mjs';
const base = process.argv[2]; const b = await launch();
const P = await session(b, base, { tier: 'free' });
await P.hash('app-pillars');
console.log('hash', await P.page.evaluate(() => location.hash), 'dp2', await P.page.evaluate(() => document.documentElement.className));
console.log((await P.text()).slice(0, 300).replace(/\n/g, ' | '));
console.log('ext', P.ext, 'errs', P.errs, 'fonts', await P.page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).filter((x, i, a) => a.indexOf(x) === i)));
await P.shot(process.argv[3]);
await b.close();
