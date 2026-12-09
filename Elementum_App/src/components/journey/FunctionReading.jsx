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
// FP1 A (owner 2026-12-03): the guided pages. A run of paper pages read
// through the card reader, as the Day Master reading is: what it is (with
// the painting large), how it shows (the keywords, never a paragraph cut by
// a page), how it measures, what to do. One job a page. The pills direction
// that was shown beside it is deleted. Every word is the corpus's own.
// ===================================================================
import { MeasureDeep } from './MetricBars.jsx';
import { BrushLevel } from '../shared/InkMarks.jsx';
import { RemedyDeep } from './EnergyJourney.jsx';
import '../shared/paperPage.css';
import './functionReading.css';
import { FnMark, FnText } from './FnMark.jsx';

const sentences = (t) => ((t || '').match(/[^.!?]+[.!?]+/g) || [t || '']).map((x) => x.trim());
const kwRows = (s, r) => { const rows = s.fnReading?.ledger || []; return rows.length ? rows.map((row) => ({ word: row.word, text: row.text })) : (r?.adj || []).map((a) => ({ word: a, text: '' })); };

function Opening({ s, strip, Use }) {
  const [lead, ...rest] = sentences(s.fnReading.define);
  return (
    <>
      {/* FNI1: the function is introduced here, so its emblem stands beside the eyebrow and the heading */}
      <div className="fni-intro fnp-fni">
        <FnMark fnKey={s.fnKey} size="emblem" Use={Use} />
        <span className="paper-ey">The function</span>
        <h2 className="paper-h fnp-title">{relationParts(s.elName, s.fnLabel)}.</h2>
      </div>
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
  const rows = kwRows(s, r).filter((c) => c.text);
  // keywords two to a page, so no passage is ever cut by a page
  const pages = []; for (let i = 0; i < rows.length; i += 2) pages.push(rows.slice(i, i + 2).map((c, k) => ({ ...c, i: i + k })));
  return (
    <div className="fnp">
      <section className="fnp-page paper">
        <Opening s={s} strip={strip} Use={Use} />
        {rows.length ? <div className="fnp-toc"><span className="paper-ey">In you it shows as</span><span className="fnp-chips">{rows.map((c) => <i key={c.word}>{c.word}</i>)}</span></div> : null}
      </section>
      {pages.map((pg, n) => (
        <section key={pg[0].word} className="fnp-page paper fnp-kwpage">
          <span className="paper-ey"><FnMark fnKey={s.fnKey} size="inline" Use={Use} />How it shows in you{pages.length > 1 ? ` · ${n + 1} of ${pages.length}` : ''}</span>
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
        <h2 className="paper-h2 fnp-h">How your <FnText text={s.fnLabel} size="mark" Use={Use} /> measures</h2>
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

// LS1 (owner 2026-12-03): the energy's own reading, page by page, so no section hides under a scroll.
// The energy and you. How much you hold. Why it is this function for you, and when it comes.
// The pieces are built by the stage and handed in, so this file stays a leaf.
const VOL = { absent: 1, thin: 2, present: 3, abundant: 4, dominant: 5 };
export function EnergyPages({ art, eyebrow, head, mark, nature, share, inYou, mechanism, across, fnKey, InkDot, Use }) {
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
              {/* FNI1: on the energy's own reading the function is introduced here, with its emblem */}
              <div className="fni-intro enp-fni">
                <FnMark fnKey={fnKey} size="emblem" Use={Use} />
                <span className="paper-ey">The mechanism</span>
                <h2 className="paper-h2 fnp-h">{mechanism.title}</h2>
              </div>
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
import { relationParts } from './journeyWords.js';
