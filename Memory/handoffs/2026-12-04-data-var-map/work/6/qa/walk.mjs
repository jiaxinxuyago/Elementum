// The final check's walk of https://dev.elementum.life/ with the Schema tab open. Read-only.
import fs from 'node:fs';
import { launch, openDev, sleep, readTab, readScreen, SHOTS } from './lib.mjs';
const MAP = JSON.parse(fs.readFileSync('/home/user/elementum/Reading/Database/datamap/pages.json', 'utf8')).pages;
const byId = Object.fromEntries(MAP.map((p) => [p.id, p]));
const b = await launch();
const { page, reqs, errs } = await openDev(b);
await page.goto('https://dev.elementum.life/', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForFunction(() => !!window.__seedBirth && !!window.__goto, null, { timeout: 30000 });
await page.evaluate(() => { window.__seedBirth({ year: 1988, month: 11, day: 3, hour: 7 }); window.__setTier('advisor'); });
await sleep(800);
const go = async (r, ms = 1200) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
const jr = async (...a) => { await page.evaluate(() => window.__goto('app-reading')); await page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); await sleep(300); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1200); };
const tap = async (sel, i = 0, ms = 1200) => {
  const ok = await page.evaluate(([s, k]) => { const V = (e) => { if (e.closest('.jscreen:not(.active), [data-lf-off], [data-devbar]')) return false; const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5; }; const v = [...document.querySelectorAll(s)].filter((e) => V(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]);
  await sleep(ms); return ok;
};
const next = () => tap('button[aria-label="Next card"]', 0, 1200);
await jr('catalogue');
const bar = page.locator('[data-devbar="panel"]');
await bar.locator('button', { hasText: /^Schema$/ }).click(); await sleep(2500);

const out = []; const FORM = /^.+ - .+ - (.+ × \d+( \(\d+ to write\))?(, each year sign)?|no axis)$/;
const stop = async (label, expect, shot) => {
  const s = await readScreen(page); const t = await readTab(page);
  const kinds = (t.ids || []).map((i) => byId[i]?.kind || '?');
  const exp = new RegExp(expect);
  const named = (t.ids || []).some((i) => exp.test(i));
  const bad = (t.lines || []).filter((l) => !FORM.test(l));
  const cat = kinds.some((k) => k === 'catalogue' || k === 'art');
  // on a catalogue or art page: only singleton rows are drawn, unless the page has none
  let singOk = null;
  if (cat) {
    const p = byId[t.ids.find((i) => ['catalogue', 'art'].includes(byId[i]?.kind))];
    const nSing = p.fields.filter((f) => f.singleton).length;
    singOk = nSing ? (t.rows === nSing && t.everyBtn) : (t.rows === p.fields.length && t.single.some((x) => /No singleton/.test(x)));
  }
  const r = { label, expect, ids: t.ids, kinds, named, rows: t.rows, lines: t.nlines, badForm: bad.length, bad: bad.slice(0, 2), single: t.single, everyBtn: t.everyBtn, singOk, screen: s, first: (t.lines || []).slice(0, 2) };
  out.push(r);
  console.log(`${named ? 'ok  ' : 'MISS'} ${label} | tab: ${(t.ids || []).join('+') || 'none'} [${kinds.join(',')}] rows ${t.rows} lines ${t.nlines} badform ${bad.length}${cat ? ` | singletons ${singOk ? 'ok' : 'WRONG'} (${t.single.join(' ')})` : ''} | screen ${s.hash} ${s.heads.slice(0, 2).join(' / ')}`);
  if (shot) await page.screenshot({ path: SHOTS + shot });
  return r;
};

// reading
await stop('reading catalogue', '^reading\\.catalogue$', '01_catalogue_singletons.png');
await jr('run'); await stop('dm run p1', '^reading\\.dm\\.');
await next(); await stop('dm run p2', '^reading\\.dm\\.');
await next(); await stop('dm run p3', '^reading\\.dm\\.');
await jr('element', 'fire'); await stop('energy hub fire', '^reading\\.energy$');
await jr('elsec', 'fire', 'fn'); await stop('function reading p1', '^reading\\.energy\\.fn\\.open$', '02_function_reading_rows.png');
await next(); await stop('function reading p2', '^reading\\.energy\\.fn\\.');
await next(); await stop('function reading p3', '^reading\\.energy\\.fn\\.');
await jr('elsec', 'water', 'mech'); await stop('energy own p1', '^reading\\.energy\\.own\\.');
await jr('sheet', 'fire'); await stop('element sheet', '^reading\\.sheet$');
await jr('catalogue'); if (await tap('.v5-iddoor', 0, 1400)) { await stop('day master page 1', '^reading\\.daymaster\\.'); await next(); await stop('day master page 2', '^reading\\.daymaster\\.'); }
// guidance
await go('app-today', 600); await go('app-guidance', 1500); await stop('guidance hub', '^guidance\\.hub$');
await jr('domains'); await stop('domains catalogue', '^guidance\\.domains$');
await jr('domain', 'Career'); await stop('domain Career p1', '^guidance\\.domain\\.open$');
await next(); await stop('domain Career p2', '^guidance\\.domain\\.');
await jr('chapters'); await stop('life chapters p1', '^guidance\\.chapters\\.open$');
await next(); await stop('life chapters p2', '^guidance\\.chapters\\.');
await next(); await stop('life chapters p3', '^guidance\\.chapters\\.');
await jr('stars'); await stop('stars p1', '^guidance\\.stars\\.open$');
await next(); await stop('stars p2', '^guidance\\.stars\\.');
await jr('blueprint'); await stop('blueprint p1', '^guidance\\.blueprint\\.open$');
await next(); await stop('blueprint p2', '^guidance\\.blueprint\\.');
await go('app-today', 600); await go('app-consultant', 1400); await stop('mentor', '^guidance\\.mentor$');
// codex
await go('app-codex', 1400); await stop('codex hub', '^codex\\.hub$');
// almanac
await go('app-today', 1400); await stop('almanac hub', '^almanac\\.hub$');
await go('app-day', 1400); await stop('almanac day', '^almanac\\.day$');
if (await tap('.adb-tile-sits', 0, 1400)) { await stop('day reading p1', '^almanac\\.day\\.sits\\.'); await next(); await stop('day reading p2', '^almanac\\.day\\.sits\\.'); }
await go('app-today', 600); await go('app-month', 1400); await stop('almanac month', '^almanac\\.month$');
await go('app-today', 600); await go('app-year', 1500); await stop('almanac year', '^almanac\\.year$', '03_almanac_year.png');
if (await tap('.yc-tile-energy', 0, 1500)) { await stop('year energy p1', '^almanac\\.year\\.energy\\.'); await next(); await stop('year energy p2', '^almanac\\.year\\.energy\\.'); }
await go('app-today', 600); await go('app-year', 1200); if (await tap('.yc-tile-zodiac', 0, 1500)) { await stop('year zodiac p1', '^almanac\\.year\\.zodiac\\.'); }
// compatibility
await go('app-today', 600); await go('app-compat', 1400); await stop('compat door', '^compat\\.door$');
await page.evaluate(() => window.__seedCompat({ year: 1990, month: 9, day: 17, hour: 5 })); await sleep(900); await go('app-today', 500); await go('app-compat', 1400); await stop('compat reveal', '^compat\\.(reveal|door)$');
if (await tap('.cmp .cmp-tile-fit', 0, 1400)) { await stop('compat fit p1', '^compat\\.fit\\.'); await next(); await stop('compat fit p2', '^compat\\.fit\\.'); }
// profile
await go('app-today', 600); await go('app-profile', 1400); await stop('profile', '^profile$');
await go('app-pillars', 1400); await stop('birth chart', '^profile\\.chart$');
await go('chart-resonance', 1400); await stop('hour finder', '^profile\\.hour\\.');
// first run and the revelation
await go('welcome', 1400); await stop('welcome', '^firstrun\\.welcome$');
await go('step1', 1300); await stop('step1', '^firstrun\\.step1$');
await go('step3', 1300); await stop('step3', '^firstrun\\.step3$');
await go('step5', 1300); await stop('step5', '^firstrun\\.step5$');
await go('step7a', 1300); await stop('step7a', '^firstrun\\.step7a$');
await go('reveal', 1300); await stop('revelation', '^revelation\\.');
// upgrade: a locked door at the Free tier
await page.evaluate(() => window.__setTier('free')); await sleep(600);
await go('app-codex', 1300);
const opened = await page.evaluate(() => { const rows = [...document.querySelectorAll('[data-codex] *')].filter((e) => /◆ Seeker/.test(e.textContent) && e.children.length === 0); const r = rows[0]?.closest('button, [role=button], div[style*="cursor"]'); if (!r) return false; r.click(); return true; });
await sleep(1200); await stop('codex entry (Free, a Seeker entry)', '^codex\\.(entry|hub)$');
const unlocked = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((e) => /Unlock with Seeker/.test(e.textContent) && !e.closest('[data-devbar]')); if (!b) return false; b.click(); return true; });
await sleep(1400); if (unlocked) await stop('upgrade sheet', '^upgrade\\.sheet$'); else console.log('no Unlock button found', opened);
await page.evaluate(() => { const m = document.querySelector('[role="dialog"][aria-label="Upgrade"]'); const x = m && (m.querySelector('[aria-label="Close"]') || [...m.querySelectorAll('button')].find((e) => /close|not now|maybe later/i.test(e.textContent))); if (x) x.click(); });
await sleep(600);

const areas = new Set(out.flatMap((r) => r.ids.map((i) => i.split('.')[0])));
const pagesSeen = new Set(out.flatMap((r) => r.ids));
console.log(`\nstops ${out.length}, named ${out.filter((r) => r.named).length}, distinct pages ${pagesSeen.size}, areas ${[...areas].join(' ')}`);
console.log('bad form lines', out.reduce((n, r) => n + r.badForm, 0), 'of', out.reduce((n, r) => n + r.lines, 0));
console.log('catalogue or art stops', out.filter((r) => r.singOk !== null).length, 'singletons right', out.filter((r) => r.singOk === true).length);
console.log('page errors', errs.length, errs.slice(0, 3));
fs.writeFileSync('walk_result.json', JSON.stringify(out, null, 1));
await b.close();
