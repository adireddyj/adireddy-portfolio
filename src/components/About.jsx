import { motion } from 'framer-motion'
import { about } from '../data.js'
import Section, { fadeUp } from './Section.jsx'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About me" title={<>Engineer who ships <span className="gradient-text">end to end</span>.</>}>
      <div className="about-grid">
        <div className="about-text">
          {about.paragraphs.map((p, i) => (
            <motion.p key={i} {...fadeUp(i * 0.1)}>{p}</motion.p>
          ))}
        </div>
        <div className="stats">
          {about.stats.map((s, i) => (
            <motion.div key={s.label} className="stat" {...fadeUp(0.1 + i * 0.08)}>
              <span className="stat-value gradient-text">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
