// Hero (copy and a wall of client work) and the clients strip.
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { CLIENTS, HERO, WALL, WALL_SIZES } from '../content.js'
import { EASE, usePlayback } from '../core.js'
import { Anchor, Arrow, WordsIn } from '../lib.jsx'
import { Img, PlayToggle, Reel } from '../media.jsx'

// Entrances start from a hair above zero opacity rather than zero: the browser then counts the
// element as painted from the first frame, not from the end of its fade (largest contentful paint).
const FAINT = 0.01

const rise = (delay) => ({
  initial: { opacity: FAINT, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
})

function Tile({ tile, play, eager }) {
  return (
    <div className="tile">
      {tile.reel ? (
        <Reel id={tile.reel} play={play} eager={eager} small />
      ) : (
        <Img name={tile.img} decorative eager={eager} sizes={WALL_SIZES} />
      )}
      <span className="tile-cap">{tile.c}</span>
    </div>
  )
}

export function Hero() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [playing, toggle] = usePlayback()
  // --p goes from 0 to 1 while the hero scrolls away. The wall flattens and its columns drift (see sections.css).
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  return (
    <header className="hero" id="top" ref={ref} tabIndex={-1}>
      <div className="hero-copy wrap">
        <motion.p className="eyebrow" {...rise(0.05)}>
          <i aria-hidden="true" />
          {HERO.eyebrow}
        </motion.p>
        <WordsIn as="h1" className="hero-title" lines={HERO.title} dim={2} now delay={0.1} />
        <motion.p className="hero-sub" {...rise(0.38)}>
          {HERO.sub}
        </motion.p>
        <motion.div className="hero-cta" {...rise(0.48)}>
          <Anchor to="contact" className="btn btn-primary">
            {HERO.primary}
            <Arrow />
          </Anchor>
          <Anchor to="work" className="btn btn-ghost">
            {HERO.secondary}
          </Anchor>
        </motion.div>
      </div>

      <motion.div className="hero-wall" style={{ '--p': reduced ? 0 : scrollYProgress }} aria-hidden="true">
        <div className="wall-plane">
          {WALL.map((column, c) => (
            <div className={`wall-col wall-col-${c}`} key={c}>
              {column.map((tile, t) => (
                <motion.div
                  key={tile.reel ?? tile.img}
                  initial={{ opacity: FAINT, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.08 + c * 0.09 + t * 0.05 }}
                >
                  <Tile tile={tile} play={playing} eager={t === 1} />
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>

      <PlayToggle className="hero-toggle" playing={playing} onToggle={toggle} />
    </header>
  )
}

export function Clients() {
  return (
    <section className="clients" aria-label="Clients">
      <div className="clients-in wrap">
        <p className="clients-label">Trusted by</p>
        <ul>
          {CLIENTS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
