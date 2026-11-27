import { useId, useState } from 'react';
import { journey } from '../data/journey';
import './CareerTimeline.css';

/**
 * Career timeline grouped by year (same order as the reference, 2021 → now).
 * Each company/role title is a disclosure button that expands a short
 * description; content comes from src/data/journey.ts.
 */
export function CareerTimeline() {
  const baseId = useId();
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <section className="timeline" aria-labelledby={`${baseId}-title`}>
      <div className="timeline__head" aria-hidden="true">
        <span>Year</span>
        <span>Journey</span>
      </div>
      <h2 id={`${baseId}-title`} className="visually-hidden">
        Career
      </h2>
      <ol className="timeline__years">
        {journey.map((group) => (
          <li key={group.year} className={'timeline__year' + (group.current ? ' is-current' : '')}>
            <span className="timeline__date">{group.year}</span>
            <ul className="timeline__entries">
              {group.entries.map((entry, i) => {
                const key = `${group.year}-${i}`;
                const isOpen = open.has(key);
                const panelId = `${baseId}-panel-${key}`;
                return (
                  <li key={key} className={'timeline__entry' + (isOpen ? ' is-open' : '')}>
                    <h3 className="timeline__heading">
                      <button
                        type="button"
                        className="timeline__toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(key)}
                      >
                        <span className="timeline__text">
                          <span className="timeline__name">{entry.title}</span>
                          <span className="timeline__role">{entry.detail}</span>
                        </span>
                        <span className="timeline__icon" aria-hidden="true" />
                      </button>
                    </h3>
                    <div id={panelId} className="timeline__panel">
                      <div className="timeline__panel-inner">
                        <p>{entry.description}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
