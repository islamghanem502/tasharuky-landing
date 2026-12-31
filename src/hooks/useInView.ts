import { useEffect, useRef, useState } from 'react'

// True once the element has been in view
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          watch.disconnect()
        }
      },
      { threshold },
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [threshold])

  return { ref, seen }
}
