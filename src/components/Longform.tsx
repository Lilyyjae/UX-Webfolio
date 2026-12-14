import { useEffect, useRef, useState } from 'react';
import type { LongBlock } from '../data/caseStudies';
import { tr, type Lang } from '../i18n';
import './Longform.css';

type Props = { blocks: LongBlock[]; lang: Lang; label: string };

/**
 * Long scrolling case study: full-width bands that rise into view as they
 * scroll in (driven by useCaseMotion's [data-reveal]).
 */
export function Longform({ blocks, lang, label }: Props) {
  return (
    <section className="longform" aria-label={label}>
      {blocks.map((b) => (
        <div key={`${b.kind}-${b.src}`} className={`lf-band lf-band--${b.kind}`} style={{ background: b.bg }}>
          {b.kind === 'cover' ? (
            <div className="lf-inner lf-cover" data-reveal>
              <h2 className="lf-cover__title">{b.heading}</h2>
              <div className="lf-cover__phones">
                {b.screens?.map((s, i) => (
                  <div key={s.src} className={`phone lf-cover__phone lf-cover__phone--${i + 1}`}>
                    <span className="phone__btn phone__btn--action" aria-hidden="true" />
                    <span className="phone__btn phone__btn--up" aria-hidden="true" />
                    <span className="phone__btn phone__btn--down" aria-hidden="true" />
                    <span className="phone__btn phone__btn--power" aria-hidden="true" />
                    <div className="phone__body">
                      <div className="phone__screen lf-cover__screen">
                        <img src={s.src} alt={tr(s.alt, lang)} decoding="async" />
                        <span className="phone__island" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : b.kind === 'reward' ? (
            <div className="lf-inner lf-reward" data-reveal>
              <img
                className="lf-reward__art"
                src={b.src}
                width={b.width}
                height={b.height}
                alt={tr(b.alt, lang)}
                loading="lazy"
                decoding="async"
              />
              {b.frames && (
                <RewardLoop frames={b.frames} label={b.framesAlt ? tr(b.framesAlt, lang) : ''} />
              )}
            </div>
          ) : (
            <div
              className={b.maxWidth ? 'lf-inner lf-inner--cover' : 'lf-inner'}
              style={
                b.maxWidth
                  ? { maxWidth: b.maxWidth }
                  : b.scale
                    ? { width: `${b.scale * 100}%`, maxWidth: 1920 * b.scale }
                    : undefined
              }
              data-reveal
            >
              <img
                className="lf-img"
                src={b.src}
                width={b.width}
                height={b.height}
                alt={tr(b.alt, lang)}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

/** How long each reward screen stays up (ms): lucky draw, loading, gift, saved. */
const STEPS = [2600, 1600, 2800, 1900];

/**
 * The reward flow on a phone, looping: tap the lucky draw → loading →
 * "You got a gift!" → dessert saved. Runs only while on screen; under
 * reduced motion it shows the gift screen and stays still.
 */
function RewardLoop({ frames, label }: { frames: string[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(reduce ? 2 : 0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (reduce || !visible) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % frames.length), STEPS[step] ?? 2000);
    return () => window.clearTimeout(t);
  }, [step, visible, reduce, frames.length]);

  return (
    <div className="lf-reward__stage" ref={ref}>
      <div className="phone lf-phone" role="img" aria-label={label}>
        <span className="phone__btn phone__btn--action" aria-hidden="true" />
        <span className="phone__btn phone__btn--up" aria-hidden="true" />
        <span className="phone__btn phone__btn--down" aria-hidden="true" />
        <span className="phone__btn phone__btn--power" aria-hidden="true" />
        <div className="phone__body">
          <div className="phone__screen lf-phone__screen" data-step={step}>
            {frames.map((src, i) => (
              <img
                key={src}
                className={`lf-frame lf-frame--${i + 1}${i === step ? ' is-on' : ''}`}
                src={src}
                alt=""
                aria-hidden="true"
                decoding="async"
              />
            ))}
            {/* Live loading bar over the loading screen's static one */}
            <span className={`lf-loadbar${step === 1 ? ' is-on' : ''}`} aria-hidden="true">
              <span />
            </span>
            {/* Tap on the lucky-draw machine */}
            <span className={`lf-tap${step === 0 ? ' is-on' : ''}`} aria-hidden="true" />
            <span className="phone__island" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
