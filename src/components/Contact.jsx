import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data.js'
import Section, { fadeUp } from './Section.jsx'
import Icon from './Icon.jsx'

const SignalOrb = lazy(() => import('./SignalOrb.jsx'))

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // No backend needed: opens the visitor's email app with the message pre-filled.
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const channels = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'linkedin', label: 'LinkedIn', value: 'adi-reddy-jakkireddy', href: profile.linkedin },
    { icon: 'github', label: 'GitHub', value: 'adireddyj', href: profile.github },
    ...(profile.showPhone ? [{ icon: 'phoneCall', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }] : []),
    { icon: 'pin', label: 'Based in', value: `${profile.location} · IST (UTC+5:30)` },
  ]

  return (
    <Section id="contact" index="06" eyebrow="Contact" title={<>Let’s build something <span className="gradient-text">great</span>.</>}>
      <div className="contact-grid">
        <motion.form className="contact-form" onSubmit={onSubmit} {...fadeUp(0)}>
          <p className="contact-lead">
            Open to remote full-time roles, contracts and freelance projects. Tell me about your idea — I usually reply within a day.
          </p>
          <label>
            <span>Your name</span>
            <input required value={form.name} onChange={update('name')} placeholder="Jane Doe" />
          </label>
          <label>
            <span>Your email</span>
            <input required type="email" value={form.email} onChange={update('email')} placeholder="jane@company.com" />
          </label>
          <label>
            <span>Message</span>
            <textarea required rows={5} value={form.message} onChange={update('message')} placeholder="Hi Adi, we’re hiring for…" />
          </label>
          <button type="submit" className="btn btn-primary">
            Send message <Icon name="arrow" size={18} />
          </button>
          {sent && <p className="form-note mono">✓ Your email app should open with the message ready to send.</p>}
        </motion.form>

        <motion.div className="contact-side" {...fadeUp(0.15)}>
          <div className="orb-wrap">
            <Suspense fallback={null}>
              <SignalOrb />
            </Suspense>
          </div>
          <ul className="channels">
            {channels.map((c) => (
              <li key={c.label}>
                <span className="channel-icon"><Icon name={c.icon} size={20} /></span>
                <div>
                  <span className="channel-label mono">{c.label}</span>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a>
                  ) : (
                    <span>{c.value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}
