/**
 * Hero heading typewriter loop + its hand-off to the eye chart.
 *
 * One cycle: type → hold → erase → gap → type again …
 * The eye chart's E → J → A → E sequence starts once, after the first type.
 */
export const heroIntro = {
  /** Text of the hero <h1>. The nav wordmark uses `site.name` and never animates. */
  name: 'E-Jae Kim',
  /** Time to type the full name, left to right. */
  typeDurationMs: 650,
  /** Full name stays on screen (caret blinking). */
  holdMs: 2800,
  /** Time to erase the name, right to left. */
  eraseDurationMs: 420,
  /** Empty pause (caret blinking) before typing again. */
  gapMs: 450,
  /** Gap between the first completed name and the chart's sequence. */
  chartDelayMs: 150,
  /** Longest we wait for the web font before typing anyway. */
  fontWaitMs: 800,
} as const;
