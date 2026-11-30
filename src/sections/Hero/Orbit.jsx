import { useRef } from 'react'
import { gsap, reduced, useGSAP } from '../../lib/gsap'

// A slow circular carousel: one photo large in the middle, the rest small on a ring.
// Each turn the next photo moves to the middle and fades from black-and-white to colour.
// Driven by GSAP's ticker (one clock for the whole page), positions written straight to the DOM.

const HOLD = 7.2 // s a photo stays in the middle
const TRAVEL = 2.8 // s a swap takes
const TURN = 150 // s for the ring to turn once
const SMALL = 0.31 // size of a ring photo, relative to the middle one
const ease = gsap.parseEase('power3.inOut')

export default function Orbit({ photos }) {
  const stage = useRef(null)
  const items = useRef([])

  useGSAP(
    () => {
      const box = stage.current
      const els = [...items.current]
      const colors = els.map((el) => el.querySelector('.orbit-color'))
      const step = (2 * Math.PI) / photos.length
      const start = (200 / 180) * Math.PI // where the next photo waits
      const still = reduced()
      let size = box.offsetWidth
      let clock = 0
      let swapAt = -TRAVEL
      let focus = 0
      let leaving = null
      let lit = false
      const queue = photos.map((_, i) => i).slice(1)

      const place = (i, radius, angle, scale) => {
        gsap.set(els[i], { x: radius * Math.cos(angle), y: radius * Math.sin(angle), scale, zIndex: i === focus ? 1 : 2 })
      }

      const tick = (_time, deltaMs) => {
        if (!still) clock += Math.min(deltaMs, 64) / 1000

        // time for the next photo
        if (!still && clock - swapAt >= HOLD + TRAVEL) {
          leaving = focus
          focus = queue.shift()
          queue.push(leaving)
          swapAt = clock
          lit = false
          gsap.to(colors, { opacity: 0, duration: 0.6 })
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

        // once it has arrived, the middle photo takes on its colour
        if (!moving && !lit) {
          lit = true
          gsap.to(colors[focus], { opacity: 1, duration: 2, ease: 'sine.inOut' })
        }
      }

      const resize = new ResizeObserver(() => (size = box.offsetWidth))
      resize.observe(box)
      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        resize.disconnect()
      }
    },
    { scope: stage, dependencies: [photos] },
  )

  return (
    <div ref={stage} className="relative aspect-square w-full" role="img" aria-label={photos.map((p) => p.label).join('، ')}>
      {/* a soft teal disc inside the ring, its shadow on the floor, and the ring itself */}
      <span className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff_0%,var(--color-teal-soft)_75%)]" aria-hidden="true" />
      <span className="absolute inset-x-[22%] bottom-[2%] h-[7%] rounded-full bg-[radial-gradient(closest-side,rgb(33_41_59/0.16),transparent)]" aria-hidden="true" />
      <span className="absolute inset-[10%] rounded-full border border-teal/25" aria-hidden="true" />
      {photos.map((photo, i) => (
        <div
          key={photo.before}
          ref={(el) => (items.current[i] = el)}
          className="absolute top-[18%] left-[18%] z-[1] size-[64%] overflow-hidden rounded-full bg-line shadow-[0_0_0_6px_#fff,0_28px_50px_-18px_rgb(33_41_59/0.45)] will-change-transform"
          aria-hidden="true"
        >
          <img src={photo.before} alt="" className="absolute inset-0 size-full object-cover grayscale" />
          <img src={photo.after} alt="" className="orbit-color absolute inset-0 size-full object-cover opacity-0" />
        </div>
      ))}
    </div>
  )
}
