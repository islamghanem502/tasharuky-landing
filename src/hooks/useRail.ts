import { useEffect, useRef, useState } from 'react'

// Horizontal row of cards: whether it is at its start or end, and go() to move by one card.
// In RTL scrollLeft is negative.
export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [at, setAt] = useState({ start: true, end: false })

  useEffect(() => {
    const row = ref.current
    if (!row) return
    const track = () => {
      const moved = Math.abs(row.scrollLeft)
      const start = moved < 4
      const end = moved > row.scrollWidth - row.clientWidth - 4
      setAt((cur) => (cur.start === start && cur.end === end ? cur : { start, end }))
    }
    const size = new ResizeObserver(track) // also runs on mount
    size.observe(row)
    row.addEventListener('scroll', track, { passive: true })
    return () => {
      size.disconnect()
      row.removeEventListener('scroll', track)
    }
  }, [])

  const go = (step: 1 | -1) => {
    const row = ref.current
    const card = row?.firstElementChild as HTMLElement | null
    if (!row || !card) return
    const style = getComputedStyle(row)
    const width = card.offsetWidth + (parseFloat(style.columnGap) || 0)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    row.scrollBy({ left: step * width * (style.direction === 'rtl' ? -1 : 1), behavior: calm ? 'auto' : 'smooth' })
  }

  return { ref, ...at, go }
}
