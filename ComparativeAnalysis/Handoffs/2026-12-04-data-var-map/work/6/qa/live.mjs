// The readers' site: read only. No dev bar, no hook, no copy of the map.
import { launch, sleep, SHOTS } from './lib.mjs';
const b = await launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
const reqs = []; ctx.on('request', (r) => reqs.push(r.url()));
const page = await ctx.newPage();
const resp = await page.goto('https://elementum.life/', { waitUntil: 'networkidle', timeout: 60000 });
await sleep(2500);
const r = await page.evaluate(() => ({ devbar: document.querySelectorAll('[data-devbar]').length, schemaPage: typeof window.__schemaPage, goto: typeof window.__goto, seed: typeof window.__seedBirth, journey: typeof window.__journeyGo, hooks: Object.keys(window).filter((k) => k.startsWith('__') && typeof window[k] === 'function'), isLive: document.documentElement.classList.contains('is-live'), dp2: document.documentElement.classList.contains('dp2'), devText: /DEV ONLY/.test(document.body.innerText) }));
console.log('status', resp.status(), JSON.stringify(r));
console.log('requests', reqs.length, 'naming dataVarMap:', reqs.filter((u) => /dataVarMap/i.test(u)).length, 'naming SchemaTab or DevBar:', reqs.filter((u) => /SchemaTab|DevBar|schemaPage/i.test(u)).length);
// the scripts the page loaded: does any hold the map's marker words
const js = [...new Set(reqs.filter((u) => /elementum\.life\/.*\.js(\?|$)/.test(u)))];
let hit = 0; let bytes = 0;
for (const u of js) { const t = await (await ctx.request.get(u)).text(); bytes += t.length; if (/dataVarMap|__schemaPage|data-schema-row|FAMILY_ENERGY_STATE/.test(t)) { hit++; console.log('  marker found in', u.split('/').pop(), (t.match(/dataVarMap[^"' ]{0,40}|__schemaPage|data-schema-row|FAMILY_ENERGY_STATE/g) || []).slice(0, 4)); } }
console.log('scripts loaded', js.length, 'bytes', bytes, 'with a map marker', hit);
await page.screenshot({ path: SHOTS + '08_live_site_no_dev_bar.png' });
await b.close();
