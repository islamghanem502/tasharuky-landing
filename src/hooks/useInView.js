import { useEffect, useRef, useState } from 'react'

// True once the element has scrolled into view (then stays true).
export function useInView(amount = 0.3) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: amount },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [amount])

  return [ref, inView]
}
