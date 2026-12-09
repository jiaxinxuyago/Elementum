import { DP2 } from '../../designPass.js';
import { BrushLevel, ThreadEnds } from '../shared/InkMarks.jsx';
import { FUNCTION_METRICS } from '../../content/metrics.js'; import { unit } from '../../content/readingContentLoader.js'; import { fillParts } from '../shared/fillParts.js';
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
    <div className="el-metrics el-measure ink-rows" role="list" aria-label={S('frame', 'aria.list', { label: String(m.functionLabel || m.function || S('frame', 'aria.list_fallback')) })}>
      {m.bars.map((b) => (b.kind === 'style' ? (
        <div key={b.key} className="ink-row style" role="listitem" aria-label={S('frame', 'aria.step', { label: b.label, n: b.level })}>
          <span className="ink-lab el-metric-lab">{b.label}</span><ThreadEnds at={b.level} ends={b.ends} />
        </div>
      ) : (
        <div key={b.key} className="ink-row" role="listitem" aria-label={S('frame', 'aria.level', { label: b.label, n: b.level })}>
          <span className="ink-lab el-metric-lab">{b.label}</span><BrushLevel level={b.level} tone={m.pole === 'friction' ? 'down' : 'ink'} />
        </div>
      )))}
    </div>
  );
  return (
    <div className="el-metrics el-measure" role="list" aria-label={S('frame', 'aria.list', { label: String(m.functionLabel) })}>
      {m.bars.map((b) => {
        const cls = `el-metric${b.kind === 'style' ? ' style' : m.pole === 'friction' ? ' down' : ''}`;
        return (
          <div key={b.key} className={cls} role="listitem">
            <span className="el-metric-row">
              <span className="el-metric-lab">{b.label}</span>
              <span className="el-metric-track" aria-label={S('frame', 'aria.level', { label: b.label, n: b.level })}>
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
const S = (member, form, values) => unit('code.MetricBars.stand_words', member, form, '-', values ? { values } : undefined);   // B26 G4: the words of a level and around the measures, from the content file
// EP2 (owner 2026-12-03, dev only): the measures read one at a time on the function's own page. Each carries the
// station's ask line (the measure said in one question) and where the reader stands. The written line for each
// level is with the content side (the seventy-five drafts retired in the station on 2026-10-15).
const capFirst = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
export function MeasureDeep({ mt, fnLabel }) {
  if (!mt?.bars?.length) return null;
  const spec = FUNCTION_METRICS[mt.functionLabel]?.bars || [];
  const ask = (key) => spec.find((b) => b.key === key)?.ask || '';
  return (
    <div className="ej-mdeep">
      <span className="laylab">{fillParts(S('frame', 'deep.head'), { FN: String(fnLabel || mt.functionLabel || '').toUpperCase() })}</span>
      {mt.bars.map((b) => (
        <div key={b.key} className="ej-mrow">
          <span className="ej-mhead">
            <b>{b.kind === 'style' ? S('frame', 'deep.or', { first: b.ends[0], second: b.ends[1] }) : b.label}</b>
            <small>{b.kind === 'style' ? S(String(b.level), 'style', { end: b.ends[b.level < 3 ? 0 : 1] }) : S(String(b.level), 'trait')}</small>
          </span>
          {ask(b.key) ? <span className="ej-mask">{capFirst(ask(b.key))}</span> : null}
          {b.kind === 'style' ? <ThreadEnds at={b.level} ends={b.ends} /> : <BrushLevel level={b.level} tone={mt.pole === 'friction' ? 'down' : 'ink'} />}
        </div>
      ))}
    </div>
  );
}
