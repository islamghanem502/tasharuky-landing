import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Scroll position of every visited page
const seen = new Map<string, number>()

// Scroll on navigation: top for a new page, the #section if there is one, and the old position on Back and Forward
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const entry = key + hash
  const current = useRef(entry)
  const shown = useRef<string | null>(null) // the current page, null at first

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const onScroll = () => seen.set(current.current, window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const before = shown.current
    shown.current = pathname
    current.current = entry

    if (hash && before !== pathname) {
      // the section may render a frame later
      let tries = 0
      const find = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView({ behavior: 'instant' })
        else if (tries++ < 20) requestAnimationFrame(find)
      }
      find()
    } else if (!hash && before !== null) {
      // not on the first load: the browser does it
      window.scrollTo({ top: type === 'POP' ? (seen.get(entry) ?? 0) : 0, behavior: 'instant' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a new query keeps the position
  }, [pathname, hash])

  return null
}
