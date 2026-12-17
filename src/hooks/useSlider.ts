import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useReducedMotion } from './useReducedMotion'
import { useLocale } from '@/i18n/locale'

// Slide state for the hero sliders: current and last slide, swipe, and when to run the timer
export function useSlider(n: number) {
  const reduced = useReducedMotion()
  const { dir } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const startX = useRef<number | null>(null)
  const [active, setActive] = useState(0)
  const [last, setLast] = useState<number | null>(null)
  const [onScreen, setOnScreen] = useState(true)
  const [loaded, setLoaded] = useState(false)

  // hold the timer while off screen
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // other photos load after the page, so the first comes fast
  useEffect(() => {
    const done = () => setLoaded(true)
    if (document.readyState === 'complete') done()
    else window.addEventListener('load', done, { once: true })
    return () => window.removeEventListener('load', done)
  }, [])

  const show = (i: number) => {
    const next = (i + n) % n
    if (next === active) return
    setLast(active)
    setActive(next)
  }
  const step = (s: number) => show(active + s)

  // swipe toward the reading start for the next photo
  const swipe = {
    onPointerDown: (e: PointerEvent) => (startX.current = e.clientX),
    onPointerUp: (e: PointerEvent) => {
      if (startX.current === null) return
      const dx = e.clientX - startX.current
      startX.current = null
      if (Math.abs(dx) > 40) step(dx > 0 === (dir === 'rtl') ? 1 : -1)
    },
  }

  return { ref, active, last, show, step, swipe, loaded, auto: !reduced, held: !onScreen }
}

export const small = (src: string) => src.replace(/\.webp$/, '-800.webp')
