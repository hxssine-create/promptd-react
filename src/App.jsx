// App shell: smooth scroll, navigation, and the page sections in order.
import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { NAV, SITE } from './content.js'
import { EASE, scroller, scrollToId } from './core.js'
import { Anchor, Logo } from './lib.jsx'
import { Clients, Hero } from './sections/Hero.jsx'
import { Cases, Stills } from './sections/Work.jsx'
import { Offers } from './sections/Offers.jsx'
import { Film } from './sections/Film.jsx'
import { Process, Studio } from './sections/Studio.jsx'
import { Contact, Footer } from './sections/Contact.jsx'

// Which nav item lights up while a given section crosses the middle of the screen.
const SECTION_NAV = { work: 'work', services: 'services', visuals: 'work', film: 'work', process: 'process' }
const WATCHED = ['top', 'work', 'services', 'visuals', 'film', 'process', 'about', 'contact']
const MENU = [...NAV, { id: 'contact', label: 'Contact' }]

function useActiveSection() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(SECTION_NAV[entry.target.id] ?? null)
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const id of WATCHED) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

function Nav({ open, setOpen }) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const active = useActiveSection()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    if (Math.abs(y - previous) < 2) return
    setHidden(y > window.innerHeight * 0.8 && y > previous)
  })

  const state = ['nav', scrolled && 'is-scrolled', hidden && !open && 'is-hidden', open && 'is-open']
  return (
    <header className={state.filter(Boolean).join(' ')}>
      <div className="nav-in wrap">
        <Anchor to="top" className="brand" aria-label="PROMPTD, back to top" onNavigate={() => setOpen(false)}>
          <Logo />
          <span>PROMPTD</span>
        </Anchor>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((link) => (
            <Anchor
              key={link.id}
              to={link.id}
              className={active === link.id ? 'is-active' : undefined}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </Anchor>
          ))}
        </nav>
        <Anchor to="contact" className="btn btn-primary btn-sm nav-cta">
          Book a call
        </Anchor>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  )
}

function Menu({ close }) {
  return (
    <motion.div
      className="menu"
      id="menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="menu-links" aria-label="Menu">
        {MENU.map((link, i) => (
          <motion.div
            key={link.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.06 + i * 0.05 }}
          >
            <Anchor to={link.id} onNavigate={close}>
              <span>{link.label}</span>
              <small>{String(i + 1).padStart(2, '0')}</small>
            </Anchor>
          </motion.div>
        ))}
      </nav>
      <div className="menu-foot">
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <span>Dubai · Europe</span>
      </div>
    </motion.div>
  )
}

export default function App() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  // Smooth scroll, unless the visitor asked for reduced motion.
  useEffect(() => {
    if (reduced) return undefined
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    })
    scroller.lenis = lenis
    window.lenis = lenis
    return () => {
      lenis.destroy()
      scroller.lenis = null
      delete window.lenis
    }
  }, [reduced])

  // Honour a hash in the URL once the sections exist.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return undefined
    const frame = requestAnimationFrame(() => scrollToId(id, { immediate: true }))
    return () => cancelAnimationFrame(frame)
  }, [])

  // While the mobile menu is open: lock the page, close on Escape, and close if the window grows
  // past the width where the menu button exists.
  useEffect(() => {
    if (!open) return undefined
    const wide = window.matchMedia('(min-width: 761px)')
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onWide = () => {
      if (wide.matches) setOpen(false)
    }
    scroller.lenis?.stop()
    document.documentElement.classList.add('is-locked')
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      scroller.lenis?.start()
      document.documentElement.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      // Focus was inside the menu that is going away: hand it back to the button that opened it.
      if (document.getElementById('menu')?.contains(document.activeElement)) {
        document.querySelector('.burger')?.focus()
      }
    }
  }, [open])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main" inert={open}>
        Skip to content
      </a>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <Nav open={open} setOpen={setOpen} />
      <AnimatePresence>{open && <Menu key="menu" close={() => setOpen(false)} />}</AnimatePresence>
      <main id="main" inert={open}>
        <Hero />
        <Clients />
        <Cases />
        <Offers />
        <Stills />
        <Film />
        <Process />
        <Studio />
        <Contact />
      </main>
      <Footer inert={open} />
    </MotionConfig>
  )
}
