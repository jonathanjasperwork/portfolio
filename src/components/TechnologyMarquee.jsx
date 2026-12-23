import { technologies } from '../data/technologies.js'

const marks = {
  JavaScript: 'JS', TypeScript: 'TS', Python: 'Py', Java: 'J', 'C#': 'C#',
  React: 'Re', 'Node.js': 'N', HTML: '5', CSS: '3', SQL: 'DB', Git: 'Git', Docker: '▣',
}

function TechnologyTrack({ label }) {
  return (
    <div className="technology-track" aria-hidden="true">
      {technologies.map((technology) => (
        <span className="technology-item" key={`${label}-${technology}`}>
          <span className="technology-mark">{marks[technology] ?? technology.slice(0, 2)}</span>
          <span>{technology}</span>
          <span className="technology-separator" />
        </span>
      ))}
    </div>
  )
}

export default function TechnologyMarquee() {
  return (
    <section className="technology-section" aria-label="Technologies and tools">
      <div className="technology-heading wrap">
        <span className="eyebrow"><span className="status-dot" /> MY TOOLKIT</span>
        <span className="technology-caption">LANGUAGES / FRAMEWORKS / TOOLS</span>
      </div>
      <div className="technology-marquee" role="group" aria-label={`Technologies: ${technologies.join(', ')}`}>
        <div className="technology-marquee-track">
          <TechnologyTrack label="primary" />
          <TechnologyTrack label="duplicate" />
        </div>
      </div>
      {/* <p className="technology-hint wrap">A constantly evolving toolkit <span>—</span> hover or focus to pause.</p> */}
    </section>
  )
}
