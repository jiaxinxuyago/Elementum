import fs from 'node:fs';
import { launch, session, sleep, GOLD } from './lib.mjs';
const base = process.argv[2]; const b = await launch(); const out = {};
const re = /.{0,60}\b(Seek|SEEK|Ease|EASE)\b.{0,60}/g;
// 1. Day Master page under DP2
for (const tier of ['free', 'seeker']) {
  const P = await session(b, base, { tier }); await P.hash('app-daymaster', 2500);
  const t = await P.page.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  out[`daymaster_${tier}`] = [...t.matchAll(re)].map((m) => m[0]);
  out[`daymaster_${tier}_head`] = t.slice(0, 200);
  await P.ctx.close();
}
// 2. the share card from the reading
{
  const P = await session(b, base, { tier: 'seeker' }); await P.hash('app-reading', 2500);
  const hasShare = await P.page.evaluate(() => [...document.querySelectorAll('button')].filter((x) => /share/i.test(x.textContent + (x.getAttribute('aria-label') || ''))).map((x) => (x.getAttribute('aria-label') || x.textContent).slice(0, 40)));
  out.share_buttons = hasShare;
  const clicked = await P.page.evaluate(() => { const x = [...document.querySelectorAll('button')].find((e) => /share/i.test(e.textContent + (e.getAttribute('aria-label') || '')) && e.offsetParent); if (x) { x.click(); return true; } return false; }); await sleep(1500);
  const cards = await P.page.evaluate(() => [...document.querySelectorAll('.share-card')].map((c) => c.getAttribute('data-var') + ': ' + c.innerText.replace(/\s+/g, ' ').slice(0, 300)));
  out.share_clicked = clicked; out.share_cards = cards; await P.shot(`${process.argv[3]}/share_dev.png`);
  await P.ctx.close();
}
// 3. the codex entry after the tap, and back
{
  const P = await session(b, base, { tier: 'free' }); await P.hash('app-pillars', 2000);
  await P.page.click('.codex-link'); await sleep(1600);
  out.codex = await P.page.evaluate(() => ({ hash: location.hash, open: [...document.querySelectorAll('[aria-expanded="true"]')].map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 80)), text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 700) }));
  await P.shot(`${process.argv[3]}/codex_dev.png`);
  // back button in the codex
  const backed = await P.page.evaluate(() => { const x = [...document.querySelectorAll('button')].find((e) => /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.offsetParent); if (x) { x.click(); return (x.getAttribute('aria-label') || x.textContent).slice(0, 30); } return null; }); await sleep(1400);
  out.codex_back_button = backed; out.codex_back_hash = await P.page.evaluate(() => location.hash);
  await P.page.goto(base + '#/app-pillars'); await sleep(1500); await P.page.click('.codex-link'); await sleep(1400); await P.page.goBack(); await sleep(1400);
  out.codex_history_back_hash = await P.page.evaluate(() => location.hash);
  // keyboard
  await P.page.goto(base + '#/app-pillars'); await sleep(1500); await P.page.focus('.codex-link'); await P.page.keyboard.press('Enter'); await sleep(1400);
  out.codex_enter_hash = await P.page.evaluate(() => location.hash);
  await P.ctx.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
