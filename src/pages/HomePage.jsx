
import { Link } from 'react-router-dom'
import { site } from '../data/site.js'
import { projects } from '../data/projects.js'
import SectionHeading from '../components/SectionHeading.jsx'
import Terminal from '../components/Terminal.jsx'
import TechnologyMarquee from '../components/TechnologyMarquee.jsx'
import ParticlesBackground from '../components/ParticlesBackground.jsx'
import WorkSection from '../components/WorkSection.jsx'

export default function HomePage() {
  const featuredProjects = projects.slice(0, 6)

  return (
    <div className="wrap page-content">
      <ParticlesBackground />
      <section className="hero-layout">
        
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> PERSONAL PORTFOLIO
            <span className="eyebrow-line" />
          </p>

          <p className="hero-kicker">HELLO, WORLD. I'M</p>
          <h1>{site.name}<span className="accent">.</span></h1>
          <h2>{site.role}</h2>
          <p className="hero-intro">{site.intro}</p>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href={site.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <span className='middle-dot'>·</span>
            <a
              className="button button-quiet"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <Terminal />
      </section>

      <TechnologyMarquee />

      {/* Featured Personal Projects */}
      <section className="featured-projects-section">
        <div className="featured-projects-heading">
          <SectionHeading
            eyebrow="PERSONAL PROJECTS"
            title="Things I've built."
          />
        </div>

        {featuredProjects.length > 0 ? (
          <div className="featured-project-grid">
            {featuredProjects.map((project, index) => (
              <a
                className="featured-project-card"
                key={`${project.name}-${index}`}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub`}
              >
                <div className="featured-project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={
                        project.imageAlt ||
                        `${project.name} project preview`
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="featured-project-placeholder">
                      <span className="placeholder-symbol">&lt;/&gt;</span>
                      <span>PROJECT PREVIEW / PENDING</span>
                    </div>
                  )}

                  <span className="featured-project-number">
                    PROJECT / {String(index + 1).padStart(2, '0')}
                  </span>

                  {project.category && (
                    <span className="featured-project-category">
                      {project.category}
                    </span>
                  )}
                </div>

                <div className="featured-project-body">
                  <div className="featured-project-title">
                    <h3>{project.name}</h3>
                    <span aria-hidden="true">↗</span>
                  </div>

                  <p className="featured-project-description">
                    {project.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Projects will appear here soon.
          </p>
        )}
      </section>

      <WorkSection />
    </div>
  )
}
