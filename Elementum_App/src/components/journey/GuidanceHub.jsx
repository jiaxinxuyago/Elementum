// ===================================================================
// ELEMENTUM · the Guidance page as a handscroll (Beta 1, dev link only)
// ===================================================================
// Owner rulings 2026-12-01 and 02: GD1 A (Domains, Life Chapters, Stars and
// the Energy Blueprint live in Guidance), GD5 A (the handscroll), GD6 A (each
// scene keeps a painting from the reader's own chart), GD7 A (the seals
// 宫 运 星 局), ART3 A (the three tool paintings), GD8 (the controls).
//
// The page is "the hub to dig deeper into their Bazi identity after learning
// the five energy" (owner). One long scroll unrolled sideways between its two
// rollers. It opens on the reader's sign, then four scenes. Each scene is a
// lens: the question it answers (where, when, who, why), a painting from the
// reader's chart with their own data over it, a vermilion seal for its mark.
//
// Two actions, each with the sign the app already uses for it (GD8):
//   to READ   the black arrow button, on the scene's own title row
//   to SLIDE  a swipe, the four seals under the scroll, a chevron either side
// Under the scroll, the three tools as boxed rows (a painted leaf, a seal, the
// name, the same black arrow button).
// ===================================================================
import { useEffect, useRef, useState } from 'react';
import { SectionArt, STAR_FAMILY, dmArt, sectionArt } from './inkArt.jsx';
import { GUIDE } from '../guidance/guideName.js';

const RANK = { free: 0, seeker: 1, advisor: 2 };

export default function GuidanceHub({ depth, lines, stem, archetype, sealSrc, tier, onOpenSection, onOpenRoute, onUpgrade, Use, DOM }) {
  const reel = useRef(null); const [at, setAt] = useState(0); const [edge, setEdge] = useState('start');
  // once a session the scroll moves a little and settles, to show that it slides (not with reduced motion)
  useEffect(() => {
    const r = reel.current; if (!r) return undefined;
    let seen = false; try { seen = sessionStorage.getItem('elm.gh.nudge') === '1'; } catch { /* storage off */ }
    if (seen || (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)) return undefined;
    const a = setTimeout(() => r.scrollTo({ left: 64, behavior: 'smooth' }), 700); const b = setTimeout(() => r.scrollTo({ left: 0, behavior: 'smooth' }), 1500);
    try { sessionStorage.setItem('elm.gh.nudge', '1'); } catch { /* storage off */ }
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  const heavy = depth.dm.pages.filter((p) => p.seats.length).slice(0, 2);
  const chap = chapterWordIn(String(depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name || '')) ?? gateWord('month', 'chapter_word');
  const S = depth.stars; const guests = [...S.help, ...S.test, ...S.arriving];
  const zh = depth.blueprint.zh || '';
  const lenses = [
    { key: 'domains', seal: '宫', q: 'Where', name: 'Domains', line: lines.domains, art: sectionArt('dom', heavy[0]?.domain || 'career'),
      data: <span className="gh-doms">{heavy.map((p) => <i key={p.domain}><Use id={DOM[p.domain] || 'dom-career'} /></i>)}</span> },
    { key: 'chapters', seal: '运', q: 'When', name: 'Life Chapters', line: lines.chapters, art: sectionArt('chapter', chap),
      data: <span className="gh-life" aria-hidden="true">{chapterWords().map((n) => <i key={n} className={n === chap ? 'on' : ''}>{n === chap ? n : ''}</i>)}</span> },
    { key: 'stars', seal: '星', q: 'Who', name: 'Stars', line: lines.stars, art: sectionArt('star', STAR_FAMILY[guests[0]?.id] || 'protectors'),
      data: <span className="gh-guests">{guests.slice(0, 2).map((g) => <i key={g.id}>{String(g.en || '').replace(/^The /, '')}</i>)}{guests.length > 2 ? <i className="more">and {guests.length - 2} more</i> : null}</span> },
    { key: 'blueprint', seal: '局', q: 'Why', name: 'Blueprint', line: lines.blueprint, art: dmArt(stem, 1), pill: 'Advisor',
      data: zh ? <span className="gh-zh" aria-hidden="true">{zh}</span> : null },
  ];
  const locked = (t) => (RANK[tier] ?? 0) < (RANK[t] ?? 0);

  // the four stops of the scroll: its opening, then each later scene
  const stops = () => { const r = reel.current; if (!r) return [0]; const max = r.scrollWidth - r.clientWidth; return [...r.querySelectorAll('.gh-scene')].map((k, i) => (i === 0 ? 0 : Math.min(max, k.offsetLeft - 28))); };
  const onScroll = () => { const r = reel.current; if (!r) return; const st = stops(); const max = r.scrollWidth - r.clientWidth; let best = 0; st.forEach((x, i) => { if (x <= r.scrollLeft + 40) best = i; }); if (r.scrollLeft >= max - 4) best = st.length - 1; setAt(best); setEdge(r.scrollLeft < 8 ? 'start' : r.scrollLeft >= max - 4 ? 'end' : ''); };
  const go = (i) => { const st = stops(); const k = Math.max(0, Math.min(st.length - 1, i)); reel.current?.scrollTo({ left: st[k], behavior: 'smooth' }); };

  return (
    <div className="gh">
      <header className="gh-head">
        <h1>Guidance</h1>
        <p>You know your five energies. Four readings look at the same chart from a new side.</p>
      </header>
      <div className="gh-reel" ref={reel} onScroll={onScroll}>
        <div className="gh-paper">
          <span className="gh-rod" aria-hidden="true" />
          <div className="gh-open">
            <img src={sealSrc} alt="" />
            <small>The scroll opens with</small>
            <b>{archetype}</b>
            <span>and your five energies</span>
            <button type="button" className="gh-unroll" onClick={() => go(1)}>Unroll <Use id="ico-chev-r" /></button>
          </div>
          {lenses.map((l) => (
            <button type="button" key={l.key} className="gh-scene" onClick={() => onOpenSection(l.key)} aria-label={`Read ${l.name}: ${l.line}`}>
              <span className="gh-view"><SectionArt src={l.art} shape="scene" />{l.data}</span>
              <span className="gh-cap">
                <span className="gh-seal" aria-hidden="true">{l.seal}</span>
                <span className="gh-capt">
                  <span className="gh-q">{l.q}{l.pill ? <em>{l.pill}</em> : null}</span>
                  <b className="gh-n">{l.name}</b>
                </span>
                <span className="readcirc" aria-hidden="true"><Use id="ico-arrow-r" /></span>
              </span>
              <span className="gh-l">{l.line}</span>
            </button>
          ))}
          <span className="gh-rod end" aria-hidden="true" />
        </div>
      </div>
      <div className="gh-nav">
        <button type="button" className="gh-chev" onClick={() => go(at - 1)} disabled={edge === 'start'} aria-label="Slide the scroll back"><Use id="ico-chev-l" /></button>
        <div className="gh-idx" role="tablist" aria-label="The four readings">
          {lenses.map((l, i) => <button type="button" key={l.key} role="tab" aria-selected={i === at} className={i === at ? 'on' : ''} onClick={() => go(i)} aria-label={l.name}>{l.seal}</button>)}
        </div>
        <button type="button" className="gh-chev" onClick={() => go(at + 1)} disabled={edge === 'end'} aria-label="Slide the scroll on"><Use id="ico-chev-r" /></button>
      </div>
      {/* under the scroll (GD10, owner 2026-12-02): the Guide leads, the Codex beside it, both in view without scrolling */}
      <div className="gh-desk">
        <button type="button" className="cardstock gh-ask" onClick={() => (locked('advisor') ? onUpgrade(GUIDE.ask) : onOpenRoute('app-consultant'))} aria-label={`${GUIDE.ask}. Any question, answered from your chart`}>
          <span className="gh-deskart"><SectionArt src={sectionArt('tool', 'consultant')} shape="scene" /><span className="gh-seal" aria-hidden="true">問</span>
            {locked('advisor') ? <span className="gh-tv"><Use id="ico-lock" /><em>Advisor</em></span> : null}</span>
          <span className="gh-asktxt">
            <b>{GUIDE.ask}</b>
            <span className="gh-field"><span>What is on your mind?</span><span className="readcirc" aria-hidden="true"><Use id="ico-arrow-r" /></span></span>
          </span>
        </button>
        <button type="button" className="cardstock gh-codex" onClick={() => onOpenRoute('app-codex')} aria-label="BaZi Codex. The concepts, in plain words">
          <span className="gh-deskart"><SectionArt src={sectionArt('tool', 'codex')} shape="scene" /><span className="gh-seal" aria-hidden="true">典</span></span>
          <span className="gh-codextxt"><b>BaZi Codex</b><small>The concepts, in plain words</small></span>
          <span className="readcirc" aria-hidden="true"><Use id="ico-arrow-r" /></span>
        </button>
      </div>
    </div>
  );
}
import { chapterWords, chapterWordIn, gateWord } from './journeyWords.js';
