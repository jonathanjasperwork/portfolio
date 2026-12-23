import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { experience } from '../data/experience'

function ExperienceEntry({ item, index }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = `experience-details-${index}`

  return (
    <motion.article
      className="work-entry"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
    >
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

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={detailsId}
              className="work-entry-details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  )
}

export default function WorkSection() {
  return (
    <section className="work-section" aria-labelledby="work-section-title">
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
