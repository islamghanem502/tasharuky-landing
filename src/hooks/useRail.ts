import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// One card's width plus the gap
const stepOf = (ul: HTMLElement) => {
  const card = ul.firstElementChild as HTMLElement | null
  return card ? card.offsetWidth + (parseFloat(getComputedStyle(ul).columnGap) || 0) : 1
}

// How far the row can scroll
const endOf = (ul: HTMLElement) => ul.scrollWidth - ul.clientWidth

// A row that scrolls sideways, one card at a time: how many places it can stop at, where it is, and a way to move it.
// Right to left, scrollLeft counts down from zero.
export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reduce = useReducedMotion()
  const [state, setState] = useState({ page: 0, pages: 1 })

  useEffect(() => {
    const ul = ref.current
    if (!ul) return
    const track = () => {
      const step = stepOf(ul)
      const end = endOf(ul)
      const at = Math.abs(ul.scrollLeft)
      const pages = Math.max(0, Math.ceil(end / step - 0.05)) + 1 // a last part of a step is a stop too
      const page = at >= end - 2 ? pages - 1 : Math.min(pages - 1, Math.round(at / step))
      setState((cur) => (cur.page === page && cur.pages === pages ? cur : { page, pages }))
    }
    const size = new ResizeObserver(track) // also runs once at the start
    size.observe(ul)
    ul.addEventListener('scroll', track, { passive: true })
    return () => {
      size.disconnect()
      ul.removeEventListener('scroll', track)
    }
  }, [])

  const goTo = useCallback(
    (page: number) => {
      const ul = ref.current
      if (!ul) return
      const side = getComputedStyle(ul).direction === 'rtl' ? -1 : 1
      ul.scrollTo({ left: side * Math.min(page * stepOf(ul), endOf(ul)), behavior: reduce ? 'auto' : 'smooth' })
    },
    [reduce],
  )

  return { ref, ...state, goTo }
}
