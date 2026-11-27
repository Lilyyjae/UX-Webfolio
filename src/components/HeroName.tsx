import { useEffect, useRef, useState, type ReactNode } from 'react';
import './HeroName.css';

type Props = {
  id: string;
  className?: string;
  text: string;
  typeDurationMs: number;
  holdMs: number;
  eraseDurationMs: number;
  gapMs: number;
  fontWaitMs: number;
  /** Fires once, when the full name is first visible. `animated` is false under reduced motion. */
  onDone: (animated: boolean) => void;
};

type Phase = 'type' | 'hold' | 'erase' | 'gap';

const REDUCED = '(prefers-reduced-motion: reduce)';

/** Characters after which the full text may wrap; the caret must not add new wrap points. */
const isBreakAfter = (ch: string) => /[\s-]/.test(ch);

/**
 * Hero <h1> with a looping typewriter.
 *
 * The real heading text is always in the DOM (and the accessibility tree), so
 * the heading keeps its final size on every frame. While animating it is
 * transparent and an aria-hidden overlay draws the typed characters, a red
 * caret, and the untyped remainder (transparent) so line wrapping always
 * matches the full name.
 */
export function HeroName({ id, className, text, typeDurationMs, holdMs, eraseDurationMs, gapMs, fontWaitMs, onDone }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [animated, setAnimated] = useState(() => !window.matchMedia(REDUCED).matches);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<Phase>('type');
  const onDoneRef = useRef(onDone);
  const doneFired = useRef(false);

  useEffect(() => {
    onDoneRef.current = onDone;
  });

  // Follow reduced-motion changes at runtime.
  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const onChange = () => setAnimated(!mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const fireDone = (wasAnimated: boolean) => {
      if (doneFired.current) return;
      doneFired.current = true;
      onDoneRef.current(wasAnimated);
    };

    if (!animated) {
      fireDone(false);
      return;
    }

    const n = text.length;
    const cycle = typeDurationMs + holdMs + eraseDurationMs + gapMs;
    let raf = 0;
    let t0 = 0;
    let cancelled = false;
    let lastCount = -1;
    let lastPhase: Phase | null = null;

    const step = (now: number) => {
      if (!t0) t0 = now;
      const elapsed = now - t0;
      if (elapsed >= typeDurationMs) fireDone(true);

      // Elapsed-time based, so a backgrounded tab resumes in the right place.
      let t = elapsed % cycle;
      let p: Phase;
      let c: number;
      if (t < typeDurationMs) {
        p = 'type';
        c = Math.min(n, Math.ceil((t / typeDurationMs) * n));
      } else if ((t -= typeDurationMs) < holdMs) {
        p = 'hold';
        c = n;
      } else if ((t -= holdMs) < eraseDurationMs) {
        p = 'erase';
        c = n - Math.min(n, Math.ceil((t / eraseDurationMs) * n));
      } else {
        p = 'gap';
        c = 0;
      }

      if (c !== lastCount) {
        lastCount = c;
        setCount(c);
      }
      if (p !== lastPhase) {
        lastPhase = p;
        setPhase(p);
      }
      raf = requestAnimationFrame(step);
    };

    // Type in the final font so the caret tracks real glyph widths.
    const el = ref.current;
    const fontReady = el
      ? (() => {
          const cs = getComputedStyle(el);
          return document.fonts.load(`${cs.fontWeight} 100px ${cs.fontFamily}`, text);
        })()
      : Promise.resolve();
    Promise.race([fontReady, new Promise((r) => setTimeout(r, fontWaitMs))])
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) raf = requestAnimationFrame(step);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [animated, text, typeDurationMs, holdMs, eraseDurationMs, gapMs, fontWaitMs]);

  return (
    <h1 ref={ref} id={id} className={['hero-name', className].filter(Boolean).join(' ')}>
      <span className={animated ? 'hero-name__text is-pending' : 'hero-name__text'}>{text}</span>
      {animated && (
        <span className="hero-name__layer" aria-hidden="true">
          {renderTyped(text, count, phase === 'hold' || phase === 'gap')}
        </span>
      )}
    </h1>
  );
}

function renderTyped(text: string, count: number, blink: boolean): ReactNode {
  const typed = text.slice(0, count);
  const rest = text.slice(count);
  const left = typed.slice(-1);
  const right = rest.slice(0, 1);
  // Glue the caret to neighbours so it never creates a wrap point the full text lacks.
  const glueLeft = left !== '' && !isBreakAfter(left);
  const glueRight = right !== '' && !/\s/.test(right);

  return (
    <>
      <span className="hero-name__typed">{glueLeft ? typed.slice(0, -1) : typed}</span>
      <span className="hero-name__glue">
        {glueLeft && <span className="hero-name__typed">{left}</span>}
        <span className={blink ? 'hero-name__caret is-blink' : 'hero-name__caret'} />
        {glueRight && <span className="hero-name__rest">{right}</span>}
      </span>
      <span className="hero-name__rest">{glueRight ? rest.slice(1) : rest}</span>
    </>
  );
}
