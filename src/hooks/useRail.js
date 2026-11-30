import { useCallback, useEffect, useRef, useState } from 'react'

// A horizontal scroll row: mouse drag, next/prev, and a bar showing how far along it is.
// Touch and trackpads use native scrolling.
// The bar is moved directly (no re-render on scroll); state changes only at the ends.
export function useRail() {
  const ref = useRef(null)
  const barRef = useRef(null)
  const [ends, setEnds] = useState({ atStart: true, atEnd: false })

  useEffect(() => {
    const el = ref.current
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      const done = max > 0 ? Math.abs(el.scrollLeft) / max : 0
      const size = el.clientWidth / el.scrollWidth
      if (barRef.current) {
        barRef.current.style.width = `${size * 100}%`
        barRef.current.style.right = `${done * (1 - size) * 100}%`
      }
      const atStart = done < 0.01
      const atEnd = done > 0.99 || max <= 0
      setEnds((now) => (now.atStart === atStart && now.atEnd === atEnd ? now : { atStart, atEnd }))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Mouse drag
  useEffect(() => {
    const el = ref.current
    let drag = null

    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { x: e.clientX, scroll: el.scrollLeft, moved: false }
    }
    const move = (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (!drag.moved && Math.abs(dx) > 5) {
        drag.moved = true
        el.dataset.dragging = ''
        el.setPointerCapture(e.pointerId)
      }
      if (drag.moved) el.scrollLeft = drag.scroll - dx
    }
    const up = () => {
      if (drag?.moved) {
        delete el.dataset.dragging
        // a drag is not a click on the card under the mouse
        const stop = (e) => e.stopPropagation()
        el.addEventListener('click', stop, { capture: true, once: true })
        setTimeout(() => el.removeEventListener('click', stop, { capture: true }), 0)
      }
      drag = null
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  // dir: 1 = next (to the left in Arabic), -1 = previous
  const go = useCallback((dir) => {
    const el = ref.current
    const card = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: -dir * (card.offsetWidth + gap), behavior: 'smooth' })
  }, [])

  const reset = useCallback(() => ref.current?.scrollTo({ left: 0 }), [])

  return { ref, barRef, ...ends, go, reset }
}
