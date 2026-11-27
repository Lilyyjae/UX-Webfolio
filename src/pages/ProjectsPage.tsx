import { DashNav } from '../components/DashNav';
import { ProjectList } from '../components/ProjectList';
import { SiteFooter } from '../components/SiteFooter';
import { projects } from '../data/projects';
import './ProjectsPage.css';

export function ProjectsPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main" tabIndex={-1} className="projects-page">
        <ProjectList projects={projects} />
      </main>
      <SiteFooter />
      <DashNav current="projects" />
    </>
  );
}
