// Shared motion components and icons.
import { Fragment, useEffect, useId, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE, hold, scrollToId } from './core.js'

// In-page link that scrolls with the smooth scroller and keeps the hash in the URL.
export function Anchor({ to, onNavigate, children, ...rest }) {
  const go = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate?.()
    const url = to === 'top' ? window.location.pathname : `#${to}`
    window.history.replaceState(null, '', url)
    // One frame later, so that whatever onNavigate changed is applied first: closing the mobile menu
    // unlocks the page, and a scroll started before that unlock would be dropped.
    requestAnimationFrame(() => scrollToId(to))
  }
  return (
    <a href={`#${to}`} onClick={go} {...rest}>
      {children}
    </a>
  )
}

// Heading whose words rise out of a mask, line by line.
export function WordsIn({ lines, as: Tag = 'h2', className, delay = 0, now = false, dim }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' })
  const reduced = useReducedMotion()
  const show = now || seen || reduced
  const words = lines.map((line) => line.split(' '))
  const starts = words.map((_, i) => words.slice(0, i).reduce((count, line) => count + line.length, 0))
  return (
    <Tag ref={ref} className={className}>
      <span className="sr">{lines.join(' ')}</span>
      {words.map((line, li) => (
        <span className={dim === li ? 'ln ln-dim' : 'ln'} key={li} aria-hidden="true">
          {line.map((word, wi) => (
            <Fragment key={wi}>
              <span className="wd">
                <motion.span
                  initial={reduced ? false : { y: '112%' }}
                  animate={{ y: show ? '0%' : '112%' }}
                  transition={{ duration: 0.95, ease: EASE, delay: delay + (starts[li] + wi) * 0.045 }}
                >
                  {word}
                </motion.span>
              </span>{' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  )
}

export function Reveal({ children, delay = 0, y = 26, className, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

function LitWord({ progress, range, children }) {
  const opacity = useTransform(progress, ...hold(range[0], range[1], 0.2, 1))
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

// Text that lights up word by word as it crosses the viewport.
export function ScrollWords({ text, as: Tag = 'p', className }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.86', 'end 0.52'] })
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) =>
        reduced ? (
          <span key={i}>{word} </span>
        ) : (
          <LitWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}{' '}
          </LitWord>
        ),
      )}
    </Tag>
  )
}

// Number that counts up once when it enters the viewport. The final value is in the markup from the start.
export function Counter({ to, unit = '' }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduced = useReducedMotion()
  useEffect(() => {
    const node = ref.current
    if (!seen || reduced || !node) return undefined
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (value) => {
        node.textContent = String(Math.round(value))
      },
    })
    return () => controls.stop()
  }, [seen, reduced, to])
  return (
    <>
      <span ref={ref}>{to}</span>
      {unit && <span className="unit">{unit}</span>}
    </>
  )
}

export function SecHead({ label, title, intro }) {
  return (
    <div className="sec-head wrap">
      <p className="label">{label}</p>
      <WordsIn className="sec-title" lines={title} />
      {intro && (
        <Reveal className="sec-intro" delay={0.15}>
          <p>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}

const icon = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true, focusable: false }
const stroke = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Arrow = () => (
  <svg {...icon}>
    <path d="M3 8h10M9 4l4 4-4 4" {...stroke} />
  </svg>
)

export const ArrowLeft = () => (
  <svg {...icon}>
    <path d="M13 8H3M7 4 3 8l4 4" {...stroke} />
  </svg>
)

export const ArrowOut = () => (
  <svg {...icon}>
    <path d="M5 11 11 5M6 5h5v5" {...stroke} />
  </svg>
)

export const PauseIcon = () => (
  <svg {...icon}>
    <path d="M5.5 3.5v9M10.5 3.5v9" {...stroke} strokeWidth={1.8} />
  </svg>
)

export const PlayIcon = () => (
  <svg {...icon}>
    <path d="M5 3.2v9.6L12.6 8 5 3.2Z" fill="currentColor" />
  </svg>
)

export const CopyIcon = () => (
  <svg {...icon}>
    <rect x="5.5" y="5.5" width="8" height="8" rx="2" {...stroke} />
    <path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" {...stroke} />
  </svg>
)

export const CheckIcon = () => (
  <svg {...icon}>
    <path d="m3.5 8.5 3 3 6-7" {...stroke} />
  </svg>
)

export function Logo() {
  const id = useId()
  return (
    <svg viewBox="0 0 120 120" width="26" height="26" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="108" height="108" rx="26" fill={`url(#${id})`} />
      <path d="M44 34h22a18 18 0 0 1 0 36H56v16H44V34zM56 46v12h9a6 6 0 0 0 0-12h-9z" fill="#fff" />
    </svg>
  )
}
