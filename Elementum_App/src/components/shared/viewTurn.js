// ===================================================================
// ELEMENTUM · one page melting into the next  (MO2 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "make sure all the interactions and transitions are as smooth
// as possible from the web app, no glitches and blinks are allowed."
//
// Measured (MO2 sweep): every page turn and every change of screen cut
// the old page in one frame, showed bare paper for 50 to 150 ms, then
// faded the new page in. That bare paper is the blink.
//
// The browser's own view transition holds a picture of the old page and
// melts it into the new one, so the paper is never bare. Where the
// browser has no view transitions, or the reader asked for reduced
// motion, the caller keeps its old path and nothing else changes.
//
//   viewTurn(kind, update, after)   update runs synchronously inside the
//                            transition, then `after` (settling work on
//                            the new page, before it is pictured).
//                            Returns false when it did not run, and the
//                            caller then updates itself.
//   viewTurnAsync(kind, start)   for an update React commits later (a
//                            transition): start() begins it and the
//                            returned settle() is called once the new
//                            page is in the document.
// `kind` lands on <html data-vt> for the stylesheet (motion.css).
// ===================================================================
import { flushSync } from 'react-dom';
import { DP2 } from '../../designPass.js';

const can = DP2 && typeof document !== 'undefined' && typeof document.startViewTransition === 'function';
const still = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
let live = 0;
const begin = (kind) => { const id = (live += 1); document.documentElement.dataset.vt = kind; return id; };
// a transition overtaken by the next one rejects its promises. That is expected and not an error.
const quiet = (t) => { t.ready?.catch(() => {}); t.updateCallbackDone?.catch(() => {}); };
const end = (id) => { if (live === id) delete document.documentElement.dataset.vt; };

// While a transition runs the browser shows pictures of the page, and a tap lands on the document, not on a button.
// A reader who turns pages quickly, or changes their mind between tabs, would lose that tap. So a tap that lands
// on the document ends the melt at once and is handed to the control now under the finger, when that control is
// one that stays put from page to page (the reader's turn buttons and tap zone, a tab, a back row). A tap on
// anything else is let go, as it would not be the thing the reader saw.
const KEEPS = 'button[aria-label="Next card"], button[aria-label="Previous card"], .lf-next, nav.tabbar .tab, .backrow, .al-back, .cmp-back, .lf-cards .lf-body';
let running = null;
if (can) {
  document.addEventListener('click', (e) => {
    const t = running; if (!t || e.target !== document.documentElement) return;
    const x = e.clientX; const y = e.clientY;
    try { t.skipTransition(); } catch { /* already over */ }
    const hand = () => requestAnimationFrame(() => {
      const el = document.elementFromPoint(x, y); const hit = el && el !== document.documentElement ? el.closest(KEEPS) : null;
      if (!hit) return;
      if (hit.matches('.lf-cards .lf-body')) hit.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: y })); else hit.click();
    });
    t.finished.then(hand, hand);
  }, true);
}
const track = (t) => { running = t; const off = () => { if (running === t) running = null; }; t.finished.then(off, off); };

export const VIEW_TURN = can;

// The pictures on the page that is arriving, decoded before it is shown, so none pops in a frame or two after the
// page has settled. Bounded: a slow picture holds the old page for a quarter of a second at most.
export function picturesReady(ms = 240) {
  let late;
  // only pictures the reader is about to see: on screen, and not on a screen of the stage that is waiting out of sight
  const shown = (i) => { if (i.closest('.jscreen:not(.active)')) return false; const r = i.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight; };
  try { late = [...document.images].filter((i) => (!i.complete || !i.naturalWidth) && shown(i)).slice(0, 24); } catch { late = []; }
  if (!late.length) return null;
  const each = late.map((i) => (typeof i.decode === 'function' ? i.decode().catch(() => {}) : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); })));
  return Promise.race([Promise.all(each), new Promise((r) => setTimeout(r, ms))]);
}

export function viewTurn(kind, update, after = null) {
  if (!can || still()) return false;
  const id = begin(kind);
  try {
    const t = document.startViewTransition(() => { flushSync(update); if (after) after(); return picturesReady() || undefined; });
    quiet(t); track(t); t.finished.then(() => end(id), () => end(id));
    return true;
  } catch { end(id); return false; }
}

export function viewTurnAsync(kind, start) {
  if (!can || still()) return null;
  const id = begin(kind);
  let settle = () => {};
  try {
    const t = document.startViewTransition(() => new Promise((res) => { settle = res; start(); setTimeout(res, 700); }));
    quiet(t); track(t); t.finished.then(() => end(id), () => end(id));
    return () => settle();
  } catch { end(id); return null; }
}
