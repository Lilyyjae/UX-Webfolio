import { useEffect, useRef } from 'react';

/**
 * Case-study motion: slides rise into view as they scroll in, and a progress
 * bar tracks how far through the slides the reader is. Under reduced motion
 * nothing is hidden and the bar is not shown.
 */
export function useCaseMotion() {
  const rootRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    // Opt in only once JS runs, so slides are never hidden without it.
    root.dataset.motion = 'on';

    const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = barRef.current;
      const slides = root.querySelector<HTMLElement>('.case__slides, .longform');
      if (!bar || !slides) return;
      const r = slides.getBoundingClientRect();
      const span = r.height - window.innerHeight * 0.5;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / Math.max(1, span)));
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.motion;
    };
  }, []);

  return { rootRef, barRef };
}
