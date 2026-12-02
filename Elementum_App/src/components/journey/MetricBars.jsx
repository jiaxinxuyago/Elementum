import { DP2 } from '../../designPass.js';
import { BrushLevel, ThreadEnds } from '../shared/InkMarks.jsx';
// THE FUNCTION METRICS (owner 2026-10-14; REA_19): three bars between the
// definition and the chips, computed by the engine (functionMetrics.js), the
// labels from the station. A trait bar fills its level in segments; the
// style bar marks its position between two plain ends. Static since
// 2026-10-15 (owner: no level glosses); nothing on the panel is tappable.
// Static bars (owner 2026-10-15: no level glosses; the labels explain
// themselves, as the MBTI metrics do, and a line per level would be a reading
// of the person, which the ledger owns). Nothing on the panel is tappable.
export default function MetricBars({ m }) {
  if (!m || !m.bars?.length) return null;
  // DV0 A (owner 2026-12-02, dev only): a brush stroke for how much, a bead on a thread for a place between two ends
  if (DP2) return (
    <div className="el-metrics el-measure ink-rows" role="list" aria-label={`${m.functionLabel || m.function || 'Function'} metrics`}>
      {m.bars.map((b) => (b.kind === 'style' ? (
        <div key={b.key} className="ink-row style" role="listitem" aria-label={`${b.label}: step ${b.level} of 5`}>
          <span className="ink-lab el-metric-lab">{b.label}</span><ThreadEnds at={b.level} ends={b.ends} />
        </div>
      ) : (
        <div key={b.key} className="ink-row" role="listitem" aria-label={`${b.label}: level ${b.level} of 5`}>
          <span className="ink-lab el-metric-lab">{b.label}</span><BrushLevel level={b.level} tone={m.pole === 'friction' ? 'down' : 'ink'} />
        </div>
      )))}
    </div>
  );
  return (
    <div className="el-metrics el-measure" role="list" aria-label={`${m.functionLabel} metrics`}>
      {m.bars.map((b) => {
        const cls = `el-metric${b.kind === 'style' ? ' style' : m.pole === 'friction' ? ' down' : ''}`;
        return (
          <div key={b.key} className={cls} role="listitem">
            <span className="el-metric-row">
              <span className="el-metric-lab">{b.label}</span>
              <span className="el-metric-track" aria-label={`${b.label}: level ${b.level} of 5`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className={`el-metric-seg${b.kind === 'style' ? (i === b.level ? ' mark' : '') : (i <= b.level ? ' on' : '')}`} />
                ))}
              </span>
            </span>
            {b.kind === 'style' && b.ends && (
              <span className="el-metric-ends"><span>{b.ends[0]}</span><span>{b.ends[1]}</span></span>
            )}
          </div>
        );
      })}
    </div>
  );
}
