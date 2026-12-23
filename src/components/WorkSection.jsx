import { useEffect, useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import { experience } from '../data/experience'

function ExperienceEntry({ item, index }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = `experience-details-${index}`

  return (
    <article className="work-entry">
      <div className="work-entry-date">
        <span>{item.period}</span>
        <span className="work-entry-location">{item.location}</span>
      </div>

      <div className="work-entry-content">
        <div className="work-entry-heading">
          <div>
            <h3>{item.role}</h3>
            <p className="work-entry-company">{item.company}</p>
          </div>
          <span className="work-entry-index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="work-entry-summary">{item.summary}</p>

        <button
          className="work-entry-toggle"
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls={detailsId}
        >
          <span>{expanded ? 'HIDE CONTRIBUTIONS' : 'VIEW CONTRIBUTIONS'}</span>
          <span className={`work-entry-toggle-icon${expanded ? ' is-open' : ''}`} aria-hidden="true">
            +
          </span>
        </button>

        <div
          id={detailsId}
          className={`work-entry-details${expanded ? ' is-open' : ''}`}
          aria-hidden={!expanded}
          inert={!expanded}
        >
          <div className="work-entry-details-inner">
            <p className="work-entry-detail-label">SELECTED CONTRIBUTIONS</p>
            <ul>
              {item.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>

            <p className="work-entry-detail-label">TOOLS & TECHNOLOGIES</p>
            <div className="work-entry-tags">
              {item.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function WorkSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    section.classList.add('has-reveal')
    const entries = section.querySelectorAll('.work-entry')

    // Reveal each entry once. No React state updates are needed while scrolling.
    if (!('IntersectionObserver' in window)) {
      entries.forEach((entry) => entry.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((observations) => {
      observations.forEach((observation) => {
        if (!observation.isIntersecting) return
        observation.target.classList.add('is-visible')
        observer.unobserve(observation.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })

    entries.forEach((entry) => observer.observe(entry))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="work-section" aria-labelledby="work-section-title">
      <div className="work-section-heading">
        <SectionHeading
          eyebrow="PROFESSIONAL EXPERIENCE"
          title="The journey so far."
          titleId="work-section-title"
          description="A selection of roles, contributions, and the problems I've had the opportunity to work on."
        />
      </div>

      <div className="work-entries">
        {experience.map((item, index) => (
          <ExperienceEntry key={`${item.company}-${item.role}-${item.period}`} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}
