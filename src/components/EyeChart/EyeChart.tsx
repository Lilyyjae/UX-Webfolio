import { useMemo, useRef, useState } from 'react';
import { chartRows, chartTargets, chartTiming, laserDot } from '../../config/eyeChart';
import { layoutRows } from './layout';
import { useLaserReveal } from './useLaserReveal';
import './EyeChart.css';

/**
 * Decorative typographic eye chart. Hidden from assistive tech — the real
 * name is the page's <h1>.
 */
type Props = {
  /** The E → J → A → E sequence waits until this is true (reduced motion ignores it). */
  start?: boolean;
  /** Small square module (homepage dashboard) instead of the large hero chart. */
  compact?: boolean;
};

export function EyeChart({ start = true, compact = false }: Props) {
  const chartRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  // Reduced motion: all targets red from the very first render.
  const [litCount, setLitCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? chartTargets.length : 0,
  );
  const rows = useMemo(() => layoutRows(chartRows, chartTargets), []);

  const { phase } = useLaserReveal({
    chartRef,
    dotRef,
    start,
    targetIds: chartTargets.map((t) => t.id),
    timing: chartTiming,
    onLit: setLitCount,
  });

  return (
    <div
      ref={chartRef}
      className={compact ? 'eye-chart eye-chart--compact' : 'eye-chart'}
      data-phase={phase}
      aria-hidden="true"
      style={
        {
          '--color-ms': `${chartTiming.colorTransitionMs}ms`,
          '--dot-size': `${laserDot.sizePx}px`,
        } as React.CSSProperties
      }
    >
      <div className="eye-chart__rows">
        {rows.map((row) => (
          <div className="eye-chart__row" key={row.acuity} style={{ '--size': row.size } as React.CSSProperties}>
            <span className="eye-chart__marker">{row.acuity}</span>
            <span className="eye-chart__track">
              {row.glyphs.map((g, i) => {
                const isTarget = g.targetIndex !== undefined;
                const lit = isTarget && g.targetIndex! < litCount;
                return (
                  <span
                    key={i}
                    id={g.id}
                    className={'eye-chart__glyph' + (isTarget ? ' is-target' : '') + (lit ? ' is-lit' : '')}
                    style={{ left: `${g.x * 100}%` }}
                  >
                    {g.char}
                  </span>
                );
              })}
            </span>
          </div>
        ))}
      </div>
      <div ref={dotRef} className="eye-chart__dot" />
    </div>
  );
}
