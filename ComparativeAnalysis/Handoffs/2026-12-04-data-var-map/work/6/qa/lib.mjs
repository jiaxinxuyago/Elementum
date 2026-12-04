// Shared helpers for the final check's walk of the dev link. Read-only: dev hooks and taps on reader controls only.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const SHOTS = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/6/shots/';
export async function launch() {
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  return chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'], proxy: proxy ? { server: proxy } : undefined });
}
export async function openDev(browser, { device = 'off' } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ignoreHTTPSErrors: false });
  const reqs = [];
  ctx.on('request', (r) => reqs.push(r.url()));
  if (device) await ctx.addInitScript((d) => { try { localStorage.setItem('elm.dev.device', d); } catch { /* off */ } }, device);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  return { ctx, page, reqs, errs };
}
// What the Schema tab draws now.
export const readTab = (page) => page.evaluate(() => {
  const bar = document.querySelector('[data-devbar="panel"]');
  if (!bar) return { bar: false };
  const ids = [...bar.querySelectorAll('[data-schema-page]')].map((e) => e.getAttribute('data-schema-page'));
  const lines = [...bar.querySelectorAll('[data-schema-line]')].map((e) => [...e.querySelectorAll(':scope > [data-w]')].map((w) => w.textContent.replace(/ /g, ' ')).join(' - '));
  const rows = bar.querySelectorAll('[data-schema-row]').length;
  const txt = bar.innerText;
  const single = (txt.match(/Singletons only: \d+ of \d+ fields\.|Every field shown\. \d+ of \d+ are singletons\.|No singleton on this page: every field is shown\./g) || []);
  const everyBtn = [...bar.querySelectorAll('button')].some((b) => /^Show every field$/.test(b.textContent.trim()));
  return { bar: true, ids, rows, nlines: lines.length, lines, single, everyBtn, head: txt.slice(0, 400) };
});
// What the app itself shows now, by my own eyes (not the tab's finder).
export const readScreen = (page) => page.evaluate(() => {
  const V = (e) => { if (!e || e.closest('[data-devbar], .jscreen:not(.active), [data-lf-off]')) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
  const heads = [...document.querySelectorAll('h1, h2, .paper-h, .paper-ey, .dpp-eyebrow, .lf-meta')].filter(V).slice(0, 5).map((e) => e.textContent.replace(/\s+/g, ' ').trim().slice(0, 60));
  const lf = [...document.querySelectorAll('.lf')].find(V);
  return { hash: location.hash, screen: window.__screen || null, reader: lf ? (lf.getAttribute('data-reader') || lf.id || lf.className).slice(0, 60) : null, heads };
});
