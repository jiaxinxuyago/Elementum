// ===================================================================
// ELEMENTUM · the Guidance page as the hub of the four readings (Beta 1)
// ===================================================================
// Owner GD1 A (2026-12-01): Domains, Life Chapters, Stars and the Energy
// Blueprint live in Guidance. Owner 2026-12-01, second note: the page is
// "the hub to dig deeper into their Bazi identity after learning the five
// energy", and each feature should feel like "a new perspective lens".
//
// The three tools are album leaves under the scroll: one object seen close, a seal, a verb.
// (Test painted 2026-12-01: tool_consultant. Self-Report and the Codex keep their earlier paintings until the look is approved.)
//
// So each reading is a lens: the question it answers (where, when, who, why),
// a painting of its own taken from the reader's chart, and the reader's own
// data drawn over the painting (their heaviest domains, their place on the
// life line, their guests by name, their structure's characters).
// Two layouts are built for the owner to choose between (GD5):
//   'hub'   the reader's sign at the centre, the four lenses around it
//   'path'  a path that descends from the sign through the four lenses
// Dev link only (DP2). The layout is read from localStorage 'elm.dev.gh'.
// ===================================================================
import { useRef, useState } from 'react';
import { IS_DEV_TOOLS } from '../../devtools.js';
import { SectionArt, STAR_FAMILY, dmArt, sectionArt } from './inkArt.jsx';

const TOOLS = [
  { key: 'consultant', seal: '問', art: sectionArt('tool', 'consultant'), route: 'app-consultant', tier: 'advisor', label: 'Advisor', verb: 'Ask', title: 'AI Consultant', sub: 'Ask anything, anytime' },
  { key: 'selfreport', seal: '省', art: sectionArt('tool', 'selfreport'), route: 'app-selfreport', tier: 'seeker', label: 'Seeker', verb: 'Tune', title: 'Self-Report', sub: 'Calibrate your reading' },
  { key: 'codex', seal: '典', art: sectionArt('tool', 'codex'), route: 'app-codex', tier: 'free', label: 'Free', verb: 'Learn', title: 'BaZi Codex', sub: 'The concepts, in plain words' },
];
const RANK = { free: 0, seeker: 1, advisor: 2 };
const VARIANTS = ['scroll', 'hub', 'path'];
const variantOf = () => { try { const v = localStorage.getItem('elm.dev.gh'); return VARIANTS.includes(v) ? v : 'scroll'; } catch { return 'scroll'; } };

export default function GuidanceHub({ depth, lines, stem, archetype, sealSrc, tier, onOpenSection, onOpenRoute, onUpgrade, Use, DOM }) {
  const [variant, setVariant] = useState(variantOf);
  const reel = useRef(null); const [at, setAt] = useState(0);
  const heavy = depth.dm.pages.filter((p) => p.seats.length).slice(0, 2);
  const chap = (String(depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name || '').match(/Early|Rising|Home|Late/) || ['Rising'])[0];
  const S = depth.stars; const guests = [...S.help, ...S.test, ...S.arriving];
  const zh = depth.blueprint.zh || '';
  const lenses = [
    { key: 'domains', seal: '宫', q: 'Where', name: 'Domains', line: lines.domains, art: sectionArt('dom', heavy[0]?.domain || 'career'),
      data: <span className="gh-doms">{heavy.map((p) => <i key={p.domain}><Use id={DOM[p.domain] || 'dom-career'} /></i>)}</span> },
    { key: 'chapters', seal: '运', q: 'When', name: 'Life Chapters', line: lines.chapters, art: sectionArt('chapter', chap),
      data: <span className="gh-life" aria-hidden="true">{['Early', 'Rising', 'Home', 'Late'].map((n) => <i key={n} className={n === chap ? 'on' : ''}>{n === chap ? n : ''}</i>)}</span> },
    { key: 'stars', seal: '星', q: 'Who', name: 'Stars', line: lines.stars, art: sectionArt('star', STAR_FAMILY[guests[0]?.id] || 'protectors'),
      data: <span className="gh-guests">{guests.slice(0, 2).map((g) => <i key={g.id}>{String(g.en || '').replace(/^The /, '')}</i>)}{guests.length > 2 ? <i className="more">and {guests.length - 2} more</i> : null}</span> },
    { key: 'blueprint', seal: '局', q: 'Why', name: 'Blueprint', line: lines.blueprint, art: dmArt(stem, 1), pill: 'Advisor',
      data: zh ? <span className="gh-zh" aria-hidden="true">{zh}</span> : null },
  ];
  const locked = (t) => (RANK[tier] ?? 0) < (RANK[t] ?? 0);
  const tools = (
    <>
      <span className="gh-lab">Three ways to go further</span>
      <div className="gh-tools">
        {TOOLS.map((t) => (
          <button type="button" key={t.key} className="cardstock gh-tool" onClick={() => (locked(t.tier) ? onUpgrade(t.title) : onOpenRoute(t.route))}>
            <span className="gh-leaf"><SectionArt src={t.art} shape="scene" /><span className="gh-seal" aria-hidden="true">{t.seal}</span></span>
            <span className="gh-ttxt">
              <span className="gh-tv">{t.verb}{locked(t.tier) ? <><Use id="ico-lock" /><em>{t.label}</em></> : null}</span>
              <b>{t.title}</b>
              <small>{t.sub}</small>
            </span>
            <span className="readcirc sm" aria-hidden="true"><Use id="ico-arrow-r" /></span>
          </button>
        ))}
      </div>
    </>
  );
  const head = (
    <header className="gh-head">
      <h1>Guidance</h1>
      <p>You know your five energies. Four readings look at the same chart from a new side.</p>
    </header>
  );

  // dev link only: the three layouts side by side for the owner's ruling
  const devSwitch = IS_DEV_TOOLS ? (
    <div className="gh-dev">{VARIANTS.map((v) => <button type="button" key={v} className={v === variant ? 'on' : ''} onClick={() => { try { localStorage.setItem('elm.dev.gh', v); } catch { /* storage off */ } setVariant(v); }}>{v}</button>)}</div>
  ) : null;

  // The handscroll (owner 2026-12-01): one long scroll unrolled sideways between its two rollers.
  // It opens on the reader's sign, then four scenes, each marked with a vermilion seal.
  if (variant === 'scroll') {
    const onScroll = () => { const r = reel.current; if (!r) return; const kids = [...r.querySelectorAll('.gh-scene')]; const mid = r.scrollLeft + r.clientWidth / 2; let best = 0; kids.forEach((k, i) => { if (k.offsetLeft <= mid) best = i; }); setAt(best); };
    const go = (i) => { const k = reel.current?.querySelectorAll('.gh-scene')[i]; if (k) reel.current.scrollTo({ left: k.offsetLeft - 28, behavior: 'smooth' }); };
    return (
      <div className="gh gh-scrollv">
        {head}
        <div className="gh-reel" ref={reel} onScroll={onScroll}>
          <div className="gh-paper">
            <span className="gh-rod" aria-hidden="true" />
            <div className="gh-open">
              <img src={sealSrc} alt="" />
              <small>The scroll opens with</small>
              <b>{archetype}</b>
              <span>and your five energies</span>
              <em>Unroll <Use id="ico-arrow-r" /></em>
            </div>
            {lenses.map((l) => (
              <button type="button" key={l.key} className="gh-scene" onClick={() => onOpenSection(l.key)}>
                <span className="gh-view"><SectionArt src={l.art} shape="scene" />{l.data}</span>
                <span className="gh-cap">
                  <span className="gh-seal" aria-hidden="true">{l.seal}</span>
                  <span className="gh-capt">
                    <span className="gh-q">{l.q}{l.pill ? <em>{l.pill}</em> : null}</span>
                    <b className="gh-n">{l.name}</b>
                  </span>
                </span>
                <span className="gh-l">{l.line}</span>
                <span className="gh-go">Read {l.name}<span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
              </button>
            ))}
            <span className="gh-rod end" aria-hidden="true" />
          </div>
        </div>
        <div className="gh-idx" role="tablist" aria-label="The four readings">
          {lenses.map((l, i) => <button type="button" key={l.key} role="tab" aria-selected={i === at} className={i === at ? 'on' : ''} onClick={() => go(i)} aria-label={l.name}>{l.seal}</button>)}
        </div>
        {tools}
        {devSwitch}
      </div>
    );
  }

  if (variant === 'path') {
    return (
      <div className="gh gh-path">
        {head}
        <div className="gh-trail">
          <div className="gh-origin"><img src={sealSrc} alt="" /><span><small>You begin here</small><b>{archetype} and your five energies</b></span></div>
          {lenses.map((l, i) => (
            <button type="button" key={l.key} className={`gh-step${i % 2 ? ' alt' : ''}`} onClick={() => onOpenSection(l.key)}>
              <span className="gh-node" aria-hidden="true" />
              <span className="gh-frame"><SectionArt src={l.art} shape="strip" />{l.data}</span>
              <span className="gh-txt">
                <span className="gh-q">{l.q}{l.pill ? <em>{l.pill}</em> : null}</span>
                <b className="gh-n">{l.name}</b>
                <span className="gh-l">{l.line}</span>
                <span className="gh-go">Read {l.name} <Use id="ico-arrow-r" /></span>
              </span>
            </button>
          ))}
        </div>
        {tools}
        {devSwitch}
      </div>
    );
  }

  return (
    <div className="gh gh-hub">
      {head}
      <div className="gh-wheel">
        {lenses.map((l) => (
          <button type="button" key={l.key} className={`gh-lens k-${l.key}`} onClick={() => onOpenSection(l.key)}>
            <span className="gh-frame"><SectionArt src={l.art} shape="tile" />{l.data}</span>
            <span className="gh-q">{l.q}{l.pill ? <em>{l.pill}</em> : null}</span>
            <b className="gh-n">{l.name}</b>
            <span className="gh-l">{l.line}</span>
          </button>
        ))}
        <span className="gh-core" aria-label={archetype}><img src={sealSrc} alt="" /></span>
      </div>
      {tools}
      {devSwitch}
    </div>
  );
}
