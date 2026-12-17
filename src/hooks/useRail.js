import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'

// Horizontal card row: native swipe on touch, drag-and-glide with the mouse, and arrow buttons.
// barRef is a progress bar updated without re-renders. RTL: scrollLeft runs from 0 to negative.

const nearest = (list, value) => list.reduce((best, i) => (Math.abs(i - value) < Math.abs(best - value) ? i : best))

export function useRail() {
  const ref = useRef(null)
  const barRef = useRef(null)
  const [ends, setEnds] = useState({ atStart: true, atEnd: false })

  // scrollLeft at which each card aligns with the row's start (right edge)
  const stops = useCallback(() => {
    const el = ref.current
    const line = el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).paddingRight)
    const max = el.scrollWidth - el.clientWidth
    return [...el.children].map((card) => Math.max(-max, Math.min(0, el.scrollLeft + card.getBoundingClientRect().right - line)))
  }, [])

  // animate to a scrollLeft (snap is off while moving)
  const slideTo = useCallback((target, duration = 0.5) => {
    const el = ref.current
    gsap.killTweensOf(el)
    el.dataset.moving = ''
    gsap.to(el, { scrollLeft: target, duration, ease: 'power3.out', onComplete: () => delete el.dataset.moving })
  }, [])

  // progress bar and start / end state
  useEffect(() => {
    const el = ref.current
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      const done = max > 0 ? Math.abs(el.scrollLeft) / max : 0
      const size = el.clientWidth / el.scrollWidth
      if (barRef.current) gsap.set(barRef.current, { width: `${size * 100}%`, right: `${done * (1 - size) * 100}%` })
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
      gsap.killTweensOf(el)
    }
  }, [])

  // mouse drag with momentum
  useEffect(() => {
    const el = ref.current
    let drag = null

    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      gsap.killTweensOf(el) // grabbing stops any slide
      delete el.dataset.moving
      drag = { x: e.clientX, scroll: el.scrollLeft, lastX: e.clientX, lastT: e.timeStamp, speed: 0, moved: false }
    }

    const move = (e) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return
        drag.moved = true
        el.dataset.dragging = ''
        el.setPointerCapture(e.pointerId)
      }
      el.scrollLeft = drag.scroll - dx
      // smoothed speed (px / ms)
      const dt = Math.max(1, e.timeStamp - drag.lastT)
      drag.speed = 0.7 * ((drag.lastX - e.clientX) / dt) + 0.3 * drag.speed
      drag.lastX = e.clientX
      drag.lastT = e.timeStamp
    }

    const up = (e) => {
      if (!drag) return
      if (drag.moved) {
        delete el.dataset.dragging
        // no momentum if the mouse paused before release
        const speed = e.timeStamp - drag.lastT > 80 ? 0 : drag.speed
        // glide ~300ms worth, then settle on the nearest card
        slideTo(nearest(stops(), el.scrollLeft + speed * 300), 0.55)
        // swallow the click that ends a drag
        const stop = (ev) => ev.stopPropagation()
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
  }, [slideTo, stops])

  // dir: 1 = forward (left in RTL), -1 = back; moves by one screen of cards
  const go = useCallback(
    (dir) => {
      const el = ref.current
      const list = stops()
      const style = getComputedStyle(el)
      const gap = parseFloat(style.columnGap) || 0
      const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      const perScreen = Math.max(1, Math.round((inner + gap) / (el.firstElementChild.offsetWidth + gap)))
      const index = list.indexOf(nearest(list, el.scrollLeft))
      const next = Math.max(0, Math.min(list.length - 1, index + dir * perScreen))
      slideTo(list[next], 0.6)
    },
    [slideTo, stops],
  )

  return { ref, barRef, ...ends, go }
}
