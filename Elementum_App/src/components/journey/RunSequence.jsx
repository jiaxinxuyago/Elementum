// ===================================================================
// ELEMENTUM · the Day Master reading sequence (Beta 1 design pass · DMR · dev only)
// ===================================================================
// Owner, 2026-12-03 (DMR1 to DMR4): "to avoid repeating the same reading
// pages, I'd take out the five energy reading from here but focus more on:
// 1. What is the Blade, what core energy it carrries and what's its
// characteristics 2. How am I running, what does it mean to me and how
// should I treat it 3. What are the energy that I need to grow vs to
// release? What do they represent in me? ... Each page should extend to at
// least a full page of reading with both visual and text elements. I'd
// expect all three of those have 2 pages each".
//
// Six pages in three pairs, read as cards through the LeafReader
// (units ".dmr-page"). Every line is the corpus's own: the stem card, the
// stem's ladder lines, the condition reading, and the stem's face through
// each energy. The eyebrows and labels are display only.
//
//   1  the Day Master         what it is            its painting, its sign
//   2  the Day Master         its core, its nature  the core's strip, one stroke
//   3  how the reader runs    the condition, and how it shows   the seal over the dial, two strokes
//   4  how the reader runs    what it means, and what helps     the stem's country under the foot
//   5  grow and release       what to grow          one row per catalyst
//   6  grow and release       what to release       one row per friction
//
// UI-A2 (owner 2026-12-03): "we should try let the text lay on the background
// and the illustrations blend into the background like texts writing on
// paper. We only introduce boxes for a group of visual information of data
// when necessary." Each page is a paper page (shared/paperPage.css): no card,
// a painting that melts into the ground, a hairline between topics, and one
// box at most, round a group of data marks.
//
// LS1 and DMR5 A (owner 2026-12-03): six pages, and no page runs past the screen into more reading. The three
// scenes read on page 3 beside the condition they show. Page 4 carries what the condition means and what
// helps. The Blueprint link stands with the Codex link on page 3. The one line that names both sides stands
// on whichever of pages 5 and 6 has fewer energies to list. No word is changed.
//
// The balance that listed all five energies with their shares is gone
// (DMR1). A Balanced chart has nothing to grow or release, so pages 5 and
// 6 read what the reader holds, by share.
// ===================================================================
import { useState } from 'react';
import { STEM_CARD_DATA } from '../../content/index.js';
import { DM_READING } from '../../content/reading/index.js';
import { STEM_LADDER } from '../../content/ladder.js';
import { dmArt, dmStage, stripArt, useArtSrc } from './inkArt.jsx';
import { Dial, energyNature } from './MergedViews.jsx';
import { BrushLevel } from '../shared/InkMarks.jsx';
import '../shared/paperPage.css';
import './runSequence.css';
import { FnMark, FnText } from './FnMark.jsx';

const HAN = { metal: '金', wood: '木', fire: '火', earth: '土', water: '水' };
const YIN = '乙丁己辛癸';
const sentence = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);

// a painting on paper: the file when it is painted, nothing until it is
function PaperImg({ src, className }) {
  const a = useArtSrc(src, null);
  return a.painted ? <img className={className} src={a.src} alt="" /> : null;
}

// one energy as a row on paper: its sign, what it is in the reader, its share, and the reader's own face through it
function EnergyRow({ row, face, InkDot, Use, onOpen, down = false, why = false }) {
  return (
    <button type="button" className={`dmr-en${down ? ' down' : ''}`} onClick={() => onOpen(row.el)} aria-label={`${row.name} is your ${row.fn}. Open its page`}>
      <span className="dmr-entop">
        <InkDot el={row.el} size={40} Use={Use} />
        <span className="dmr-enhead">
          <b>{row.name} is your <FnText text={row.fn} size="mark" Use={Use} /></b>
          <span className="dmr-ensub">{face?.phrase ? <i className="dmr-chip">{face.phrase}</i> : null}<small>{row.presence}% of you</small></span>
        </span>
        <Use id="ico-chev-r" className="dmr-chev" />
      </span>
      {why && row.now ? <span className="dmr-enwhy">{row.now}</span> : null}
      <span className="dmr-entext">{face?.desc || face?.cell || row.teaser}</span>
    </button>
  );
}
const Rows = ({ rows, face, InkDot, Use, onOpen, down, why }) => (
  <div className="dmr-ens">
    {rows.map((row, i) => (
      <div key={row.el} className="dmr-enwrap">
        {i ? <i className="paper-rule" /> : null}
        <EnergyRow row={row} face={face(row.el)} InkDot={InkDot} Use={Use} onOpen={onOpen} down={down} why={why} />
      </div>
    ))}
  </div>
);

export default function RunSequence({ m, g, nature, sealSrc, condIcon, fnNoun, Use, InkDot, onEnergy, onBlueprint }) {
  const [codex, setCodex] = useState(false);
  const stem = m.stem;
  const card = STEM_CARD_DATA[stem] || {};
  const id = card.identity || {};
  const ladder = STEM_LADDER[stem] || {};
  const claims = DM_READING[stem]?.claims || [];
  const R = g.reading;
  const core = g.rows[m.core.el];
  const baseNature = card.yourNature?.desc || '';
  // what adds to the reader against what spends them, as two sums (the five are read on pages 5 and 6)
  const adds = m.els.filter((r) => ['Body', 'Mind'].includes(fnNoun(r)));
  const takes = adds.reduce((a, r) => a + r.presence, 0);
  const outs = m.els.filter((r) => !adds.includes(r));
  const spends = outs.reduce((a, r) => a + r.presence, 0);
  const names = (rs) => { const n = rs.map((r) => fnNoun(r)).filter(Boolean); return n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0] || ''; };
  const over = g.condition === 'Overfueled'; const under = g.condition === 'Underfueled';
  const face = (el) => g.faces.find((f) => f.el === el) || null;
  const rowsOf = (els) => els.map((el) => g.rows[el]).filter(Boolean);
  const grow = g.balanced ? rowsOf(g.order.slice(0, 3)) : rowsOf(g.seek);
  const release = g.balanced ? rowsOf(g.order.slice(3)) : rowsOf(g.ease);
  // a page of one or two rows has room for the line that says what each energy does to the core as it runs now
  const whyGrow = grow.length <= 2;
  const whyRelease = g.balanced ? release.length <= 2 : release.length <= 1;
  // the line that names both sides: on the page with fewer rows, so neither page runs past the screen
  const bothLine = g.rx && !g.balanced ? <p className="paper-p dmr-both">{g.rx}</p> : null;
  const bothOnGrow = !release.length || release.length > grow.length;
  const bpLink = onBlueprint ? (
    <button type="button" className="dmr-bplink" onClick={onBlueprint}>
      <Use id="ico-lock" /><span>Your structure, in full: the Energy Blueprint</span><small>Advisor</small><Use id="ico-chev-r" />
    </button>
  ) : null;
  return (
    <div className="dmr">
      {/* 1 · what the Day Master is: its painting opens the page, the name stands on the painting's empty side */}
      <section className="paper dmr-page dmr-p1">
        <div className="dmr-open">
          <PaperImg src={dmArt(stem, 1)} className="paper-art" />
          <div className="dmr-name">
            <span className="paper-ey">Your Day Master</span>
            <h2 className="paper-h">{m.archetype}</h2>
            <small><i className="dmr-han">{stem}</i>{YIN.includes(stem) ? 'Yin' : 'Yang'} {m.core.name}</small>
          </div>
        </div>
        {id.keywords?.length ? <div className="dmr-words">{id.keywords.map((w) => <i key={w} className="dmr-chip lg">{w}</i>)}</div> : null}
        {id.overview ? <p className="paper-p">{id.overview}</p> : null}
        {id.inscription ? <><i className="paper-rule" /><p className="paper-lead">{id.inscription}</p></> : null}
      </section>

      {/* 2 · its core energy and its character: the words run beside the core's own strip */}
      <section className="paper dmr-page dmr-p2">
        <span className="paper-ey">{m.archetype} · its core energy</span>
        <div className="dmr-coreblock">
          <PaperImg src={stripArt(stem, m.core.el)} className="paper-strip" />
          <span className="dmr-corename"><InkDot el={m.core.el} size={44} Use={Use} /><b>{m.core.name}<i className="dmr-han">{HAN[m.core.el]}</i></b></span>
          <span className="dmr-share"><small>{core.presence}% of you</small><BrushLevel level={core.presence} max={100} ticks={false} /></span>
          <h2 className="paper-h2">{core.head}</h2>
          <p className="paper-p">{[energyNature(stem, m.core.name, core), core.story].filter(Boolean).join(' ')}</p>
          <i className="paper-clear" />
        </div>
        <i className="paper-rule" />
        <span className="paper-ey">Its character</span>
        {baseNature && baseNature !== nature ? <p className="paper-p">{baseNature}</p> : (
          <div className="dmr-claims">
            {[...claims, ladder.recognition, ladder.behaviour].filter(Boolean).map((t) => <p key={t} className="paper-lead">{sentence(t)}</p>)}
          </div>
        )}
      </section>

      {/* 3 · how the reader is running: the one box holds the group of marks, the seal over the dial and the two sums */}
      <section className="paper dmr-page dmr-p3">
        <div className="dmr-toprow"><span className="paper-ey">How you are running</span><span className="role-pill cond"><Use id={condIcon} />{m.condition}</span></div>
        <div className="paper-data dmr-gauge" role="img" aria-label={`${m.condition}. What adds to you is ${takes} percent of your chart. What spends you is ${spends} percent.`}>
          <span className="dmr-gdial"><img src={sealSrc} alt="" /><Dial score={g.score} condition={g.condition} /></span>
          <span className="dmr-inout">
            <span className="dmr-io"><span className="dmr-iotop"><small>Takes in</small><span className="fnm-row">{adds.map((r) => <FnMark key={r.el} fnKey={g.rows[r.el]?.fnKey} size="inline" Use={Use} />)}</span><b>{takes}%</b></span><BrushLevel level={takes} max={100} ticks={false} tone={over ? 'down' : 'ink'} /><em>{names(adds)}</em></span>
            <span className="dmr-io"><span className="dmr-iotop"><small>Spends</small><span className="fnm-row">{outs.map((r) => <FnMark key={r.el} fnKey={g.rows[r.el]?.fnKey} size="inline" Use={Use} />)}</span><b>{spends}%</b></span><BrushLevel level={spends} max={100} ticks={false} tone={under ? 'down' : 'ink'} /><em>{names(outs)}</em></span>
          </span>
        </div>
        <h2 className="paper-h2 dmr-runh">{g.runHeadline}</h2>
        {R ? (
          <>
            <span className="paper-ey dmr-sceney">You will recognise it</span>
            <dl className="dmr-scenes">{R.scenes.map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
          </>
        ) : nature ? <p className="paper-p">{nature}</p> : null}
        {/* UX-R1 and UX-R5 (owner 2026-12-02): how the reading is worked out waits behind the Codex link */}
        {R ? (
          <div className="dmr-you">
            <button type="button" className="mg-link" aria-expanded={codex} onClick={() => setCodex((v) => !v)}><Use id="ic-codex" />How is this worked out? ›</button>
            {codex ? (
              <div className="dmr-codex">
                <span className="paper-ey">From the Codex · optional</span>
                {R.mech.map((t) => <p key={t} className="paper-p">{t}</p>)}
                {g.mind ? <p className="paper-p">For you, Body is <b>{g.body}</b> and Mind is <b>{g.mind}</b>.</p> : null}
                {g.codex ? (
                  <>
                    <p className="paper-p"><b>{g.codex.score}</b></p>
                    <div className="paper-data mg-tests">{g.codex.tests.map((t) => (
                      <div key={t.key} className={`mg-test ${t.ok ? 'ok' : 'no'}`}><span className="mg-tk">{t.ok ? '✓' : '✗'} {t.key}<b>{t.pts}</b></span><p>{t.text}</p></div>
                    ))}</div>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {bpLink}
      </section>

      {/* 4 · what it means, and how to treat it: the words lie on the stem's own country, which rises faintly from the foot of the page */}
      {R ? (
        <section className="paper dmr-page dmr-p4">
          <PaperImg src={dmStage(stem)} className="dmr-ground" />
          <h2 className="paper-h2 dmr-runh">What {g.condition} means</h2>
          {nature ? <p className="paper-p">{nature}</p> : null}
          <div className="dmr-traits">
            <div><span className="role-pill cat">Gifts</span><ul>{R.gifts.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><span className="role-pill fric">Costs</span><ul>{R.costs.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <span className="paper-ey dmr-helpey">What helps · {R.verb}</span>
          <p className="paper-lead">{R.helps}</p>
        </section>
      ) : null}

      {/* 5 · what to grow (a Balanced chart: what the reader holds most) */}
      {grow.length ? (
        <section className="paper dmr-page dmr-p5">
          {/* FNI1: the pill stands at the eyebrow's right, as on the other pages, so the heading has the full width for its functions'
              marks. The pill now says what to grow or release, so the eyebrow keeps only its first half and stays on one line. */}
          <div className="dmr-toprow"><span className="paper-ey">{g.balanced ? 'Your five energies · what you hold most' : 'Grow and release'}</span>{g.balanced ? null : <span className="role-pill cat"><Use id="ar-up" />Grow</span>}</div>
          {g.balanced
            ? <h2 className="paper-h2"><FnText text={g.rx} size="mark" Use={Use} /></h2>
            : <h2 className="paper-h2 dmr-fnh"><FnText text={R?.grow || grow.map((r) => r.fn).join(', ')} size="mark" Use={Use} /></h2>}
          {!g.balanced && g.start ? <p className="paper-p dmr-start">{g.start}</p> : null}
          {bothOnGrow ? bothLine : null}
          <Rows rows={grow} face={face} InkDot={InkDot} Use={Use} onOpen={onEnergy} why={whyGrow} />
        </section>
      ) : null}

      {/* 6 · what to release (a Balanced chart: what the reader holds least) */}
      {release.length ? (
        <section className="paper dmr-page dmr-p6">
          <div className="dmr-toprow"><span className="paper-ey">{g.balanced ? 'Your five energies · what you hold least' : 'Grow and release'}</span>{g.balanced ? null : <span className="role-pill fric"><Use id="ar-down" />Release</span>}</div>
          {g.balanced ? null : <h2 className="paper-h2 dmr-fnh"><FnText text={R?.release || release.map((r) => r.fn).join(', ')} size="mark" Use={Use} /></h2>}
          {bothOnGrow ? null : bothLine}
          <Rows rows={release} face={face} InkDot={InkDot} Use={Use} onOpen={onEnergy} down={!g.balanced} why={whyRelease} />
        </section>
      ) : null}
    </div>
  );
}
