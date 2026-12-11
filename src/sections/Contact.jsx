// Contact (a short brief that opens a pre-filled email) and the footer.
// Nothing typed here leaves the page: the brief is handed to the visitor's own email app.
import { useId, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CONTACT, FOOTER, SITE } from '../content.js'
import { Anchor, ArrowOut, CheckIcon, CopyIcon, Logo, Reveal, WordsIn } from '../lib.jsx'

const YEAR = new Date().getFullYear()

function briefMail({ needs, brand, note }) {
  const lines = ['Hi PROMPTD,', '', "I'd like to book a 30-minute call."]
  if (brand.trim()) lines.push(`Brand: ${brand.trim()}`)
  if (needs.length) lines.push(`Looking for: ${needs.join(', ')}`)
  if (note.trim()) lines.push('', note.trim())
  const subject = encodeURIComponent('Book a call')
  const body = encodeURIComponent(lines.join('\r\n'))
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`
}

const COPY_LABEL = {
  idle: `Copy ${SITE.email}`,
  done: 'Address copied',
  failed: 'Copy blocked by the browser',
}

function Brief() {
  const id = useId()
  const timer = useRef(0)
  const [needs, setNeeds] = useState([])
  const [brand, setBrand] = useState('')
  const [note, setNote] = useState('')
  const [copy, setCopy] = useState('idle')
  const [opened, setOpened] = useState(false)

  const toggle = (need) => {
    setNeeds((list) => (list.includes(need) ? list.filter((item) => item !== need) : [...list, need]))
  }

  const copyEmail = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopy('done')
    } catch {
      // No clipboard access (old browser or denied permission): say so, the address stays selectable on the page.
      setCopy('failed')
    }
    timer.current = window.setTimeout(() => setCopy('idle'), 2800)
  }

  return (
    <div className="brief" role="group" aria-labelledby={`${id}-title`}>
      <p className="brief-title" id={`${id}-title`}>
        Start with a few lines
      </p>

      <div className="field">
        <p className="field-label" id={`${id}-needs`}>
          What do you need?
        </p>
        <div className="chips" role="group" aria-labelledby={`${id}-needs`}>
          {CONTACT.needs.map((need) => (
            <button
              key={need}
              type="button"
              className="chip"
              aria-pressed={needs.includes(need)}
              onClick={() => toggle(need)}
            >
              {need}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${id}-brand`}>
          Your brand or website
        </label>
        <input
          id={`${id}-brand`}
          type="text"
          autoComplete="organization"
          placeholder="brand.com"
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor={`${id}-note`}>
          Anything we should know <span>Optional</span>
        </label>
        <textarea
          id={`${id}-note`}
          rows={3}
          placeholder="A launch date, a product, a link to something you like."
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      <div className="brief-actions">
        <a className="btn btn-primary" href={briefMail({ needs, brand, note })} onClick={() => setOpened(true)}>
          Continue in email
          <ArrowOut />
        </a>
        <button type="button" className="btn btn-ghost" onClick={copyEmail}>
          {copy === 'done' ? <CheckIcon /> : <CopyIcon />}
          {COPY_LABEL[copy]}
        </button>
      </div>

      <p className="brief-note" role="status" aria-live="polite">
        {opened
          ? `Your email app should now be open with the brief filled in. Nothing happened? Write to ${SITE.email}.`
          : 'Opens your email app with the brief filled in. Nothing is sent from this page.'}
      </p>
    </div>
  )
}

export function Contact() {
  return (
    <section className="sec contact" id="contact" tabIndex={-1}>
      <div className="contact-in wrap">
        <div className="contact-copy">
          <p className="label">{CONTACT.label}</p>
          <WordsIn className="contact-title" lines={CONTACT.title} />
          <Reveal delay={0.1}>
            <p className="contact-text">{CONTACT.text}</p>
          </Reveal>
          <Reveal className="contact-direct" delay={0.18}>
            <a className="contact-mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="contact-link" href={SITE.instagram} target="_blank" rel="noreferrer">
              Instagram
              <ArrowOut />
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <Brief />
        </Reveal>
      </div>
    </section>
  )
}

export function Footer({ inert }) {
  const ref = useRef(null)
  const id = useId()
  const reduced = useReducedMotion()
  // The wordmark rises into place as the footer comes into view.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['46%', '0%'])

  return (
    <footer className="foot" ref={ref} inert={inert}>
      <div className="foot-top wrap">
        <div className="foot-brand">
          <Anchor to="top" className="brand" aria-label="PROMPTD, back to top">
            <Logo />
            <span>PROMPTD</span>
          </Anchor>
          <p>{FOOTER.tagline}</p>
        </div>
        <nav className="foot-nav" aria-label="Footer">
          {FOOTER.links.map((link) => (
            <Anchor key={link.id} to={link.id}>
              {link.label}
            </Anchor>
          ))}
        </nav>
        <div className="foot-social">
          <a href={SITE.instagram} target="_blank" rel="noreferrer">
            Instagram
            <ArrowOut />
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <ArrowOut />
          </a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
      {/* Drawn as SVG text with a set length, so the word spans the content width exactly in any font. */}
      <div className="foot-mark wrap" aria-hidden="true">
        <motion.div style={reduced ? undefined : { y }}>
          <svg viewBox="0 0 1000 168" focusable="false">
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f5f5f7" stopOpacity="0.16" />
                <stop offset="1" stopColor="#f5f5f7" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <text x="0" y="164" textLength="1000" lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`}>
              PROMPTD
            </text>
          </svg>
        </motion.div>
      </div>
      <div className="foot-base wrap">
        <p>
          © {YEAR} {SITE.legal} · {SITE.city}
        </p>
        <Anchor to="top">Back to top</Anchor>
      </div>
    </footer>
  )
}
