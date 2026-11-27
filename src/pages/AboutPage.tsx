import { SiteHeader } from '../components/SiteHeader';
import { site } from '../config/site';
import { about, journey } from '../data/journey';
import './AboutPage.css';

export function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="wrap about">
        <a className="about__back" href={site.links.home}>
          <span aria-hidden="true">←</span>
          <span className="visually-hidden">Back to home — </span>
          About
        </a>

        <header className="about__intro">
          <h1 className="about__title">
            {about.heading[0]}{' '}
            <br />
            {about.heading[1]}
          </h1>
          <p className="about__sub">{about.subheading}</p>
        </header>

        <section className="journey" aria-labelledby="journey-title">
          <h2 id="journey-title" className="visually-hidden">
            Journey
          </h2>
          <div className="journey__head" aria-hidden="true">
            <span>Year</span>
            <span />
            <span>Journey</span>
            <span>Focus</span>
          </div>

          <ol className="journey__list">
            {journey.map((group) => (
              <li key={group.year} className={group.current ? 'journey__year is-current' : 'journey__year'}>
                <p className="journey__date">
                  <time dateTime={String(group.year)}>{group.year}</time>
                </p>
                <span className="journey__rail" aria-hidden="true" />
                <ul className="journey__entries">
                  {group.entries.map((entry) => (
                    <li key={entry.title} className="journey__entry">
                      <div className="journey__what">
                        <h3 className="journey__name">{entry.title}</h3>
                        <p className="journey__detail">{entry.detail}</p>
                      </div>
                      <p className="journey__focus">
                        <span className="visually-hidden">Focus: </span>
                        {entry.focus}
                      </p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <footer className="about__foot">
          <ul className="about__tags" aria-label="Disciplines">
            {about.disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <a className="about__linkedin" href={site.links.linkedin} rel="noopener noreferrer">
            LinkedIn<span aria-hidden="true">→</span>
          </a>
        </footer>
      </main>
    </>
  );
}
