// Scroll-driven brand film: a frame sequence drawn on a canvas while the section is pinned.
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { FILM } from '../content.js'
import { hold, useMedia } from '../core.js'

const PARALLEL = 6

// Loads the frames only once the section is near the viewport, then draws the one matching the scroll.
function useSequence({ canvas, host, progress, enabled, step }) {
  useEffect(() => {
    const cv = canvas.current
    const section = host.current
    if (!enabled || !cv || !section) return undefined

    const ctx = cv.getContext('2d')
    const ids = []
    for (let i = 1; i <= FILM.frames; i += step) ids.push(i)
    const frames = new Array(ids.length).fill(null)
    let alive = true
    let started = false
    let drawn = null

    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(cv.clientWidth * ratio)
      const height = Math.round(cv.clientHeight * ratio)
      if (cv.width !== width || cv.height !== height) {
        cv.width = width
        cv.height = height
        drawn = null
      }
    }

    const nearest = (index) => {
      for (let distance = 0; distance < frames.length; distance += 1) {
        if (frames[index - distance]) return frames[index - distance]
        if (frames[index + distance]) return frames[index + distance]
      }
      return null
    }

    const render = () => {
      fit()
      const image = nearest(Math.round(progress.get() * (ids.length - 1)))
      if (!image || image === drawn) return
      const scale = Math.max(cv.width / image.naturalWidth, cv.height / image.naturalHeight)
      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale
      ctx.drawImage(image, (cv.width - width) / 2, (cv.height - height) / 2, width, height)
      drawn = image
    }

    const load = (index) =>
      new Promise((resolve) => {
        const image = new Image()
        image.decoding = 'async'
        image.onload = () => {
          if (alive) {
            frames[index] = image
            render()
          }
          resolve()
        }
        // A missing frame is skipped: the nearest loaded one is drawn in its place.
        image.onerror = () => resolve()
        image.src = FILM.src(ids[index])
      })

    const start = () => {
      if (started) return
      started = true
      // Coarse pass first so a fast scroll always finds a nearby frame, then fill the gaps.
      const order = []
      const queued = new Set()
      for (const gap of [16, 8, 4, 2, 1]) {
        for (let index = 0; index < ids.length; index += gap) {
          if (!queued.has(index)) {
            queued.add(index)
            order.push(index)
          }
        }
      }
      let next = 0
      const worker = async () => {
        while (alive && next < order.length) {
          const index = order[next]
          next += 1
          await load(index)
        }
      }
      for (let i = 0; i < PARALLEL; i += 1) worker()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
      },
      { rootMargin: '150% 0px' },
    )
    observer.observe(section)
    const stop = progress.on('change', render)
    window.addEventListener('resize', render)
    return () => {
      alive = false
      observer.disconnect()
      stop()
      window.removeEventListener('resize', render)
    }
  }, [canvas, host, progress, enabled, step])
}

function Copy() {
  return (
    <>
      <h2 className="film-title">
        {FILM.title[0]} <br />
        {FILM.title[1]}
      </h2>
      <p className="film-text">{FILM.text}</p>
    </>
  )
}

export function Film() {
  const host = useRef(null)
  const canvas = useRef(null)
  const reduced = useReducedMotion()
  const small = useMedia('(max-width: 720px)')
  const { scrollYProgress } = useScroll({ target: host, offset: ['start start', 'end end'] })
  useSequence({ canvas, host, progress: scrollYProgress, enabled: !reduced, step: small ? 2 : 1 })

  // The two captions never share the screen: the hook leaves before the statement arrives.
  const hookOpacity = useTransform(scrollYProgress, ...hold(0.2, 0.32, 1, 0))
  const hookY = useTransform(scrollYProgress, ...hold(0.2, 0.32, 0, -28))
  const copyOpacity = useTransform(scrollYProgress, ...hold(0.5, 0.64, 0, 1))
  const copyY = useTransform(scrollYProgress, ...hold(0.5, 0.64, 32, 0))

  if (reduced) {
    return (
      <section className="film is-static" id="film" ref={host} tabIndex={-1}>
        <img
          className="film-poster"
          src={FILM.poster}
          alt={FILM.alt}
          width={1920}
          height={1071}
          loading="lazy"
          decoding="async"
        />
        <div className="film-copy wrap">
          <p className="label">{FILM.label}</p>
          <Copy />
        </div>
      </section>
    )
  }

  return (
    <section className="film" id="film" ref={host} tabIndex={-1}>
      <div className="film-pin">
        <canvas ref={canvas} role="img" aria-label={FILM.alt} />
        <div className="film-shade" aria-hidden="true" />
        <motion.div className="film-hook" style={{ opacity: hookOpacity, y: hookY }}>
          <p className="label">{FILM.label}</p>
          <p className="film-hook-title">{FILM.hook}</p>
        </motion.div>
        <motion.div className="film-copy wrap" style={{ opacity: copyOpacity, y: copyY }}>
          <Copy />
        </motion.div>
        <div className="film-bar" aria-hidden="true">
          <motion.i style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  )
}
