import { site } from '../config/site';
import './ContactCard.css';

export function ContactCard() {
  const { email, resume, linkedin } = site.links;
  return (
    <section className="contact-card" aria-labelledby="contact-title">
      <div className="contact-card__head">
        <h2 id="contact-title" className="contact-card__title">
          Contact
        </h2>
        <a
          className="contact-card__icon"
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          title="LinkedIn"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              fill="currentColor"
              d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.95 1.3-1.95 2.66v5.14h-4v-11Z"
            />
          </svg>
        </a>
      </div>
      <ul className="contact-card__rows">
        <li className="contact-card__row">
          <span className="contact-card__label">Email</span>
          <a className="contact-card__action" href={email}>
            Email me
          </a>
        </li>
        <li className="contact-card__row">
          <span className="contact-card__label">Résumé</span>
          {resume ? (
            <a className="contact-card__action" href={resume} download>
              Download résumé
            </a>
          ) : (
            <span className="contact-card__action is-unavailable">Coming soon</span>
          )}
        </li>
      </ul>
    </section>
  );
}
