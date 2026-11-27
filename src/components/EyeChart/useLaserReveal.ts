import { useEffect, useRef, useState, type RefObject } from 'react';

type Pt = { x: number; y: number };

export type LaserPhase = 'waiting' | 'reveal' | 'rest' | 'follow' | 'return' | 'static';

type Timing = {
  startDelayMs: number;
  travelMs: number;
  dwellMs: number;
  followLagMs: number;
  returnLagMs: number;
};

type Options = {
  chartRef: RefObject<HTMLDivElement | null>;
  dotRef: RefObject<HTMLDivElement | null>;
  /** Gate for the reveal; it begins once this is true and fonts are ready. */
  start: boolean;
  /** Target element ids in visit order. */
  targetIds: string[];
  timing: Timing;
  /** Called with the number of targets that should be red. */
  onLit: (count: number) => void;
};

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let measureCtx: CanvasRenderingContext2D | null = null;

/**
 * Visual center of a glyph's ink, relative to the chart's padding box.
 * Uses canvas text metrics so the dot lands on the letter itself, not the
 * center of its line box (which sits lower than a capital's middle).
 */
function glyphCenter(chart: HTMLElement, el: HTMLElement): Pt {
  measureCtx ??= document.createElement('canvas').getContext('2d');
  const r = el.getBoundingClientRect();
  const c = chart.getBoundingClientRect();
  const left = r.left - c.left - chart.clientLeft;
  const top = r.top - c.top - chart.clientTop;
  if (!measureCtx) return { x: left + r.width / 2, y: top + r.height / 2 };

  const cs = getComputedStyle(el);
  measureCtx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const m = measureCtx.measureText(el.textContent ?? '');
  const fA = m.fontBoundingBoxAscent;
  const fD = m.fontBoundingBoxDescent;
  // Line box (r.height) centers the font's content area; baseline sits fA below its top.
  const baseline = top + (r.height - (fA + fD)) / 2 + fA;
  const inkMidY = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  const inkMidX = left + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
  return { x: inkMidX, y: inkMidY };
}

export function useLaserReveal({ chartRef, dotRef, start, targetIds, timing, onLit }: Options) {
  const [phase, setPhaseState] = useState<LaserPhase>('waiting');
  const idsKey = targetIds.join('|');
  const startRef = useRef(start);
  const kickRef = useRef<() => void>(() => {});

  useEffect(() => {
    startRef.current = start;
    if (start) kickRef.current();
  }, [start]);

  useEffect(() => {
    const chart = chartRef.current;
    const dot = dotRef.current;
    if (!chart || !dot) return;

    const ids = idsKey.split('|');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

    let mode: LaserPhase = 'waiting';
    let centers: Pt[] = [];
    let pos: Pt = { x: 0, y: 0 };
    let pointer: Pt | null = null;
    let raf = 0;
    let revealStart = 0;
    let lastTime = 0;
    let lit = 0;
    let disposed = false;

    const setMode = (m: LaserPhase) => {
      mode = m;
      setPhaseState(m);
    };

    const setLit = (n: number) => {
      if (n !== lit) {
        lit = n;
        onLit(n);
      }
    };

    const measure = () => {
      centers = ids.map((id) => {
        const el = chart.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
        return el ? glyphCenter(chart, el) : { x: 0, y: 0 };
      });
    };

    const place = (p: Pt, opacity?: number) => {
      pos = p;
      dot.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      if (opacity !== undefined) dot.style.opacity = String(opacity);
    };

    const startPoint = (): Pt => ({ x: 0, y: centers[0]?.y ?? 0 });
    const restPoint = (): Pt => centers[centers.length - 1];

    const loop = () => {
      if (!raf && !disposed) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      if (mode === 'reveal') {
        const { startDelayMs, travelMs, dwellMs } = timing;
        const t = now - revealStart;
        if (t < startDelayMs) {
          place(startPoint(), t / startDelayMs);
        } else {
          const leg = travelMs + dwellMs;
          const i = Math.min(ids.length - 1, Math.floor((t - startDelayMs) / leg));
          const legT = t - startDelayMs - i * leg;
          const from = i === 0 ? startPoint() : centers[i - 1];
          const to = centers[i];
          const k = easeInOutCubic(Math.min(1, legT / travelMs));
          place({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k }, 1);
          setLit(legT >= travelMs ? i + 1 : i);
          if (i === ids.length - 1 && legT >= leg) {
            place(restPoint(), 1);
            setLit(ids.length);
            setMode('rest');
            return;
          }
        }
        raf = requestAnimationFrame(tick);
        return;
      }

      if (mode === 'follow' || mode === 'return') {
        const goal = mode === 'follow' && pointer ? pointer : restPoint();
        const lag = mode === 'follow' ? timing.followLagMs : timing.returnLagMs;
        const k = 1 - Math.exp(-dt / lag);
        const next = { x: pos.x + (goal.x - pos.x) * k, y: pos.y + (goal.y - pos.y) * k };
        if (mode === 'return' && Math.hypot(goal.x - next.x, goal.y - next.y) < 0.25) {
          place(goal);
          setMode('rest');
          return;
        }
        place(next);
        raf = requestAnimationFrame(tick);
      }
    };

    const showStatic = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      setLit(ids.length);
      dot.style.opacity = '0';
      setMode('static');
    };

    // Pointer follow — fine pointers only, after the reveal.
    const relPoint = (e: PointerEvent): Pt => {
      const c = chart.getBoundingClientRect();
      return { x: e.clientX - c.left - chart.clientLeft, y: e.clientY - c.top - chart.clientTop };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !finePointerMq.matches) return;
      if (mode !== 'rest' && mode !== 'follow' && mode !== 'return') return;
      pointer = relPoint(e);
      if (mode !== 'follow') setMode('follow');
      loop();
    };
    const onLeave = () => {
      pointer = null;
      if (mode === 'follow') {
        setMode('return');
        loop();
      }
    };

    // Keep the dot glued to glyphs when the layout changes.
    const ro = new ResizeObserver(() => {
      measure();
      if (mode === 'rest') place(restPoint());
    });

    const onReduceChange = () => {
      if (reduceMq.matches) showStatic();
      else if (mode === 'static') {
        measure();
        place(restPoint(), 1);
        setMode('rest');
      }
    };

    let fontsReady = false;
    const tryBegin = () => {
      if (disposed || !fontsReady || !startRef.current || mode !== 'waiting') return;
      setMode('reveal');
      revealStart = performance.now();
      loop();
    };
    kickRef.current = tryBegin;

    const prepare = async () => {
      // Wait for the chart font so measurements match the rendered glyphs.
      try {
        const first = chart.querySelector<HTMLElement>('.eye-chart__glyph');
        if (first) {
          const cs = getComputedStyle(first);
          await document.fonts.load(`${cs.fontWeight} 100px ${cs.fontFamily}`, 'EJA');
        }
        await document.fonts.ready;
      } catch {
        /* fall through with whatever font is available */
      }
      if (disposed) return;
      measure();
      ro.observe(chart);
      if (reduceMq.matches) {
        showStatic();
        return;
      }
      fontsReady = true;
      tryBegin();
    };

    if (reduceMq.matches) showStatic();
    prepare();

    chart.addEventListener('pointermove', onMove);
    chart.addEventListener('pointerleave', onLeave);
    reduceMq.addEventListener('change', onReduceChange);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      chart.removeEventListener('pointermove', onMove);
      chart.removeEventListener('pointerleave', onLeave);
      reduceMq.removeEventListener('change', onReduceChange);
    };
    // onLit is a stable state setter; timing comes from static config.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartRef, dotRef, idsKey]);

  return { phase };
}
