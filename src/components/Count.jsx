import { useRef } from 'react'
import { gsap, reduced, useGSAP } from '../lib/gsap'
import { number } from '../lib/format'

// Counts from 0 to `to` once `run` is true. Writes to the DOM directly (no re-renders).
export default function Count({ to, run, delay = 0, duration = 1400 }) {
  const ref = useRef(null)

  useGSAP(() => {
    if (!run) return
    if (reduced()) {
      ref.current.textContent = number(to)
      return
    }
    const value = { n: 0 }
    gsap.to(value, {
      n: to,
      duration: duration / 1000,
      delay: delay / 1000,
      ease: 'power3.out',
      onUpdate: () => (ref.current.textContent = number(Math.round(value.n))),
    })
  }, [run, to])

  return <span ref={ref}>0</span>
}
