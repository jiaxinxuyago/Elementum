import { launch, session, sleep } from './lib.mjs';
import crypto from 'node:crypto';
const b = await launch(); const SR = { chapter: 'Transition', domains: ['Career'], context: 'PERSONAL TEXT', at: '2026-11-20T09:00:00.000Z' };
for (const base of ['http://localhost:5214/', 'http://localhost:5215/']) for (let k = 0; k < 3; k++) {
  const P = await session(b, base, { tier: 'advisor', selfReport: SR });
  for (const r of ['app-reading', 'app-daymaster']) await P.hash(r, 1700);
  await sleep(k * 1500);
  const full = await P.page.evaluate(() => (document.querySelector('.el-frame') || document.body).innerText.replace(/\s+/g, ' '));
  console.log(base, 'wait', k * 1500, 'chars', full.length, 'sha', crypto.createHash('sha256').update(full).digest('hex').slice(0, 12), 'chapters as cards', /rust ones weigh on it\. Tap to go on/.test(full));
  await P.ctx.close();
}
await b.close();
