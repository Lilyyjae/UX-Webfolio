import { dashNav } from '../config/site';
import { tr, ui, useLang } from '../i18n';
import { LangToggle } from './LangToggle';
import './DashNav.css';

type Props = {
  /** Current page in the Dashboard / Projects switch; omit to show only KR / EN. */
  current?: (typeof dashNav)[number]['id'];
};

/**
 * Bottom-left bar: the Dashboard / Projects switch (each its own page) and
 * the KR / EN language switch, both frosted-glass pills.
 */
export function DashNav({ current }: Props) {
  const [lang] = useLang();
  return (
    <div className={current ? 'dash-bar' : 'dash-bar dash-bar--solo'}>
      {current && (
        <nav className="dash-nav" aria-label={lang === 'ko' ? '주요 메뉴' : 'Main'}>
          <ul className="dash-nav__list">
            {dashNav.map((item) => (
              <li key={item.id}>
                <a
                  className="dash-nav__link"
                  href={item.href}
                  aria-current={current === item.id ? 'page' : undefined}
                >
                  {tr(ui[item.id], lang)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <LangToggle />
    </div>
  );
}
