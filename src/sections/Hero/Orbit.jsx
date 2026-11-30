import { useEffect, useRef } from 'react'
import styles from './Orbit.module.css'

// A slow circular carousel: one photo large in the middle, the rest small on a ring.
// Each turn the next photo moves to the middle and fades from black-and-white to colour.

const HOLD = 7200 // ms a photo stays in the middle
const TRAVEL = 2800 // ms a swap takes
const TURN = 150000 // ms for the ring to turn once
const SMALL = 0.31 // size of a ring photo, relative to the middle one

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function Orbit({ photos }) {
  const stage = useRef(null)
  const items = useRef([])

  useEffect(() => {
    // keep our own copies: React clears the refs before this effect is cleaned up
    const box = stage.current
    const els = [...items.current]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const step = (2 * Math.PI) / photos.length
    const start = (200 / 180) * Math.PI // where the next photo waits
    let size = box.offsetWidth
    let clock = 0
    let last = performance.now()
    let swapAt = -TRAVEL
    let focus = 0
    let leaving = null
    let queue = photos.map((_, i) => i).slice(1)
    let frame = 0

    const place = (i, radius, angle, scale) => {
      const x = radius * Math.cos(angle)
      const y = radius * Math.sin(angle)
      els[i].style.transform = `translate(${x}px, ${y}px) scale(${scale})`
    }

    const tick = (now) => {
      clock += reduce ? 0 : Math.max(0, Math.min(now - last, 64))
      last = now

      // time for the next photo
      if (!reduce && clock - swapAt >= HOLD + TRAVEL) {
        leaving = focus
        focus = queue.shift()
        queue.push(leaving)
        swapAt = clock
        els.forEach((el) => el.removeAttribute('data-lit'))
      }

      const radius = size * 0.4
      const angle = start + (2 * Math.PI * clock) / TURN
      const progress = Math.min(1, (clock - swapAt) / TRAVEL)
      const e = ease(progress)
      const moving = progress < 1

      place(focus, moving ? radius * (1 - e) : 0, angle, moving ? SMALL + (1 - SMALL) * e : 1)
      queue.forEach((i, k) => {
        if (moving && i === leaving) place(i, radius * e, angle + step * k, 1 - (1 - SMALL) * e)
        else place(i, radius, angle + step * (moving ? k + 1 - e : k), SMALL)
      })

      els.forEach((el, i) => (el.style.zIndex = i === focus ? 1 : 2))
      if (!moving) els[focus].setAttribute('data-lit', '')

      frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => (size = box.offsetWidth))
    resize.observe(box)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
    }
  }, [photos])

  return (
    <div ref={stage} className={styles.orbit} role="img" aria-label={photos.map((p) => p.label).join('، ')}>
      <span className={styles.ring} aria-hidden="true" />
      {photos.map((photo, i) => (
        <div key={photo.before} ref={(el) => (items.current[i] = el)} className={styles.item} aria-hidden="true">
          <img src={photo.before} alt="" className={styles.gray} />
          <img src={photo.after} alt="" className={styles.color} />
        </div>
      ))}
    </div>
  )
}
