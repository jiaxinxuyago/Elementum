// Shared helpers for the work/10 captures. Works on the dev server and on a build without dev tools:
// the chart is seeded through localStorage, the account and the tier through a mocked Supabase session.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const launch = () => chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
export const GOLD = { year: 1995, month: 4, day: 29, hour: 18 };
const BASE_BIRTH = { hour: 18, hourWindow: null, hourUnknown: false, location: 'Beijing', gender: 'male', polarity: null, notifyOn: true, notifyHour: 8, notifyMinute: 0, notifyMeridiem: 'AM' };
const UID = '00000000-0000-4000-8000-000000000010';
const SB_KEY = 'sb-nbactbfxqslzehzbgetp-auth-token';

// opts: tier 'free'|'seeker'|'advisor' · birth {..} · selfReport {chapter, domains, context, at} | null · date 'YYYY-MM-DD' (shifts the clock) · consent bool
export async function session(browser, base, opts = {}) {
  const { tier = 'free', birth = GOLD, selfReport = null, date = null, consent = false, height = 844, width = 390, extra = {}, drop = [] } = opts;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const signedIn = tier !== 'free' || !!selfReport || !!opts.signedIn;
  const user = { id: UID, aud: 'authenticated', role: 'authenticated', email: 'reader@example.test', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
  const row = { user_id: UID, tier, has_founding: false, has_self_report: !!selfReport };
  const seed = {
    'elm.dev.device': 'off',
    elementum_birthdata_v1: JSON.stringify({ ...BASE_BIRTH, ...birth }),
    ...(signedIn ? {
      [SB_KEY]: JSON.stringify({ access_token: 'test.token.work10', refresh_token: 'r', token_type: 'bearer', expires_in: 360000000, expires_at: 1988150400, user }),
      elementum_tiercache_v1: JSON.stringify({ userId: UID, tier, hasFounding: false, hasSelfReport: !!selfReport }),
    } : {}),
    ...(selfReport ? { elementum_selfreport_v1: JSON.stringify(selfReport), elementum_hasselfreport_v1: '1' } : {}),
    ...(consent ? { elementum_consultant_consent_v1: '1' } : {}),
    ...extra,
  };
  if (drop.length) { const bd = JSON.parse(seed.elementum_birthdata_v1); for (const k of drop) delete bd[k]; seed.elementum_birthdata_v1 = JSON.stringify(bd); }
  await ctx.addInitScript(([s, d]) => {
    try { if (!localStorage.getItem('__w10')) { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('__w10', '1'); } } catch { /* */ }
    if (d) { const RD = Date; const off = new RD(d + 'T10:00:00').getTime() - RD.now();
      class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(RD.now() + off); } static now() { return RD.now() + off; } }
      window.Date = FD; }
  }, [seed, date]);
  const sent = []; const ext = [];
  await ctx.route((u) => !/^https?:\/\/localhost[:/]/.test(String(u)), async (route) => {
    const req = route.request(); const url = req.url();
    if (/supabase\.co\/rest\/v1\/entitlements/.test(url)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(signedIn ? [row] : []) });
    if (/supabase\.co\/auth\/v1\/user/.test(url)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) });
    if (/supabase\.co/.test(url)) return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
    if (/elementum-llm.*\/chat/.test(url)) {
      if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS' } });
      try { sent.push(JSON.parse(req.postData() || '{}')); } catch { sent.push({ raw: req.postData() }); }
      const sse = 'data: {"type":"content_block_delta","delta":{"text":"A test reply."}}\n\n';
      return route.fulfill({ status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'text/event-stream' }, body: sse });
    }
    if (/fonts\.(googleapis|gstatic)\.com/.test(url)) { ext.push(url.slice(0, 60)); return route.continue().catch(() => {}); }
    ext.push('aborted ' + url.slice(0, 80)); return route.abort();
  });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(base, { waitUntil: 'load' }); await sleep(1200);
  const P = { ctx, page, errs, sent, ext };
  P.hash = async (h, wait = 1300) => { await page.evaluate((x) => { window.location.hash = '#/' + x; }, h); await sleep(wait); };
  P.hide = () => page.addStyleTag({ content: '.devbar,.dev-bar,[data-devbar],.dvb{display:none!important}' }).catch(() => {});
  P.shot = async (path) => { await page.evaluate(() => document.fonts && document.fonts.ready); await sleep(250); await page.screenshot({ path }); };
  P.clickText = async (re, sel = 'button, [role="button"], a, span, div') => page.evaluate(([src, s, fl]) => { const r = new RegExp(src, fl); const els = [...document.querySelectorAll(s)].filter((e) => e.offsetParent !== null && r.test((e.textContent || '').trim()) ); const el = els.sort((a, b) => a.textContent.length - b.textContent.length)[0]; if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }, [re.source, sel, re.flags]);
  // turn the cards of a reader until `sel` is on screen, then centre it
  P.reveal = async (sel, max = 60) => {
    for (let i = 0; i < max; i++) {
      const on = await page.evaluate((s) => { const e = [...document.querySelectorAll(s)].find((x) => x.offsetParent !== null && !x.closest('.jscreen:not(.active), [data-lf-off], .fit-probe')); if (!e) return false; e.scrollIntoView({ block: 'center' }); return true; }, sel);
      if (on) { await sleep(500); return i; }
      const went = await page.evaluate(() => { const bs = [...document.querySelectorAll('button[aria-label="Next card"]')].filter((x) => x.offsetParent && !x.disabled && !x.closest('.jscreen:not(.active)')); const b = bs[bs.length - 1]; if (!b) return false; b.click(); return true; });
      if (!went) return -1; await sleep(450);
    }
    return -1;
  };
  P.text = () => page.evaluate(() => (document.querySelector('.el-frame') || document.body).innerText);
  P.scrollTo = async (sel) => { await page.evaluate((s) => { const e = document.querySelector(s); if (e) e.scrollIntoView({ block: 'center' }); }, sel); await sleep(350); };
  return P;
}
