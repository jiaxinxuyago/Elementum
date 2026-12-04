// Phase 5 buddy check: go somewhere, screenshot the window (the app and the open Schema tab), print what the card holds.
// usage: node peek.mjs <chart> <tier> <height> <name> <step> [step ...]
// steps: go:<route> | jr:<a,b,c> | next:<n> | click:<selector>[@i] | tab:<Axes|Flags|Page> | row:<i> | wait:<ms> | shot:<suffix> | bar:<scrollTop> | filter:<label> | text
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const [chart, tier, h, name, ...steps] = process.argv.slice(2);
const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart, tier, h: Number(h) }); await R.load(); let k = 0;
for (const s of steps) {
  const [op, ...rest] = s.split(':'); const arg = rest.join(':');
  if (op === 'go') await R.go(arg, 1200);
  else if (op === 'jr') await R.jr(arg.split(','), 1200);
  else if (op === 'next') { for (let i = 0; i < Number(arg || 1); i++) await R.next(500); await sleep(600); }
  else if (op === 'click') { const [sel, i] = arg.split('@'); await R.click(sel, Number(i || 0), 900); }
  else if (op === 'tab') { await R.barBtn(new RegExp('^' + arg)).click(); await sleep(500); }
  else if (op === 'filter') { await R.barBtn(new RegExp('^' + arg + ' \\d')).click(); await sleep(400); }
  else if (op === 'row') { await R.page.locator('[data-devbar="panel"] [data-schema-row] > button').nth(Number(arg)).click(); await sleep(500); }
  else if (op === 'bar') { await R.page.evaluate((y) => { document.querySelector('[data-devbar="panel"]').scrollTop = Number(y); }, arg); await sleep(200); }
  else if (op === 'wait') await sleep(Number(arg));
  else if (op === 'eval') { console.log(JSON.stringify(await R.page.evaluate(arg))); }
  else if (op === 'shot') { const f = `shots/${name}${arg ? '-' + arg : ''}.png`; await R.page.screenshot({ path: f }); console.log('shot', f); }
  else if (op === 'panel') { const f = `shots/${name}${arg ? '-' + arg : ''}.png`; const b = await R.page.locator('[data-devbar="panel"]').boundingBox(); await R.page.screenshot({ path: f, clip: { x: Math.max(0, Math.round(b.x - (390 - b.width) / 2)), y: 0, width: 390, height: Number(h) + 40 } }); console.log('panel shot', f, Math.round(b.width), 'x', Math.round(b.height)); }
  else if (op === 'text') {
    const t = await R.tab(IDS); const fp = await R.fp();
    const card = await R.page.evaluate(() => { const V = window.__qa.V; const out = []; const w = document.createTreeWalker(document.querySelector('.el-frame'), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const e = n.parentElement; if (!n.nodeValue.trim() || !V(e)) continue; const r = e.getBoundingClientRect(); const f = document.querySelector('.el-frame').getBoundingClientRect(); if (r.bottom < f.top || r.top > f.bottom) continue; out.push(n.nodeValue.trim()); } return out.join(' · ').slice(0, 700); });
    console.log(`[${++k}] tab: ${t.heads.map((x) => x.id + (x.second ? ' (second)' : '')).join(' + ') || JSON.stringify(t.msg)} | rows ${t.rows.length} | leaf ${fp.leaf} guide ${fp.guide} tabs ${fp.tabs}\n     on the card: ${card}`);
  }
}
console.log('errors', JSON.stringify(R.errs));
await R.close(); await closeAll();
