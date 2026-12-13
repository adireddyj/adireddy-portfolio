import { motion } from 'framer-motion'
import { skillGroups } from '../data.js'
import Section, { fadeUp } from './Section.jsx'
import TiltCard from './TiltCard.jsx'
import Icon from './Icon.jsx'

export default function Skills() {
  return (
    <Section id="skills" index="02" eyebrow="Toolbox" title={<>The stack I <span className="gradient-text">build with</span>.</>}>
      <div className="skills-grid">
        {skillGroups.map((g, i) => (
          <motion.div key={g.title} {...fadeUp(i * 0.07)}>
            <TiltCard accent={g.color} className="skill-card">
              <div className="skill-icon" style={{ color: g.color }}>
                <Icon name={g.icon} size={26} />
              </div>
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.items.map((item) => (
                  <li key={item} className="chip">{item}</li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        ))}
      </div>
      <TechMarquee />
    </Section>
  )
}

function TechMarquee() {
  const items = skillGroups.flatMap((g) => g.items.slice(0, 4))
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track mono">
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t} <em>✦</em></span>
        ))}
      </div>
    </div>
  )
}
