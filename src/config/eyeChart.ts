/**
 * Eye chart settings — edit here, not in the component.
 *
 * Rows run top → bottom. `size` is the glyph height as a percentage of the
 * chart's shorter side (CSS `cqmin`). `fillers` are the non-target letters;
 * a row's target (if any) is inserted among them.
 *
 * Glyphs in each row sit on an even, centered grid of n slots
 * (slot centers at (i + 0.5) / n). A target's `x` is its preferred position
 * as a fraction of the chart's usable width; it is snapped to the nearest
 * slot so every row stays symmetrical.
 */

export type ChartRow = {
  /** Small marker printed in the left gutter. */
  acuity: string;
  /** Glyph size in cqmin units (percent of the chart's shorter side). */
  size: number;
  /** Non-target letters in reading order. */
  fillers: string;
};

export type ChartTarget = {
  /** DOM id — must be unique. */
  id: string;
  letter: string;
  /** Index into `rows`. */
  row: number;
  /** Preferred horizontal center, 0–1 of usable width. */
  x: number;
};

/** Single vivid accent used by the chart, links and focus details. */
export const accentColor = '#e3241b';

export const chartRows: ChartRow[] = [
  { acuity: '20/200', size: 16, fillers: 'H' },
  { acuity: '20/100', size: 11.4, fillers: 'P' },
  { acuity: '20/70', size: 8.6, fillers: 'TOZ' },
  { acuity: '20/50', size: 6.8, fillers: 'FDPL' },
  { acuity: '20/40', size: 5.4, fillers: 'TZDC' },
  { acuity: '20/30', size: 4.3, fillers: 'OVHLN' },
  { acuity: '20/25', size: 3.5, fillers: 'FZPCTD' },
  { acuity: '20/20', size: 2.85, fillers: 'DCFPZOLT' },
  { acuity: '20/15', size: 2.35, fillers: 'FZBDHLOTC' },
];

/** Visited in this order: E → J → A → E. */
export const chartTargets: ChartTarget[] = [
  { id: 'target-e-first', letter: 'E', row: 1, x: 0.25 },
  { id: 'target-j', letter: 'J', row: 4, x: 0.68 },
  { id: 'target-a', letter: 'A', row: 5, x: 0.4 },
  { id: 'target-e-last', letter: 'E', row: 6, x: 0.78 },
];

export const chartTiming = {
  /** Dot fades in at the left edge before the first move. */
  startDelayMs: 200,
  /** Travel time between targets. */
  travelMs: 430,
  /** Pause on each target after it turns red. */
  dwellMs: 120,
  /** CSS color transition when a letter turns red. */
  colorTransitionMs: 220,
  /** Pointer-follow lag (time constant). Higher = lazier. */
  followLagMs: 85,
  /** Ease-back time constant when the pointer leaves the chart. */
  returnLagMs: 150,
} as const;

/** Total reveal length: start + 4 × (travel + dwell) = 2400ms by default. */
export const revealDurationMs =
  chartTiming.startDelayMs + chartTargets.length * (chartTiming.travelMs + chartTiming.dwellMs);

export const laserDot = {
  /** Maximum diameter in px (the dot scales down with the chart, min 4px). */
  sizePx: 9,
} as const;
