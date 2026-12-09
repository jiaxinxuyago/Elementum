// ===================================================================
// ELEMENTUM · CodexScreen  (DES_04 §12 Card 5 — BaZi Codex)
// ===================================================================
// The educational layer. Accordion of concept entries, each:
//   · Definition          — 1–2 sentences (always shown)
//   · Explanation         — 2 paragraphs (Free for basics; Seeker-gated
//                           for advanced — blurred + unlock at Free tier)
//   · Your Chart Reference — personalised to the user's actual chart
//
// Free basics (3): Four Pillars · Day Master · Five Elements.
// Seeker advanced (5): Ten Gods · Luck Cycles · Clashes & Combinations ·
//   Void & Empty Branch · Yin/Yang Polarity.
// ===================================================================

import { useEffect, useState } from 'react'; import { unit } from '../../content/readingContentLoader.js';
import { useChart } from '../../store/chartContext.jsx';
import { useUpgrade } from './UpgradeModal.jsx';
import { Icon } from '../shared/icons';
import HorizonHeader from '../guidance/HorizonHeader.jsx';
import { tgPersona } from '../../content/index.js';
import {
  ink, inkSoft, inkLight, bronzeDark, gold,
  paperHair, cardstockBg, withAlpha,
} from '../../styles/tokens';

const ELEMENT_ORDER = ['Metal', 'Wood', 'Water', 'Fire', 'Earth'];
const W = (title, form) => unit('code.CodexScreen.ENTRIES', title, form); const POL = (p) => unit('code.CodexScreen.ref', 'polarity', p === 'yin' ? 'yin' : 'yang');
const REF = (title, form, values) => unit('code.CodexScreen.ref', title, form, '-', { values: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, `${v}`])) });   // B26 G4: each entry is { key, title, tier, ref(chart) }. title is the member of CODEX_ENTRY, the address of the entry's words in the content file (the title it prints, hanzi, def, body). A line of ref takes every value as its typed template set it
const ENTRIES = [
  {
    key: 'fourpillars', title: 'What is BaZi?', tier: 'free',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const p = c?.pillars; if (!p) return null;
      return REF('What is BaZi?', '-', { year_stem: p.year.stem, year_branch: p.year.branch, month_stem: p.month.stem, month_branch: p.month.branch, day_stem: p.day.stem, day_branch: p.day.branch, hour_stem: p.hour.stem, hour_branch: p.hour.branch });
    },
  },
  {
    key: 'daymaster', title: 'Day Master', tier: 'free',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const dm = c?.dayMaster; if (!dm) return null;
      const band = (dm.strength || '').replace(/_/g, ' ');
      return REF('Day Master', band ? 'band' : 'no_band', { stem: dm.stem, polarity: POL(dm.polarity), element: dm.element, band });
    },
  },
  {
    key: 'fiveelements', title: 'The Five Elements', tier: 'free',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const e = c?.elements; if (!e) return null;
      const counts = ELEMENT_ORDER.filter((k) => e[k]).map((k) => `${k} ${e[k].count}`).join(' · ');
      const dom = ELEMENT_ORDER.find((k) => e[k]?.dominant);
      return REF('The Five Elements', dom ? 'dominant' : 'no_dominant', { counts, dominant: dom });
    },
  },
  {
    key: 'tengods', title: 'The Council', tier: 'seeker',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const tg = c?.tenGods; if (!tg) return null;
      const names = [...new Set(['yearStem', 'monthStem', 'hourStem'].map((k) => tgPersona(tg[k]?.zh)).filter(Boolean))];
      return names.length ? REF('The Council', '-', { names: names.join(', ') }) : null;
    },
  },
  {
    key: 'luckcycles', title: 'Life Chapters', tier: 'seeker',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const d = (c?.luckPillars || []).find((x) => x.isCurrent);
      return d ? REF('Life Chapters', '-', { element: d.element, start: d.startAge, end: d.endAge }) : null;
    },
  },
  {
    key: 'clashescombos', title: 'Clashes & Combinations', tier: 'seeker',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const n = (c?.patterns || []).length;
      return REF('Clashes & Combinations', n === 1 ? 'one' : 'many', { number: n });
    },
  },
  {
    key: 'voidbranch', title: 'Void & Empty Branch', tier: 'seeker',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: () => null,  // void/empty-branch calc isn't surfaced yet — render no personalized line rather than a dev placeholder
  },
  {
    key: 'yinyang', title: 'Yin / Yang Polarity', tier: 'seeker',
    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },
    get body() { return [
      W(this.title, 'body.1'),
      W(this.title, 'body.2'),
    ]; },
    ref: (c) => {
      const dm = c?.dayMaster; if (!dm) return null;
      return REF('Yin / Yang Polarity', '-', { polarity: POL(dm.polarity), element: dm.element });
    },
  },
];

export default function CodexScreen({ onBack }) {
  const { chart, tier } = useChart();
  const { openUpgrade } = useUpgrade();
  // a reading page can ask for one entry (UX-R5, owner 2026-12-02): it opens, and the page scrolls to it
  const [asked] = useState(() => { try { const k = sessionStorage.getItem('elm.codex.open'); if (k) sessionStorage.removeItem('elm.codex.open'); return k || null; } catch { return null; } });
  const [open, setOpen] = useState(() => new Set([asked || 'fourpillars']));
  useEffect(() => { if (!asked) return; const el = document.querySelector(`[data-codex="${asked}"]`); if (el) el.scrollIntoView({ block: 'start' }); }, [asked]);
  const isFree = tier === 'free';

  const toggle = (k) => setOpen((s) => {
    const next = new Set(s);
    next.has(k) ? next.delete(k) : next.add(k);
    return next;
  });

  return (
    <main style={{ minHeight: '100%', padding: '54px 18px 24px' }}>
      <HorizonHeader
        art="/art/fhdr-codex.png"
        dpArt="/concept-arts/sections/tool_codex.png"
        dpPosition="center bottom 24px"
        bgPosition="50% 16%"
        tint="139,163,184"
        ruleColor="rgb(110,134,156)"
        eyebrow="The Reference"
        title="The Codex"
        subtitle="The eight characters, explained plainly"
        onBack={onBack}
      />
      <div style={{ height: 14 }} />

      {ENTRIES.map((e) => {
        const isOpen = open.has(e.key);
        const locked = isFree && e.tier === 'seeker';
        const chartRef = e.ref(chart);
        return (
          <div key={e.key} data-codex={e.key} style={{
            background: cardstockBg, border: `1px solid ${paperHair}`,
            borderRadius: 14, marginBottom: 10, overflow: 'hidden',
          }}>
            {/* Header row (tap to expand) */}
            <button type="button" onClick={() => toggle(e.key)} style={{
              appearance: 'none', width: '100%', background: 'transparent', border: 'none',
              padding: '14px 16px', cursor: 'pointer', display: 'flex',
              alignItems: 'center', gap: 12, textAlign: 'left',
            }}>
              <span style={{ fontFamily: "'Noto Serif SC', serif", fontSize: 18, color: bronzeDark, lineHeight: 1, flexShrink: 0 }}>
                {e.hanzi.replace(/ /g, '')}
              </span>
              <span style={{
                flex: 1, fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 19, fontWeight: 500, color: ink, lineHeight: 1.1,
              }}>{W(e.title, 'title')}</span>
              {e.tier === 'seeker' && (
                <span style={{
                  fontFamily: "'EB Garamond', Georgia, serif", fontSize: 9,
                  letterSpacing: 1.4, textTransform: 'uppercase', color: bronzeDark,
                }}>◆ Seeker</span>
              )}
              <span aria-hidden="true" style={{
                color: inkLight, transform: isOpen ? 'rotate(90deg)' : 'none',
                transition: 'transform 180ms ease', display: 'inline-flex',
              }}>
                <Icon id="ico-chev-r" size={15} />
              </span>
            </button>

            {/* Expanded body */}
            {isOpen && (
              <div className="mo-in" style={{ padding: '0 16px 16px' }}>
                {/* Definition — always shown */}
                <p style={{
                  fontFamily: "'EB Garamond', Georgia, serif", fontSize: 15,
                  lineHeight: 1.7, color: ink, margin: '0 0 12px',
                }}>{e.def}</p>

                {/* Explanation — gated for Seeker entries at Free tier */}
                {locked ? (
                  <div style={{ position: 'relative', marginBottom: 12 }}>
                    <div style={{ filter: 'blur(4px)', userSelect: 'none', opacity: 0.55 }}>
                      {e.body.map((para, i) => (
                        <p key={i} style={{
                          fontFamily: "'EB Garamond', Georgia, serif", fontSize: 14,
                          lineHeight: 1.65, color: inkSoft, margin: i ? '8px 0 0' : 0,
                        }}>{para}</p>
                      ))}
                    </div>
                    <button type="button" onClick={() => openUpgrade('the BaZi Codex')} style={{
                      marginTop: 10, padding: '8px 14px', borderRadius: 999,
                      border: `1px solid ${withAlpha(gold, '40')}`, background: withAlpha(gold, '10'),
                      color: bronzeDark, cursor: 'pointer', fontFamily: "'EB Garamond', Georgia, serif",
                      fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 5,
                    }}>
                      <Icon id="ico-lock" size={12} color={bronzeDark} /> Unlock with Seeker
                    </button>
                  </div>
                ) : (
                  e.body.map((para, i) => (
                    <p key={i} style={{
                      fontFamily: "'EB Garamond', Georgia, serif", fontSize: 14,
                      lineHeight: 1.7, color: inkSoft, margin: i ? '8px 0 0' : 0,
                    }}>{para}</p>
                  ))
                )}

                {/* Your Chart Reference — always personalised */}
                {chartRef && (
                  <div style={{
                    marginTop: 14, padding: '12px 14px', borderRadius: 10,
                    background: withAlpha(bronzeDark, '10'),
                    borderLeft: `2px solid ${bronzeDark}`,
                  }}>
                    <div style={{
                      fontFamily: "'EB Garamond', Georgia, serif", fontSize: 9.5,
                      letterSpacing: 2, textTransform: 'uppercase', color: bronzeDark,
                      fontWeight: 500, marginBottom: 4,
                    }}>In your chart</div>
                    <div style={{
                      fontFamily: "'EB Garamond', Georgia, serif", fontSize: 14,
                      lineHeight: 1.6, color: inkSoft,
                    }}>{chartRef}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </main>
  );
}
