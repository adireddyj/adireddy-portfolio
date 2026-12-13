import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { orbitTech, profile } from '../data.js'
import { useTypewriter } from '../hooks.js'
import Icon from './Icon.jsx'

const AvatarCanvas = lazy(() => import('./AvatarCanvas.jsx'))

export default function Hero() {
  const role = useTypewriter(profile.roles)

  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <motion.p
          className="hero-status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="pulse-dot" /> {profile.available}
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Hi, I’m <span className="gradient-text">{profile.shortName}</span>
          <span className="wave" role="img" aria-label="waving hand">👋</span>
        </motion.h1>

        <motion.p
          className="hero-role mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <span className="prompt">&gt;</span> {role}
          <span className="caret" />
        </motion.p>

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {profile.intro}
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <a href="#projects" className="btn btn-primary">
            See my work <Icon name="arrow" size={18} />
          </a>
          <a href={profile.resume} className="btn btn-ghost" target="_blank" rel="noreferrer">
            <Icon name="download" size={18} /> Download resume
          </a>
        </motion.div>

        <motion.ul
          className="hero-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <li><strong>8+</strong> years</li>
          <li><Icon name="pin" size={16} /> {profile.location}</li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={18} /></a>
          </li>
        </motion.ul>
      </div>

      <motion.div
        className="hero-stage"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <div className="stage-disc" aria-hidden="true">
          <span className="stage-ring" />
        </div>
        <div className="stage-canvas">
          <Suspense fallback={<div className="stage-loading mono">loading avatar…</div>}>
            <AvatarCanvas />
          </Suspense>
        </div>
        {orbitTech.slice(0, 6).map((t, i) => (
          <span
            key={t.label}
            className={`float-chip mono chip-pos-${i}`}
            style={{ '--c': t.color, animationDelay: `${i * -0.9}s` }}
          >
            <i /> {t.label}
          </span>
        ))}
      </motion.div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to about">
        <span className="scroll-cue-dot" />
      </a>
    </section>
  )
}
