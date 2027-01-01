import { useEffect, useRef } from 'react'

// Keeps the height of an element in its own --height, for the styles that need it
export function useOwnHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new ResizeObserver(() => el.style.setProperty('--height', `${el.offsetHeight}px`))
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  return ref
}
