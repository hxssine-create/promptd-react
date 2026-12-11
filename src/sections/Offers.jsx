// Services: three offers. With room and motion the section pins and the visual follows the active offer.
// Otherwise the same markup lays out as three plain cards.
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { OFFERS, SERVICES } from '../content.js'
import { scrollToY, usePinned, usePlayback } from '../core.js'
import { Anchor, Arrow, SecHead } from '../lib.jsx'
import { Img, PlayToggle, Reel, ReelPoster } from '../media.jsx'

// Scroll distance given to each offer while pinned, in viewport heights.
const SPAN = 0.6

function Visual({ visual, play, playing, onToggle }) {
  if (visual.type === 'mosaic') {
    return (
      <div className="ov ov-mosaic">
        {visual.items.map((name) => (
          <Img key={name} name={name} decorative sizes="(min-width: 1024px) 18vw, 44vw" />
        ))}
      </div>
    )
  }
  if (visual.type === 'reels') {
    const [left, centre, right] = visual.items
    return (
      <div className="ov ov-reels">
        <ReelPoster id={left} />
        <Reel id={centre} play={play} small />
        <ReelPoster id={right} />
        <PlayToggle className="ov-toggle" playing={playing} onToggle={onToggle} />
      </div>
    )
  }
  // The app we built, and under it the kind of content it puts out.
  return (
    <div className="ov ov-screen">
      <div className="ov-window">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <Img name={visual.item} decorative sizes="(min-width: 1024px) 44vw, 92vw" />
      </div>
      <div className="ov-photo">
        <Img name={visual.photo} decorative sizes="(min-width: 1024px) 44vw, 92vw" />
      </div>
    </div>
  )
}

function Offer({ offer, index, total, on, pinned, progress, playing, onToggle, onSelect }) {
  const fill = useTransform(progress, [index / total, (index + 1) / total], [0, 1])
  const title = (
    <>
      <span className="offer-n">{offer.n}</span>
      <span className="offer-name">{offer.name}</span>
    </>
  )
  return (
    <li className={on ? 'offer is-on' : 'offer'}>
      <div className={`offer-visual is-${offer.visual.type}`}>
        <Visual visual={offer.visual} play={playing && on} playing={playing} onToggle={onToggle} />
      </div>
      <div className="offer-copy">
        <h3 className="offer-head">
          {pinned ? (
            <button type="button" onClick={() => onSelect(index)} aria-expanded={on}>
              {title}
            </button>
          ) : (
            <span>{title}</span>
          )}
        </h3>
        <div className="offer-more">
          <div>
            <p className="offer-line">{offer.line}</p>
            <ul className="offer-points">
              {offer.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
        {pinned && <motion.i className="offer-fill" style={{ scaleX: fill }} aria-hidden="true" />}
      </div>
    </li>
  )
}

export function Offers() {
  const stage = useRef(null)
  const pinned = usePinned()
  const [active, setActive] = useState(0)
  const [playing, toggle] = usePlayback()
  const total = OFFERS.length
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setActive(Math.min(total - 1, Math.floor(value * total)))
  })

  // Jump to the middle of an offer's stretch of scroll.
  const select = (index) => {
    const el = stage.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    scrollToY(top + span * ((index + 0.5) / total))
  }

  return (
    <section className="sec services" id="services" tabIndex={-1}>
      <SecHead label={SERVICES.label} title={SERVICES.title} intro={SERVICES.intro} />
      <div
        className={pinned ? 'offers is-pinned' : 'offers'}
        ref={stage}
        style={pinned ? { height: `${(1 + total * SPAN) * 100}svh` } : undefined}
      >
        <div className="offers-pin wrap">
          <div className="offers-col">
            <ol className="offer-list">
              {OFFERS.map((offer, index) => (
                <Offer
                  key={offer.n}
                  offer={offer}
                  index={index}
                  total={total}
                  on={!pinned || active === index}
                  pinned={pinned}
                  progress={scrollYProgress}
                  playing={playing}
                  onToggle={toggle}
                  onSelect={select}
                />
              ))}
            </ol>
            <Anchor to="contact" className="btn btn-primary offers-cta">
              {SERVICES.cta}
              <Arrow />
            </Anchor>
          </div>
        </div>
      </div>
    </section>
  )
}
