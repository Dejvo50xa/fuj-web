import { useEffect, useRef, useState } from 'react'
import { assets } from '../config.js'

const photos = [
  assets.headerHome,
  '/img/cropped-04.webp',
  '/img/cropped-06-1.webp',
  '/img/cropped-01-1-1.webp',
  '/img/cropped-IMG_2345-scaled-1.webp',
  '/img/cropped-IMG_20210912_164220-scaled-1.webp',
]

export default function HeaderGallery({ lang }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const start = useRef(null)
  const en = lang === 'en'

  function move(step) {
    setIndex(i => (i + step + photos.length) % photos.length)
  }

  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => move(1), 5000)
    return () => clearTimeout(timer)
  }, [paused, index])

  function swipe(event) {
    if (!start.current) return
    const finger = event.changedTouches[0]
    const dx = finger.clientX - start.current.clientX
    const dy = finger.clientY - start.current.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1)
    start.current = null
  }

  return <>
    <div className="team-photos" onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null }} onTouchEnd={swipe}>
      {photos.map((src, i) => (
        <div key={src} className={index === i ? 'current' : ''} style={{ '--photo': 'url(' + src + ')' }}>
          <img src={src} alt="" fetchPriority={i === 0 ? 'high' : 'low'} />
        </div>
      ))}
    </div>
    <div className="photo-controls">
      <button aria-label={en ? 'Previous photo' : 'Předchozí fotka'} onClick={() => move(-1)}>‹</button>
      <span>{index + 1} / {photos.length}</span>
      <button aria-label={en ? 'Next photo' : 'Další fotka'} onClick={() => move(1)}>›</button>
      <button aria-label={paused ? (en ? 'Play' : 'Spustit') : (en ? 'Pause' : 'Pozastavit')} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
    </div>
  </>
}
