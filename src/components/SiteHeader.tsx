import { primaryNav, site } from '../config/site';
import { tr, ui, useLang } from '../i18n';
import './SiteHeader.css';

type Props = {
  /** Label of the nav item for the current page, if any. */
  current?: (typeof primaryNav)[number]['label'];
};

const labelKey = { Dashboard: 'dashboard', Projects: 'projects', Contact: 'contact' } as const;

export function SiteHeader({ current }: Props) {
  const [lang] = useLang();
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="wordmark" href={site.links.home} aria-label={`${site.name} — ${tr(ui.dashboard, lang)}`}>
          <span className="wordmark__mark" aria-hidden="true" />
        </a>
        <nav aria-label={lang === 'ko' ? '주요 메뉴' : 'Primary'}>
          <ul className="nav">
            {primaryNav.map((item) => (
              <li key={item.label}>
                <a
                  className="nav__link"
                  href={item.href}
                  aria-current={item.label === current ? 'page' : undefined}
                >
                  {tr(ui[labelKey[item.label]], lang)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
