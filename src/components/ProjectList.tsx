import { useMemo, useState } from 'react';
import type { Project } from '../data/projects';
import { categoryLabels, tr, ui, useLang } from '../i18n';
import { ProjectCard } from './ProjectCard';
import './ProjectList.css';

type Props = {
  projects: Project[];
  /** Overrides the default "Selected work(s)" heading. */
  title?: string;
};

/**
 * "Selected work(s)": filter chips plus a bento grid (one large, two
 * stacked, one tall). Filtered views fall back to an even grid.
 */
export function ProjectList({ projects, title }: Props) {
  const [lang] = useLang();
  const [filter, setFilter] = useState('All');

  const chips = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) for (const c of p.categories) counts.set(c, (counts.get(c) ?? 0) + 1);
    return [{ label: 'All', count: projects.length }, ...[...counts].map(([label, count]) => ({ label, count }))];
  }, [projects]);

  const shown = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter));
  const bento = filter === 'All' && (shown.length === 4 || shown.length === 5);

  return (
    <section id="projects" className="works" aria-labelledby="works-title">
      <div className="wrap">
        <div className="works__head">
          <h1 id="works-title" className="works__title">
            {title ?? tr(ui.selectedWork, lang)}
          </h1>
          <div className="works__filters" role="group" aria-label={tr(ui.filterProjects, lang)}>
            {chips.map((c) => (
              <button
                key={c.label}
                type="button"
                className="works__chip"
                aria-pressed={filter === c.label}
                onClick={() => setFilter(c.label)}
              >
                {c.label === 'All' ? tr(ui.all, lang) : tr(categoryLabels[c.label] ?? c.label, lang)}
                <span
                  className="works__chip-count"
                  aria-label={lang === 'ko' ? `프로젝트 ${c.count}개` : `${c.count} projects`}
                >
                  {c.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <ul
          className={
            bento
              ? `works__grid works__grid--bento works__grid--bento-${shown.length}`
              : filter === 'All' && shown.length === 6
                ? 'works__grid works__grid--three'
                : 'works__grid'
          }
          aria-live="polite"
        >
          {shown.map((project, i) => (
            <li key={project.slug} className={`works__item works__item--${i + 1}`}>
              <ProjectCard project={project} priority={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
