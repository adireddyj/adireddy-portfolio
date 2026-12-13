import { motion } from 'framer-motion'
import { education, languages } from '../data.js'
import Section, { fadeUp } from './Section.jsx'
import Icon from './Icon.jsx'

export default function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title={<>Foundations & <span className="gradient-text">languages</span>.</>}>
      <div className="edu-grid">
        {education.map((e, i) => (
          <motion.div key={e.degree} className="edu-card" {...fadeUp(i * 0.08)}>
            <span className="edu-icon"><Icon name="grad" size={22} /></span>
            <div>
              <h3>{e.degree}</h3>
              <p>{e.school}</p>
            </div>
            <span className="edu-year mono">{e.year}</span>
          </motion.div>
        ))}
      </div>
      <motion.p className="languages" {...fadeUp(0.2)}>
        <span className="mono">speaks:</span>
        {languages.map((l) => (
          <span key={l} className="chip">{l}</span>
        ))}
      </motion.p>
    </Section>
  )
}
