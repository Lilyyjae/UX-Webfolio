import { useEffect, useRef, useState } from 'react';
import { Carousel } from '../components/Carousel';
import { DashNav } from '../components/DashNav';
import { Longform } from '../components/Longform';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { site } from '../config/site';
import { slideSrc, type CaseStudy } from '../data/caseStudies';
import { tr, ui, useLang } from '../i18n';
import { useCaseMotion } from './useCaseMotion';
import './CaseStudyPage.css';

type Props = { study: CaseStudy };

/** Shown when the slides aren't available in the chosen language yet. */
const slidesOnlyIn = {
  en: { en: '', ko: 'These slides are currently in Korean. An English version is coming soon.' },
  ko: { en: '이 프로젝트의 슬라이드는 현재 영어로만 제공됩니다. 한국어 버전은 준비 중입니다.', ko: '' },
} as const;

export function CaseStudyPage({ study }: Props) {
  const [lang] = useLang();
  const total = study.slides.length;
  const { rootRef, barRef } = useCaseMotion();
  const slidesTranslated = lang === study.slideLang || study.slideTranslations.includes(lang);
  const note = slidesTranslated || total === 0 ? '' : slidesOnlyIn[lang][study.slideLang];

  return (
    <>
      <a className="skip-link" href="#main">
        {lang === 'ko' ? '본문으로 건너뛰기' : 'Skip to content'}
      </a>
      <SiteHeader current="Projects" />
      <div className="case__progress" aria-hidden="true">
        <div ref={barRef} />
      </div>
      <main ref={rootRef} id="main" tabIndex={-1} className="case">
        <div className="wrap">
          <a className="case__back" href={site.links.projects}>
            <span className="case__back-pill">{tr(ui.allProjects, lang)}</span>
          </a>

          <header className="case__intro" data-reveal>
            {study.context && <p className="case__context">{tr(study.context, lang)}</p>}
            <h1 className="case__title">{study.title}</h1>
            {tr(study.summary, lang)
              .split('\n\n')
              .map((para) => (
                <p key={para.slice(0, 24)} className="case__summary">
                  {para}
                </p>
              ))}
            <dl className="case__facts">
              {study.facts.map((f) => (
                <div key={f.label}>
                  <dt>{tr(ui[f.label], lang)}</dt>
                  <dd>{tr(f.value, lang)}</dd>
                </div>
              ))}
            </dl>
            {note && (
              <p className="case__lang-note" lang={lang}>
                {note}
              </p>
            )}
          </header>
        </div>

        {study.embed && (
          <section className="case__embed wrap" data-reveal>
            <iframe
              src={study.embed.src}
              title={tr(study.embed.title, lang)}
              style={{ aspectRatio: study.embed.aspect }}
              loading="lazy"
            />
          </section>
        )}

        {study.video && (
          <section className="case__video wrap" data-reveal>
            <LoopVideo {...study.video} label={tr(study.video.label, lang)} lang={lang} />
          </section>
        )}

        {study.gallery && (
          <section className="case__gallery wrap" data-reveal>
            <Carousel
              label={lang === 'ko' ? `${study.title} 사진` : `${study.title} photos`}
              images={study.gallery.map((g) => ({ ...g, alt: tr(g.alt, lang), caption: tr(g.caption, lang) }))}
              text={
                lang === 'ko'
                  ? { prev: '이전 사진', next: '다음 사진', slide: (n, t) => `${t}장 중 ${n}번째` }
                  : { prev: 'Previous photo', next: 'Next photo', slide: (n, t) => `${n} of ${t}` }
              }
            />
          </section>
        )}

        {study.longform && (
          <Longform blocks={study.longform} lang={lang} label={`${study.title} ${tr(ui.caseStudy, lang)}`} />
        )}

        {total > 0 && (
        <section className="case__slides wrap" aria-label={`${study.title} ${tr(ui.slides, lang)}`}>
          <ol>
            {study.slides.map((s, i) => (
              <li key={s.file} className="case__slide" data-reveal>
                <img
                  src={slideSrc(study, s, lang)}
                  width={s.width}
                  height={s.height}
                  alt={tr(s.alt, lang)}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="case__count" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ol>
        </section>
        )}

        {study.next && (
          <nav className="wrap case__next" aria-label={tr(ui.nextProject, lang)} data-reveal>
            <a href={study.next.href}>
              <span className="case__next-label">{tr(ui.nextProject, lang)}</span>
              <span className="case__next-title">{study.next.title}</span>
            </a>
          </nav>
        )}
      </main>
      <SiteFooter />
      <DashNav />
    </>
  );
}

const loadingText = {
  en: { title: 'Loading…', body: 'The video takes a few seconds to load. Please wait a moment.', close: 'Close' },
  ko: { title: '로딩 중…', body: '영상을 불러오는 데 몇 초 걸려요. 잠시만 기다려 주세요.', close: '닫기' },
};

/**
 * Muted looping recording; plays only while on screen. Under reduced motion it
 * waits with controls. A small alert sits over the screen until the video can
 * play (or the visitor closes it).
 */
function LoopVideo({
  src,
  width,
  height,
  label,
  lang,
}: {
  src: string;
  width: number;
  height: number;
  label: string;
  lang: 'en' | 'ko';
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Playing (or, under reduced motion, playable) means the wait is over.
    const done = () => setReady(true);
    const event = reduce ? 'canplay' : 'playing';
    if (reduce ? video.readyState >= 3 : !video.paused && video.readyState >= 3) done();
    video.addEventListener(event, done);
    return () => video.removeEventListener(event, done);
  }, [reduce]);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  const t = loadingText[lang];
  const showAlert = !ready && !dismissed;

  return (
    <div className="case__video-frame">
      {/* CSS iPhone: metal rim, black bezel, Dynamic Island, side buttons. */}
      <div className="phone">
        <span className="phone__btn phone__btn--action" aria-hidden="true" />
        <span className="phone__btn phone__btn--up" aria-hidden="true" />
        <span className="phone__btn phone__btn--down" aria-hidden="true" />
        <span className="phone__btn phone__btn--power" aria-hidden="true" />
        <div className="phone__body">
          <div className="phone__screen">
            <video
              ref={ref}
              src={src}
              width={width}
              height={height}
              muted
              loop
              playsInline
              preload="auto"
              controls={reduce}
              aria-label={label}
            />
            <span className="phone__island" aria-hidden="true" />
            {showAlert && (
              <div className="phone__alert" role="status">
                <button type="button" className="phone__alert-close" onClick={() => setDismissed(true)} aria-label={t.close}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
                <span className="phone__spinner" aria-hidden="true" />
                <p className="phone__alert-title">{t.title}</p>
                <p className="phone__alert-body">{t.body}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
