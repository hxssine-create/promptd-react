// Case studies (cards that stack while you scroll) and the stills rail (pinned horizontal scroll).
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { CASES, IMG, STILLS, WORK } from '../content.js'
import { EASE, hold, useMedia, usePinned, usePlayback } from '../core.js'
import { Anchor, Arrow, ArrowLeft, SecHead, WordsIn } from '../lib.jsx'
import { Img, PlayToggle, Reel } from '../media.jsx'

const two = (n) => String(n).padStart(2, '0')

function CaseMedia({ media, playing }) {
  // On wide screens the reel is shown large enough to need the full-size file.
  const wide = useMedia('(min-width: 1024px)')
  if (media.type === 'reel') {
    return (
      <div className="case-media is-reel">
        <div className="case-reel">
          <Reel id={media.reel} play={playing} small={!wide} label="Animated spot, playing without sound" />
        </div>
        <div className="case-still">
          <Img name={media.img} sizes="(min-width: 1024px) 26vw, 50vw" />
        </div>
      </div>
    )
  }
  if (media.type === 'screen') {
    return (
      <div className="case-media is-screen">
        <div className="case-window">
          <div className="window-bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <Img name={media.main} sizes="(min-width: 1024px) 62vw, 120vw" />
        </div>
        <div className="case-inset">
          <Img name={media.inset} sizes="(min-width: 1024px) 14vw, 30vw" />
        </div>
      </div>
    )
  }
  return (
    <div className="case-media is-bento">
      <div className="bento-main">
        <Img name={media.main} sizes="(min-width: 1024px) 56vw, 100vw" />
      </div>
      {media.subs.map((name) => (
        <div className="bento-sub" key={name}>
          <Img name={name} sizes="(min-width: 1024px) 28vw, 50vw" />
        </div>
      ))}
    </div>
  )
}

function CaseCard({ item, index, total, progress, pinned }) {
  const [playing, toggle] = usePlayback()
  const last = index === total - 1
  const step = 1 / (total - 1)
  const from = index * step
  // Once the next card slides over this one, it sinks back: a little smaller, a little darker.
  const scale = useTransform(progress, [last ? 0 : from, 1], [1, 1 - (total - 1 - index) * 0.035])
  const shade = useTransform(progress, ...hold(from + step * 0.35, Math.min(1, from + step), 0, 0.7))
  const stacked = pinned && !last

  return (
    <div className="case" style={{ '--i': index }}>
      <motion.article
        className="case-card"
        style={stacked ? { scale } : undefined}
        initial={pinned ? false : { opacity: 0, y: 32 }}
        whileInView={pinned ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="case-body">
          <p className="case-kicker">
            <span>{two(index + 1)}</span>
            {item.tag}
          </p>
          <div className="case-main">
            <h3 className="case-title">
              {item.title[0]} <br />
              {item.title[1]}
            </h3>
            <p className="case-text">{item.text}</p>
          </div>
          <dl className="results">
            {item.results.map((result) => (
              <div key={result.l}>
                <dt>{result.l}</dt>
                <dd>{result.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <CaseMedia media={item.media} playing={playing} />
        {item.media.type === 'reel' && <PlayToggle className="case-toggle" playing={playing} onToggle={toggle} />}
        {stacked && <motion.div className="case-shade" style={{ opacity: shade }} aria-hidden="true" />}
      </motion.article>
    </div>
  )
}

export function Cases() {
  const stack = useRef(null)
  const pinned = usePinned()
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] })
  return (
    <section className="sec cases" id="work" tabIndex={-1}>
      <SecHead label={WORK.label} title={WORK.title} intro={WORK.intro} />
      <div className={pinned ? 'stack wrap is-pinned' : 'stack wrap'} ref={stack}>
        {CASES.map((item, index) => (
          <CaseCard
            key={item.id}
            item={item}
            index={index}
            total={CASES.length}
            progress={scrollYProgress}
            pinned={pinned}
          />
        ))}
      </div>
    </section>
  )
}

export function Stills() {
  const section = useRef(null)
  const track = useRef(null)
  const pinned = usePinned()
  const [travel, setTravel] = useState(0)
  const [current, setCurrent] = useState(1)
  const count = STILLS.items.length
  const bar = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (value) => (pinned ? -value * travel : 0))

  // How far the track has to slide to show its last panel.
  useEffect(() => {
    const el = track.current
    if (!pinned || !el) return undefined
    const measure = () => setTravel(Math.max(0, el.scrollWidth - window.innerWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const report = (value) => {
    bar.set(value)
    setCurrent(Math.min(count, 1 + Math.floor(value * count)))
  }

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (pinned) report(value)
  })

  const onScroll = (event) => {
    const el = event.currentTarget
    const max = el.scrollWidth - el.clientWidth
    report(max > 0 ? el.scrollLeft / max : 0)
  }

  const step = (direction) => {
    const el = track.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.82, behavior: 'smooth' })
  }

  return (
    <section
      className={pinned ? 'rail is-pinned' : 'rail'}
      id="visuals"
      ref={section}
      tabIndex={-1}
      style={pinned ? { height: `calc(100svh + ${Math.round(travel * 0.62)}px)` } : undefined}
    >
      <div className="rail-pin">
        <div className="rail-head wrap">
          <div>
            <p className="label">{STILLS.label}</p>
            <WordsIn className="rail-title" lines={STILLS.title} />
          </div>
          <div className="rail-meta">
            <p>
              {STILLS.intro} {pinned ? STILLS.hintPinned : STILLS.hintFree}
            </p>
            <div className="rail-tools">
              <p className="rail-count" aria-hidden="true">
                <b>{two(current)}</b> / {count}
              </p>
              {!pinned && (
                <div className="rail-arrows">
                  <button type="button" aria-label="Previous visuals" onClick={() => step(-1)}>
                    <ArrowLeft />
                  </button>
                  <button type="button" aria-label="Next visuals" onClick={() => step(1)}>
                    <Arrow />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <motion.div
          className="rail-track"
          ref={track}
          style={{ x }}
          onScroll={pinned ? undefined : onScroll}
          tabIndex={pinned ? undefined : 0}
          role="group"
          aria-label="Client visuals"
        >
          {STILLS.items.map((item, i) => {
            const [width, height] = IMG[item.img]
            return (
              <figure className="panel" key={item.img}>
                <div className="panel-img">
                  <Img
                    name={item.img}
                    style={{ objectPosition: item.pos }}
                    sizes={`(min-width: 1024px) ${Math.round((58 * width) / height)}vh, 78vw`}
                  />
                </div>
                <figcaption>
                  <span className="panel-n">{two(i + 1)}</span>
                  <span className="panel-tag">{item.tag}</span>
                  <span className="panel-cap">{item.cap}</span>
                </figcaption>
              </figure>
            )
          })}
          <div className="panel panel-end">
            <p className="panel-end-title">
              {STILLS.end.title[0]} <br />
              {STILLS.end.title[1]}
            </p>
            <Anchor to="contact" className="btn btn-primary">
              {STILLS.end.cta}
              <Arrow />
            </Anchor>
          </div>
        </motion.div>

        <div className="rail-bar wrap" aria-hidden="true">
          <span>
            <motion.i style={{ scaleX: bar }} />
          </span>
        </div>
      </div>
    </section>
  )
}
