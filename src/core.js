// Shared constants, scroll helpers and hooks (no components here, see lib.jsx).
import { useCallback, useState, useSyncExternalStore } from 'react'
import { useReducedMotion } from 'framer-motion'

export const EASE = [0.19, 1, 0.22, 1]

// The smooth-scroll instance, set by App. Stays null when the visitor prefers reduced motion.
export const scroller = { lenis: null }

export function scrollToY(y, { immediate = false } = {}) {
  if (scroller.lenis) scroller.lenis.scrollTo(y, { immediate, force: true })
  else window.scrollTo({ top: y })
}

export function scrollToId(id, { immediate = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return
  if (scroller.lenis) scroller.lenis.scrollTo(el, { offset: 0, immediate, force: true })
  else el.scrollIntoView({ block: 'start' })
  if (el.tabIndex === -1) el.focus({ preventScroll: true })
}

// Input and output ranges for a scroll-linked value that goes from `from` to `to` between a and b,
// and holds outside. The ranges always span the whole 0 to 1 progress: Framer Motion can hand them to the
// browser's scroll timeline, which fills a missing end with the element's own style instead of holding.
export function hold(a, b, from, to) {
  const input = [a, b]
  const output = [from, to]
  if (a > 0) {
    input.unshift(0)
    output.unshift(from)
  }
  if (b < 1) {
    input.push(1)
    output.push(to)
  }
  return [input, output]
}

export function useMedia(query) {
  const subscribe = useCallback(
    (notify) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', notify)
      return () => list.removeEventListener('change', notify)
    },
    [query],
  )
  const read = useCallback(() => window.matchMedia(query).matches, [query])
  return useSyncExternalStore(subscribe, read, () => false)
}

// Pinned, scroll-driven layouts need room and motion. Everything else gets the plain flow layout.
export function usePinned() {
  const roomy = useMedia('(min-width: 1024px) and (min-height: 620px)')
  const reduced = useReducedMotion()
  return roomy && !reduced
}

// Playback state for a group of reels. Starts paused when the visitor prefers reduced motion.
export function usePlayback() {
  const reduced = useReducedMotion()
  const [choice, setChoice] = useState(null)
  const playing = choice ?? !reduced
  const toggle = () => setChoice(!playing)
  return [playing, toggle]
}
