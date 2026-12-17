import { useEffect, useRef } from 'react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type Props = { slides: Slide[] }

// Circular carousel: one large photo in the middle, the rest orbiting small.
// Each swap brings the next photo to the middle, where it turns from grey to colour.

const HOLD = 7.2 // seconds in the middle
const TRAVEL = 2.8 // seconds per swap
const TURN = 150 // seconds per full ring turn
const SMALL = 0.31 // ring photo scale
const START = (200 / 180) * Math.PI // where the next photo waits

// power3 in-out
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// 800px copies fit the frame
const small = (src: string) => src.replace(/\.webp$/, '-800.webp')

export default function Orbit({ slides }: Props) {
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const items = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const box = stage.current
    if (!box) return
    const els = items.current.slice(0, slides.length)
    const step = (2 * Math.PI) / slides.length
    const queue = slides.map((_, i) => i).slice(1)
    let size = box.offsetWidth
    let onScreen = true
    let clock = 0
    let swapAt = -TRAVEL
    let focus = 0
    let leaving = -1
    let last = performance.now()
    let frame = 0

    const place = (i: number, radius: number, angle: number, scale: number) => {
      const el = els[i]
      el.style.transform = `translate(${radius * Math.cos(angle)}px, ${radius * Math.sin(angle)}px) scale(${scale})`
      el.style.zIndex = i === focus ? '1' : '2'
    }

    const tick = (now: number) => {
      if (!reduced && onScreen) clock += Math.min(now - last, 64) / 1000
      last = now

      // next swap: the middle photo goes grey and back to the ring
      if (!reduced && clock - swapAt >= HOLD + TRAVEL) {
        leaving = focus
        focus = queue.shift()!
        queue.push(leaving)
        swapAt = clock
        els.forEach((el) => delete el.dataset.lit)
      }

      const radius = size * 0.4
      const angle = START + (2 * Math.PI * clock) / TURN
      const progress = Math.min(1, (clock - swapAt) / TRAVEL)
      const e = ease(progress)
      const moving = progress < 1

      place(focus, moving ? radius * (1 - e) : 0, angle, moving ? SMALL + (1 - SMALL) * e : 1)
      queue.forEach((i, k) => {
        if (moving && i === leaving) place(i, radius * e, angle + step * k, 1 - (1 - SMALL) * e)
        else place(i, radius, angle + step * (moving ? k + 1 - e : k), SMALL)
      })

      // colour in the middle photo once it arrives
      if (!moving) els[focus].dataset.lit = ''

      if (!reduced) frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => {
      size = box.offsetWidth
      if (reduced) tick(performance.now())
    })
    const seen = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting))
    resize.observe(box)
    seen.observe(box)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
    }
  }, [slides, reduced])

  return (
    <div ref={stage} className="relative aspect-square w-full">
      <p className="sr-only">{slides.map((s) => s.alt).join('. ')}</p>
      {/* disc, floor shadow and ring */}
      <span aria-hidden="true" className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff_0%,var(--color-green-pale)_75%)]" />
      <span
        aria-hidden="true"
        className="absolute inset-x-[22%] bottom-[2%] h-[7%] rounded-full bg-[radial-gradient(closest-side,rgb(1_34_25/0.16),transparent)]"
      />
      <span aria-hidden="true" className="absolute inset-[10%] rounded-full border border-green/25" />
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          ref={(el) => {
            if (el) items.current[i] = el
          }}
          aria-hidden="true"
          className="group absolute top-[18%] left-[18%] z-[1] size-[64%] overflow-hidden rounded-full bg-line shadow-[0_0_0_6px_#fff,0_28px_50px_-18px_rgb(1_34_25/0.45)] will-change-transform"
        >
          <img
            src={small(slide.src)}
            alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            decoding="async"
            style={{ objectPosition: slide.focus }}
            className="absolute inset-0 size-full object-cover grayscale transition-[filter] duration-[600ms] group-data-lit:grayscale-0 group-data-lit:duration-[2000ms] group-data-lit:ease-in-out"
          />
        </div>
      ))}
    </div>
  )
}
