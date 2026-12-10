import { useEffect, useRef, useState } from 'react'

// Counts from 0 to each target once the element scrolls into view. Jumps straight there for reduced motion.
export function useCountUp<T extends HTMLElement>(targets: number[], duration = 1400) {
  const ref = useRef<T>(null)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [values, setValues] = useState(() => (reduced ? targets : targets.map(() => 0)))
  const key = targets.join(',')

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const goal = key.split(',').map(Number)

    let frame = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - (1 - t) ** 3
        setValues(goal.map((g) => Math.round(g * eased)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          watch.disconnect()
          run()
        }
      },
      { threshold: 0.4 },
    )
    watch.observe(el)
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [key, duration, reduced])

  return { ref, values }
}
