import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Where each visited page was scrolled to, so Back returns to the same spot
const seen = new Map<string, number>()

// Scroll after moving between pages: to the top for a new page, to the #section when the address has one,
// and back to the old spot on Back and Forward. Changing only the query (a filter) keeps the place.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const current = useRef(key)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const onScroll = () => seen.set(current.current, window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    current.current = key
    if (hash) {
      // the section may be drawn a frame later than the page
      let tries = 0
      const find = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView({ behavior: 'instant' })
        else if (tries++ < 10) requestAnimationFrame(find)
      }
      find()
    } else window.scrollTo({ top: type === 'POP' ? (seen.get(key) ?? 0) : 0, behavior: 'instant' })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new page or section scrolls, not a new query
  }, [pathname, hash])

  return null
}
