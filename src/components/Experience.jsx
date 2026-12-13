import { motion } from 'framer-motion'
import { experience } from '../data.js'
import Section from './Section.jsx'

export default function Experience() {
  return (
    <Section id="experience" index="03" eyebrow="Career" title={<>Where I’ve <span className="gradient-text">made impact</span>.</>}>
      <ol className="timeline">
        {experience.map((job, i) => (
          <motion.li
            key={job.company}
            className="timeline-item"
            style={{ '--accent': job.color }}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="timeline-node" aria-hidden="true">
              {job.company.slice(0, 2).toUpperCase()}
            </span>
            <div className="timeline-card">
              <div className="timeline-top">
                <div>
                  <h3>{job.role}</h3>
                  <p className="timeline-company">{job.company} · {job.location}</p>
                </div>
                <span className="timeline-period mono">{job.period}</span>
              </div>
              <ul className="timeline-points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul className="chips">
                {job.tags.map((t) => (
                  <li key={t} className="chip chip-accent">{t}</li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
