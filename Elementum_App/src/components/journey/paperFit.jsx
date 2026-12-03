// ===================================================================
// ELEMENTUM · pages that fit  (LS1, LS2 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "identity the long scroll reading pages in our app and avoid
// scroll down to new sections ... apply a different approach such as
// page by page reading journey ... treat each reading section with the
// same significance so the user cannot omit them".
//
// A reading whose length changes with the chart cannot be cut into
// pages by hand. FitPages takes the reading as its natural blocks (a
// passage, a row, a figure with its words) and lays them into as many
// paper pages as the screen needs, so that no page runs past the
// screen into more reading below the fold. A block is never cut. A
// page scrolls only when one block alone is taller than the screen.
//
//   blocks   [{ key, node, group?, breakBefore?, art?, keep? }] in reading order.
//            A new group always starts a new page. keep: a small row that
//            is not parted from its neighbours to make room for the tail.
//   top      (block, cont, art, measuring) => node | null   what heads a
//            page that opens on this block. cont: the page continues its
//            group. art: false when the block's painting has to be left
//            out for the block to fit. measuring: the hidden copy, where
//            a painting that loads later must hold its place.
//   tail     node | null   what closes the reading (a door, a lock). It
//            joins the last page when it fits, else it is a short
//            closing page.
//   nextCard this run of pages ends a reading whose reader shows a "next"
//            card under the last page, so the last page leaves room for it.
//   pageClass a string, or (firstBlock, page) => string.
//
// It measures once in a hidden copy, laid out with the page's own class
// and removed in the same commit (so the card reader never counts it as
// a page and its word count is not doubled), again when the width or
// the height of the screen changes, and again when the fonts arrive.
// Every page it renders is a unit for the card reader.
// ===================================================================
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './paperFit.css';

const BAR = 32; const FOOT = 46; const NEXT = 64;   // the card reader's bar, foot and next card, when they are not on the page to be measured
const px = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };

// how tall a page may be, from the screen it sits in
function budget(probe, last) {
  const sw = probe.closest('.scrollwrap'); const lf = probe.closest('.lf'); const pad = probe.closest('.padv2');
  if (!sw || !lf) return null;
  const cs = pad ? getComputedStyle(pad) : null;
  const gap = px(getComputedStyle(lf).rowGap, 10);
  const bar = lf.querySelector(':scope > .lf-bar'); const foot = lf.querySelector(':scope > .lf-foot'); const next = lf.querySelector(':scope > .lf-next');
  const h = sw.clientHeight - px(cs?.paddingTop, 12) - px(cs?.paddingBottom, 96) - (bar ? bar.offsetHeight : BAR) - (foot ? foot.offsetHeight : FOOT) - 2 * gap;
  return { h, hLast: last ? h - ((next ? next.offsetHeight : NEXT) + gap) : h };
}

// the blocks laid into pages. heights: { top[i], topBare[i], b[i], tail, pad, gap }
function pack(blocks, H, lim, inset, hasTail) {
  const page = (i, art) => { const t = art ? H.top[i] : H.topBare[i]; return { first: i, items: [i], art, h: H.pad + inset + (t ? t + H.gap : 0) + H.b[i] }; };
  const open = (i) => { const p = page(i, !!blocks[i].art); return p.h > lim.h && blocks[i].art ? page(i, false) : p; };
  const pages = []; let cur = null;
  blocks.forEach((b, i) => {
    const fresh = !cur || b.breakBefore || b.group !== blocks[cur.first].group;
    if (!fresh && cur.h + H.gap + H.b[i] <= lim.h) { cur.items.push(i); cur.h += H.gap + H.b[i]; return; }
    cur = open(i); pages.push(cur);
  });
  if (!pages.length) return pages;
  const same = (p, q) => blocks[p.first].group === blocks[q.first].group && !blocks[q.first].breakBefore;
  const retop = (items, art) => { const p = page(items[0], art); items.slice(1).forEach((i) => { p.items.push(i); p.h += H.gap + H.b[i]; }); return p; };
  // no thin page after a full one: a page's last block moves on while that evens the two
  for (let k = pages.length - 1; k > 0; k--) {
    let p = pages[k - 1]; let q = pages[k];
    while (same(p, q) && p.items.length > 1) {
      const p2 = retop(p.items.slice(0, -1), p.art); const q2 = retop([p.items[p.items.length - 1], ...q.items], false);
      if (q2.h > lim.h || Math.abs(p2.h - q2.h) >= Math.abs(p.h - q.h)) break;
      p = p2; q = q2; pages[k - 1] = p; pages[k] = q;
    }
  }
  // the last page also holds the tail and the reader's next card
  let end = pages[pages.length - 1];
  const tailH = hasTail ? H.tail + H.gap : 0;
  while (end.h + tailH > lim.hLast && end.items.length > 1) {
    const moved = end.items[end.items.length - 1];
    if (blocks[moved].keep) break;
    const rest = retop(end.items.slice(0, -1), end.art); const q = retop([moved], false);
    pages[pages.length - 1] = rest; pages.push(q); end = q;
  }
  if (hasTail) { if (end.h + tailH <= lim.hLast || end.items.length === 0) end.tail = true; else pages.push({ first: -1, items: [], art: false, tail: true, h: H.pad + H.tail }); }
  return pages;
}

const fallbackPages = (blocks, n, hasTail) => {
  const pages = []; let cur = null;
  blocks.forEach((b, i) => {
    if (!cur || b.breakBefore || b.group !== blocks[cur.first].group || cur.items.length >= n) { cur = { first: i, items: [i], art: !!b.art }; pages.push(cur); } else cur.items.push(i);
  });
  if (hasTail) { if (pages.length) pages[pages.length - 1].tail = true; else pages.push({ first: -1, items: [], art: false, tail: true }); }
  return pages;
};

function FitInner({ blocks, top, tail, pageClass, last, fallback, inset }) {   // last: see nextCard
  const cls = (b0, pg) => (typeof pageClass === 'function' ? pageClass(b0, pg) : pageClass);
  const probe = useRef(null); const width = useRef(0);
  const [need, setNeed] = useState(true);
  const [pages, setPages] = useState(null);
  const hasTail = !!tail;

  useLayoutEffect(() => {
    if (!need) return;
    const el = probe.current; const row = el?.firstElementChild;
    const lim = el && el.offsetWidth > 0 && row ? budget(el, last) : null;
    const done = (p) => { if (p) setPages(p); setNeed(false); };
    if (!lim) { done(null); return; }
    const cs = getComputedStyle(row); const hOf = (sel) => { const e = row.querySelector(`:scope > [data-fit="${sel}"]`); return e ? e.offsetHeight : 0; };
    const H = { pad: px(cs.paddingTop) + px(cs.paddingBottom), gap: px(cs.rowGap, 10), top: blocks.map((_, i) => hOf(`t${i}`)), topBare: blocks.map((b, i) => (b.art ? hOf(`u${i}`) : hOf(`t${i}`))), b: blocks.map((_, i) => hOf(`b${i}`)), tail: hOf('tail') };
    width.current = el.offsetWidth;
    done(pack(blocks, H, lim, inset, hasTail));
  }, [need, blocks, last, inset, hasTail]);

  useEffect(() => {
    const el = probe.current; if (!el) return undefined;
    const again = () => setNeed(true);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { const w = el.offsetWidth; if (w > 0 && Math.abs(w - width.current) > 1) again(); }) : null;
    if (ro) ro.observe(el);
    window.addEventListener('resize', again);
    let live = true; document.fonts?.ready?.then(() => { if (live) again(); });
    return () => { live = false; if (ro) ro.disconnect(); window.removeEventListener('resize', again); };
  }, []);

  const laid = pages || fallbackPages(blocks, fallback, hasTail);
  const isCont = (i) => i > 0 && !blocks[i].breakBefore && blocks[i].group === blocks[i - 1].group;
  return (
    <>
      <div ref={probe} className="fit-probe" aria-hidden="true">
        {need ? (
          <div className={cls(blocks[0] || null, null)} data-fit-measure="">
            {blocks.map((b, i) => (top ? <div key={`t${b.key}`} className="fit-b fit-top" data-fit={`t${i}`}>{top(b, isCont(i), true, true)}</div> : null))}
            {blocks.map((b, i) => (top && b.art ? <div key={`u${b.key}`} className="fit-b fit-top" data-fit={`u${i}`}>{top(b, isCont(i), false, true)}</div> : null))}
            {blocks.map((b, i) => <div key={`b${b.key}`} className="fit-b" data-fit={`b${i}`}>{b.node}</div>)}
            {tail ? <div className="fit-b fit-tail" data-fit="tail">{tail}</div> : null}
          </div>
        ) : null}
      </div>
      {laid.map((pg) => {
        const b0 = pg.first >= 0 ? blocks[pg.first] : null;
        const head = b0 && top ? top(b0, isCont(pg.first), pg.art, false) : null;
        return (
          <div key={b0 ? b0.key : 'tail'} className={`${cls(b0, pg)}${pg.tail && !b0 ? ' fit-closing' : ''}`}>
            {head ? <div className="fit-b fit-top">{head}</div> : null}
            {pg.items.map((i) => <div key={blocks[i].key} className="fit-b">{blocks[i].node}</div>)}
            {pg.tail ? <div className="fit-b fit-tail">{tail}</div> : null}
          </div>
        );
      })}
    </>
  );
}

export function FitPages({ blocks, top = null, tail = null, pageClass = 'paper dpp-page', nextCard = false, fallback = 2, inset = 0 }) {
  // a new set of blocks is a new reading: it is measured afresh
  const sig = blocks.map((b) => b.key).join('|');
  return <FitInner key={sig} blocks={blocks} top={top} tail={tail} pageClass={pageClass} last={nextCard} fallback={fallback} inset={inset} />;
}
