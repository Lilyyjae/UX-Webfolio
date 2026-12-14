import { useEffect, useState } from 'react';

/**
 * Site language (KR / EN). The choice is remembered per browser and shared
 * across pages; English is the default.
 */
export type Lang = 'en' | 'ko';

/** A string (or any value) in both languages. */
export type T<V = string> = { en: V; ko: V };

const KEY = 'ejk-lang';
const EVENT = 'ejk-langchange';

export function getLang(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'en' || v === 'ko') return v;
  } catch {
    /* storage unavailable: fall back to English */
  }
  return 'en';
}

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* still switch for this page view */
  }
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: lang }));
}

export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setState] = useState<Lang>(getLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onChange = (e: Event) => setState((e as CustomEvent<Lang>).detail);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setState(getLang());
    };
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return [lang, setLang];
}

/** Pick the current language from a bilingual value (plain strings pass through). */
export function tr<V>(value: T<V> | V, lang: Lang): V {
  if (value && typeof value === 'object' && 'en' in (value as object) && 'ko' in (value as object)) {
    return (value as T<V>)[lang];
  }
  return value as V;
}

/** Shared UI labels. */
export const ui = {
  dashboard: { en: 'Dashboard', ko: '대시보드' },
  projects: { en: 'Projects', ko: '프로젝트' },
  contact: { en: 'Contact', ko: '연락처' },
  allProjects: { en: 'All projects', ko: '전체 프로젝트' },
  nextProject: { en: 'Next project', ko: '다음 프로젝트' },
  selectedWork: { en: 'Selected work(s)', ko: '주요 작업' },
  all: { en: 'All', ko: '전체' },
  viewMore: { en: 'View more', ko: '자세히 보기' },
  comingSoon: { en: 'Coming soon', ko: '준비 중' },
  filterProjects: { en: 'Filter projects', ko: '프로젝트 필터' },
  language: { en: 'Language', ko: '언어' },
  slides: { en: 'case study slides', ko: '케이스 스터디 슬라이드' },
  caseStudy: { en: 'case study', ko: '케이스 스터디' },
  role: { en: 'Role', ko: '역할' },
  platform: { en: 'Platform', ko: '플랫폼' },
  industry: { en: 'Industry', ko: '산업' },
  tool: { en: 'Tool', ko: '툴' },
} satisfies Record<string, T>;

/** Category chip labels (keys are the values stored in project data). */
export const categoryLabels: Record<string, T> = {
  App: { en: 'App', ko: '앱' },
  B2B: { en: 'B2B', ko: 'B2B' },
  Dashboard: { en: 'Dashboard', ko: '대시보드' },
  Web: { en: 'Web', ko: '웹' },
  Entertainment: { en: 'Entertainment', ko: '엔터테인먼트' },
  'Mobile GUI': { en: 'Mobile GUI', ko: '모바일 GUI' },
};
