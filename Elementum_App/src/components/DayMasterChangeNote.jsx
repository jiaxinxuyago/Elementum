// ===================================================================
// ELEMENTUM · the one-time note when a reader's Day Master changed
// ===================================================================
// Owner ENG6-LIVE A (2026-12-05): the birth instant is released "with a
// one-time note to readers whose Day Master changed". The store finds the
// change when it recomputes a stored chart (chartContext.jsx DM_CHANGE_KEY).
// This shows it once, over the phone frame, until the reader closes it.
// ===================================================================
import { useChart } from '../store/chartContext.jsx';
import { ARCHETYPE_NAMES } from './dashboard/UpgradeModal.jsx';
import { ink, inkSoft, bronzeDark, cream } from '../styles/tokens';

export default function DayMasterChangeNote({ show }) {
  const { dayMasterChange, dismissDayMasterChange, chart } = useChart();
  // only while the chart on screen is the one the note speaks of
  if (!show || !dayMasterChange || chart?.dayMaster?.stem !== dayMasterChange.to) return null;
  const was = ARCHETYPE_NAMES[dayMasterChange.from], now = ARCHETYPE_NAMES[dayMasterChange.to];
  if (!was || !now) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="dm-change-title" style={{
      position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, background: 'rgba(40,32,22,0.42)',
    }}>
      <div style={{
        width: '100%', maxWidth: 330, background: cream, borderRadius: 16, padding: '22px 20px 18px',
        border: '1px solid rgba(120,100,70,0.22)', boxShadow: '0 18px 44px rgba(40,32,22,0.28)', textAlign: 'center',
      }}>
        <div style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: bronzeDark, fontWeight: 500, marginBottom: 8 }}>
          A more exact reading
        </div>
        <h2 id="dm-change-title" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 24, fontWeight: 500, color: ink, margin: '0 0 10px', lineHeight: 1.2 }}>
          Your Day Master is now {now}
        </h2>
        <p style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 14.5, lineHeight: 1.6, color: inkSoft, margin: '0 0 16px' }}>
          We now read your birth by the true position of the sun at your birthplace. Your birth falls close to the
          turn of the day, and the finer reading places it on the other side. Your chart read {was} before. Your
          readings now follow {now}.
        </p>
        <button type="button" onClick={dismissDayMasterChange} style={{
          appearance: 'none', width: '100%', padding: '13px', borderRadius: 12, border: 'none',
          background: bronzeDark, color: cream, cursor: 'pointer',
          fontFamily: "'EB Garamond', Georgia, serif", fontSize: 15, fontWeight: 500, letterSpacing: 0.4,
        }}>See my reading</button>
      </div>
    </div>
  );
}
