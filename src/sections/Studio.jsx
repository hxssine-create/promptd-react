// Process (a line that draws as you scroll) and the studio statement with its numbers.
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PROCESS, STUDIO } from '../content.js'
import { hold } from '../core.js'
import { Counter, ScrollWords, SecHead } from '../lib.jsx'

function Step({ step, index, total, progress, reduced }) {
  const start = index / total
  const opacity = useTransform(progress, ...hold(start, start + 0.16, 0.3, 1))
  return (
    <motion.li className="step" style={reduced ? undefined : { opacity }}>
      <p className="step-top">
        <span className="step-n">{step.n}</span>
        <span className="step-meta">{step.meta}</span>
      </p>
      <h3 className="step-name">{step.name}</h3>
      <p className="step-text">{step.text}</p>
    </motion.li>
  )
}

export function Process() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] })
  return (
    <section className="sec process" id="process" tabIndex={-1}>
      <SecHead label={PROCESS.label} title={PROCESS.title} />
      <div className="wrap">
        <motion.div className="steps" ref={ref} style={{ '--draw': reduced ? 1 : scrollYProgress }}>
          <div className="steps-line" aria-hidden="true">
            <i />
          </div>
          <ol>
            {PROCESS.steps.map((step, index) => (
              <Step
                key={step.n}
                step={step}
                index={index}
                total={PROCESS.steps.length}
                progress={scrollYProgress}
                reduced={reduced}
              />
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  )
}

export function Studio() {
  return (
    <section className="sec studio" id="about" tabIndex={-1}>
      <div className="wrap">
        <p className="label">{STUDIO.label}</p>
        <ScrollWords as="h2" className="statement" text={STUDIO.statement} />
        <dl className="stats">
          {STUDIO.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <Counter to={stat.n} unit={stat.unit} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
