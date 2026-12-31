import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

const places = new Map<string, number>() // scroll position of every visited page

// Scroll after a click: to the section of the link, or to the top. Back and Forward return to the old position.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const current = useRef(key)
  const page = useRef<string | null>(null)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const save = () => places.set(current.current, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])

  useEffect(() => {
    const first = page.current === null
    const samePage = page.current === pathname
    page.current = pathname
    current.current = key

    const place = type === 'POP' && !first ? places.get(key) : undefined
    const section = hash && document.getElementById(hash.slice(1))
    if (place !== undefined) window.scrollTo({ top: place, behavior: 'instant' })
    else if (section) section.scrollIntoView({ behavior: samePage ? 'auto' : 'instant' })
    else if (!first) window.scrollTo({ top: 0, behavior: samePage ? 'auto' : 'instant' })
  }, [pathname, hash, key, type])

  return null
}
