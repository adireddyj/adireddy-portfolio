import { motion } from 'framer-motion'
import { projects } from '../data.js'
import Section, { fadeUp } from './Section.jsx'
import TiltCard from './TiltCard.jsx'
import Icon from './Icon.jsx'

export default function Projects() {
  return (
    <Section id="projects" index="04" eyebrow="Selected work" title={<>Things I’ve <span className="gradient-text">built</span>.</>}>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div key={p.title} className={p.featured ? 'project-featured' : ''} {...fadeUp(i * 0.08)}>
            <TiltCard accent={p.accent} className="project-card" max={6}>
              <div className="project-cover" style={{ '--accent': p.accent }}>
                <div className="project-cover-grid" />
                <span className="project-cover-icon"><Icon name={p.icon} size={44} stroke={1.5} /></span>
                {p.featured && <span className="badge mono">featured</span>}
              </div>
              <div className="project-body">
                <p className="project-tagline mono">{p.tagline}</p>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <ul className="chips">
                  {p.tags.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
                {p.link && (
                  <a className="project-link" href={p.link} target="_blank" rel="noreferrer">
                    View on GitHub <Icon name="external" size={16} />
                  </a>
                )}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
