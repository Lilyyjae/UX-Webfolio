import { tr, ui, useLang, type Lang } from '../i18n';

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: 'ko', label: 'KR', name: '한국어' },
  { lang: 'en', label: 'EN', name: 'English' },
];

/** KR / EN switch in the same frosted-glass style as the page toggle. */
export function LangToggle() {
  const [lang, setLang] = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label={tr(ui.language, lang)}>
      <ul className="dash-nav__list">
        {OPTIONS.map((o) => (
          <li key={o.lang}>
            <button
              type="button"
              className="dash-nav__link"
              lang={o.lang}
              aria-label={o.name}
              aria-pressed={lang === o.lang}
              onClick={() => setLang(o.lang)}
            >
              {o.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
