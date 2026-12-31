import { useEffect, useRef } from 'react'

// Stops the endless animations inside an element while it is off screen ([data-away] in globals.css)
export function useAway<T extends Element>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => el.toggleAttribute('data-away', !entry.isIntersecting))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  return ref
}
