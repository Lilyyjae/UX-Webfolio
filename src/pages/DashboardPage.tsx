import { useEffect, useState } from 'react';
import { site } from '../config/site';
import { heroIntro } from '../config/heroIntro';
import { about, dashboardIntro } from '../data/journey';
import { CareerTimeline } from '../components/CareerTimeline';
import { ContactCard } from '../components/ContactCard';
import { DashNav } from '../components/DashNav';
import { EyeChart } from '../components/EyeChart/EyeChart';
import { Globe } from '../components/Globe/Globe';
import { HeroName } from '../components/HeroName';
import { BlobBot } from '../components/BlobBot';
import { ShowreelClip } from '../components/ShowreelClip';
import { TrailRecap } from '../components/TrailRecap';
import './DashboardPage.css';

/**
 * Homepage "Dashboard": a single-screen bento grid on desktop
 * (proportions follow the reference board), stacked on phones.
 */
export function DashboardPage() {
  // null = still typing; true/false = finished (typed / skipped).
  const [nameTyped, setNameTyped] = useState<boolean | null>(null);
  const [chartStart, setChartStart] = useState(false);

  useEffect(() => {
    if (nameTyped === null) return;
    const id = window.setTimeout(() => setChartStart(true), nameTyped ? heroIntro.chartDelayMs : 0);
    return () => clearTimeout(id);
  }, [nameTyped]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main" tabIndex={-1} className="board">
        <div className="board__cell board__contact">
          <ContactCard />
        </div>

        <div className="board__side">
        <header className="board__cell board__name">
          <HeroName
            id="hero-title"
            className="board__title"
            text={heroIntro.name}
            typeDurationMs={heroIntro.typeDurationMs}
            holdMs={heroIntro.holdMs}
            eraseDurationMs={heroIntro.eraseDurationMs}
            gapMs={heroIntro.gapMs}
            fontWaitMs={heroIntro.fontWaitMs}
            onDone={setNameTyped}
          />
          <p className="board__role">{site.role}</p>
          <p className="board__summary">{site.summary}</p>
        </header>
        {/* In the layout under the name card on desktop; floating below that. */}
        <DashNav current="dashboard" />
        </div>

        <div className="board__cell board__globe">
          <Globe />
        </div>

        <div className="board__cell board__chart">
          <EyeChart start={chartStart} compact />
        </div>

        <div className="board__cell board__scope">
          {/* Butterfly shot from the showreel (draft-1.mp4, 8.30–10.08s). */}
          <ShowreelClip src="/media/butterfly.mp4" focus="42% 36%" />
        </div>

        <section className="board__about" aria-labelledby="about-title">
          <div className="board__intro">
            <div className="board__robot">
              <BlobBot />
            </div>
            <div>
              <h2 id="about-title" className="board__about-title">
                {dashboardIntro.heading[0]} <br />
                {dashboardIntro.heading[1]}
              </h2>
            </div>
          </div>
          <CareerTimeline />
          <p className="board__tags">{about.disciplines.join(' / ')}</p>
        </section>

        <div className="board__photo">
          <TrailRecap />
        </div>
      </main>
    </>
  );
}
