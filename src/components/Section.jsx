import { motion } from 'framer-motion'

export default function Section({ id, index, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`}>
      <motion.header
        className="section-head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-line" />
          {eyebrow}
        </p>
        <h2 className="section-title">{title}</h2>
      </motion.header>
      {children}
    </section>
  )
}

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})
