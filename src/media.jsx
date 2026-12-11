// Image and video components. All media lives in /public/assets.
import { useEffect, useRef } from 'react'
import { ALT, IMG, still, stillSet } from './content.js'
import { PauseIcon, PlayIcon } from './lib.jsx'

export function Img({ name, alt, decorative = false, sizes = '100vw', eager = false, className, style }) {
  const [width, height] = IMG[name]
  const srcSet = stillSet(name)
  return (
    <img
      className={className}
      style={style}
      src={still(name)}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={decorative ? '' : (alt ?? ALT[name] ?? '')}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      draggable={false}
    />
  )
}

// Muted looping reel. Plays only while it is on screen and `play` is true.
// `small` serves the 480px wide file (<id>-sm.mp4), under half the weight: use it wherever the reel
// is shown narrower than about 320 CSS px.
export function Reel({ id, play = true, eager = false, small = false, label, className }) {
  const ref = useRef(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return undefined
    if (!play) {
      video.pause()
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Browsers may refuse autoplay (low power mode, data saver). The poster stays up in that case.
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(video)
    return () => observer.disconnect()
    // `small` swaps the file: the element is remounted (see key) and has to be observed again.
  }, [play, small])
  return (
    <video
      key={small ? 'sm' : 'full'}
      ref={ref}
      className={className}
      src={`/assets/reels/${id}${small ? '-sm' : ''}.mp4`}
      poster={`/assets/reels/${id}.webp`}
      width={720}
      height={1280}
      muted
      loop
      playsInline
      preload={eager ? 'metadata' : 'none'}
      disablePictureInPicture
      disableRemotePlayback
      aria-label={label}
      aria-hidden={label ? undefined : true}
      tabIndex={-1}
    />
  )
}

export function ReelPoster({ id, className }) {
  return (
    <img
      className={className}
      src={`/assets/reels/${id}.webp`}
      width={720}
      height={1280}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  )
}

export function PlayToggle({ playing, onToggle, className = '' }) {
  return (
    <button
      type="button"
      className={`toggle ${className}`.trim()}
      onClick={onToggle}
      aria-label={playing ? 'Pause videos' : 'Play videos'}
    >
      {playing ? <PauseIcon /> : <PlayIcon />}
    </button>
  )
}
