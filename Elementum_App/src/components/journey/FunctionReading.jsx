// ===================================================================
// ELEMENTUM · the function's reading, two directions  (FP1 · dev only)
// ===================================================================
// Owner, 2026-12-03: "This series of texts on 2 pages feels too
// congested with shrunk illustrations. Can we try a few directions?
// 1. Map them out to longer reading journey into multiple pages guided,
// like the day master reading page, so that keywords could occupy 1-2
// pages without being separated into 2 pages from one paragraph.
// 2. Or we could do expandable tabs or pills for each keywords that
// shows a pop-up or a CTA for the readings. Hence we can have keywords,
// metric analysis and remedy in separated pages not mingled together."
//
//   FunctionPages   DIRECTION 1, the design director's pick: a guided
//                   run of paper pages read through the card reader,
//                   as the Day Master reading is. What it is (with the
//                   painting large), how it shows (the keywords, never
//                   a paragraph cut by a page), how it measures, what
//                   to do. One job a page.
//   FunctionPills   DIRECTION 2: one page. The keywords are pills that
//                   open their reading in the sheet the live app
//                   already has. The measures and the remedy are two
//                   rows that open in place.
//
// The dev build picks one with localStorage 'elm.dev.fn' = 'pills'.
// The one not chosen is deleted once the owner rules. Every word is the
// corpus's own. Nothing is rewritten.
// ===================================================================
import { useState } from 'react';
import { DP2 } from '../../designPass.js';
import { MeasureDeep } from './MetricBars.jsx';
import { BrushLevel } from '../shared/InkMarks.jsx';
import { RemedyDeep } from './EnergyJourney.jsx';
import '../shared/paperPage.css';
import './functionReading.css';

export const FN_PICK = (() => { try { return (DP2 && typeof localStorage !== 'undefined' && localStorage.getItem('elm.dev.fn')) || 'pages'; } catch { return 'pages'; } })();

const sentences = (t) => ((t || '').match(/[^.!?]+[.!?]+/g) || [t || '']).map((x) => x.trim());
const kwRows = (s, r) => { const rows = s.fnReading?.ledger || []; return rows.length ? rows.map((row) => ({ word: row.word, text: row.text })) : (r?.adj || []).map((a) => ({ word: a, text: '' })); };

function Opening({ s, down, strip, Use }) {
  const [lead, ...rest] = sentences(s.fnReading.define);
  return (
    <>
      <span className="paper-ey">The function</span>
      <h2 className="paper-h fnp-title"><Use id={`fn-${s.fnKey}`} className={`fnp-ico ${down ? 'friction' : 'catalyst'}`} />{s.elName} is your {s.fnLabel}.</h2>
      <div className="fnp-open">
        {strip ? <img className="paper-strip fnp-strip" src={strip} alt="" /> : null}
        <p className="paper-lead">{lead}</p>
        {rest.length ? <p className="paper-p">{rest.join(' ')}</p> : null}
      </div>
    </>
  );
}

// the three keywords as a quiet row that says where the reader is among them
function KwRow({ rows, on = [] }) {
  return <span className="fnp-kwrow" aria-hidden="true">{rows.map((c, i) => <i key={c.word} className={on.includes(i) ? 'on' : ''}>{c.word}</i>)}</span>;
}

export function FunctionPages({ s, r, pole, strip, pill, tryLine, onEnergy, onDomain, Use, InkDot, DOM }) {
  const fr = s.fnReading; if (!fr) return null;
  const down = pole === 'friction';
  const rows = kwRows(s, r).filter((c) => c.text);
  // keywords two to a page, so no passage is ever cut by a page
  const pages = []; for (let i = 0; i < rows.length; i += 2) pages.push(rows.slice(i, i + 2).map((c, k) => ({ ...c, i: i + k })));
  return (
    <div className="fnp">
      <section className="fnp-page paper">
        <Opening s={s} down={down} strip={strip} Use={Use} />
        {rows.length ? <div className="fnp-toc"><span className="paper-ey">In you it shows as</span><span className="fnp-chips">{rows.map((c) => <i key={c.word}>{c.word}</i>)}</span></div> : null}
      </section>
      {pages.map((pg, n) => (
        <section key={pg[0].word} className="fnp-page paper fnp-kwpage">
          <span className="paper-ey">How it shows in you{pages.length > 1 ? ` · ${n + 1} of ${pages.length}` : ''}</span>
          <KwRow rows={rows} on={pg.map((c) => c.i)} />
          {pg.map((c) => (
            <div key={c.word} className="fnp-kw">
              <h3 className="paper-h2">{c.word}</h3>
              <p className="paper-p">{c.text}</p>
            </div>
          ))}
          {/* a lone last keyword shares its page with the painting, melted in under it */}
          {pg.length === 1 && rows.length > 1 && strip ? <img className="paper-art fnp-close" src={strip} alt="" /> : null}
        </section>
      ))}
      <section className="fnp-page paper fnp-measures">
        <span className="paper-ey">How it measures</span>
        <h2 className="paper-h2 fnp-h">How your {s.fnLabel} measures</h2>
        <MeasureDeep mt={fr.metrics} fnLabel={s.fnLabel} />
      </section>
      {/* LS1: where an energy to grow also has its edge and its three doors, the remedy is two pages, so neither runs past the screen */}
      {fr.edge ? (
        <>
          <section className="fnp-page paper fnp-remedy">
            <RemedyDeep part="what" s={s} pole={pole} pill={pill} tryLine={tryLine} onEnergy={onEnergy} onDomain={onDomain} Use={Use} InkDot={InkDot} DOM={DOM} />
          </section>
          <section className="fnp-page paper fnp-remedy">
            <RemedyDeep part="where" s={s} pole={pole} pill={pill} tryLine={tryLine} onEnergy={onEnergy} onDomain={onDomain} Use={Use} InkDot={InkDot} DOM={DOM} />
          </section>
        </>
      ) : (
        <section className="fnp-page paper fnp-remedy">
          <RemedyDeep s={s} pole={pole} pill={pill} tryLine={tryLine} onEnergy={onEnergy} onDomain={onDomain} Use={Use} InkDot={InkDot} DOM={DOM} />
        </section>
      )}
    </div>
  );
}

function OpenRow({ on, onToggle, title, Use, children }) {
  return (
    <div className={`fnq-row${on ? ' open' : ''}`}>
      <button type="button" className="fnq-head" aria-expanded={on} onClick={onToggle}>
        <b>{title}</b><Use id="ico-chev-r" className="fnq-go" />
      </button>
      {on ? <div className="fnq-body">{children}</div> : null}
    </div>
  );
}

export function FunctionPills({ s, r, pole, strip, pill, tryLine, onEnergy, onDomain, onKeyword, Use, InkDot, DOM }) {
  const [open, setOpen] = useState(null);   // 'measures' | 'remedy'
  const fr = s.fnReading; if (!fr) return null;
  const down = pole === 'friction';
  const rows = kwRows(s, r);
  return (
    <div className="fnp fnq paper">
      <Opening s={s} down={down} strip={strip} Use={Use} />
      {rows.length ? (
        <div className="fnq-kws">
          <span className="paper-ey">In you it shows as</span>
          <span className="fnq-pills">{rows.map((c) => (
            <button key={c.word} type="button" className="fnq-pill" aria-haspopup="dialog" disabled={!c.text} onClick={() => onKeyword(c)}>{c.word}<span aria-hidden="true">+</span></button>
          ))}</span>
          <span className="fnq-hint">Tap a keyword to read it.</span>
        </div>
      ) : null}
      <OpenRow on={open === 'measures'} onToggle={() => setOpen(open === 'measures' ? null : 'measures')} title={`How your ${s.fnLabel} measures`} Use={Use}><MeasureDeep mt={fr.metrics} fnLabel={s.fnLabel} /></OpenRow>
      <OpenRow on={open === 'remedy'} onToggle={() => setOpen(open === 'remedy' ? null : 'remedy')} title={pole === 'friction' ? 'The remedy' : pole === 'balanced' ? 'How to keep it' : 'How to grow it'} Use={Use}>
        <RemedyDeep s={s} pole={pole} pill={pill} tryLine={tryLine} onEnergy={onEnergy} onDomain={onDomain} Use={Use} InkDot={InkDot} DOM={DOM} />
      </OpenRow>
    </div>
  );
}

// LS1 (owner 2026-12-03): the energy's own reading, page by page, so no section hides under a scroll.
// The energy and you. How much you hold. Why it is this function for you, and when it comes.
// The pieces are built by the stage and handed in, so this file stays a leaf.
const VOL = { absent: 1, thin: 2, present: 3, abundant: 4, dominant: 5 };
export function EnergyPages({ art, eyebrow, head, mark, nature, share, inYou, mechanism, across, InkDot, Use }) {
  return (
    <div className="enp">
      <section className="enp-page paper">
        <div className="ej-natcard">{art}<span className="paper-ey">{eyebrow}</span><h2 className="paper-h">{head}</h2>{mark}</div>
        {nature}
      </section>
      <section className="enp-page paper enp-hold">
        <span className="paper-ey">How much you hold</span>
        <div className="enp-share paper-data" role="img" aria-label={`${share.presence} percent of you`}>
          <InkDot el={share.el} size={44} Use={Use} />
          <span className="enp-sharetxt"><b>{share.presence}% of you</b><BrushLevel level={VOL[share.volume] || 3} /></span>
        </div>
        {inYou}
      </section>
      {mechanism || across ? (
        <section className="enp-page paper enp-why">
          {mechanism ? (
            <>
              <span className="paper-ey">The mechanism</span>
              <h2 className="paper-h2 fnp-h">{mechanism.title}</h2>
              {mechanism.classic ? <p className="el-classic" aria-hidden="true">「{mechanism.classic}」</p> : null}
              <p className="paper-p">{mechanism.base}</p>
            </>
          ) : null}
          {across}
        </section>
      ) : null}
    </div>
  );
}
