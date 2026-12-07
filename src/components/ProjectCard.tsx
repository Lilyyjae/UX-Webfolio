import type { CSSProperties } from 'react';
import type { Project } from '../data/projects';
import { categoryLabels, tr, ui, useLang } from '../i18n';

type Props = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: Props) {
  const [lang] = useLang();
  const { image, href, comingSoon } = project;
  const meta = project.categories.map((c) => tr(categoryLabels[c] ?? c, lang)).join(' / ');

  const media = (
    <div
      className={project.fit && project.fit !== 'framed' ? `work-card__media is-${project.fit}` : 'work-card__media'}
      style={{
        background: project.tone,
        ...(image && { '--ar': `${image.width} / ${image.height}` }),
      } as CSSProperties}
    >
      {image ? (
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt=""
          style={{
            ...(project.focus && { objectPosition: project.focus }),
            ...(project.zoom && { scale: String(project.zoom) }),
          }}
          className={project.zoom ? 'is-zoomed' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : (
        <div className="work-card__soon" aria-hidden="true">
          <span className="work-card__soon-title">{project.title}</span>
        </div>
      )}
      {comingSoon ? (
        <span className="work-card__badge">{tr(ui.comingSoon, lang)}</span>
      ) : (
        href && <span className="work-card__more" aria-hidden="true">
          {tr(ui.viewMore, lang)}
        </span>
      )}
    </div>
  );

  const caption = (
    <div className="work-card__caption">
      <span className="work-card__title">
        {project.title}
        {comingSoon && <span className="visually-hidden"> ({tr(ui.comingSoon, lang)})</span>}
      </span>
      {meta && <span className="work-card__meta">{meta}</span>}
    </div>
  );

  if (!href || comingSoon) {
    return (
      <div className="work-card is-soon">
        {media}
        {caption}
      </div>
    );
  }

  return (
    <a className="work-card" href={href}>
      {media}
      {caption}
    </a>
  );
}
