import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Where each visited page was scrolled to, so Back returns to the same spot
const seen = new Map<string, number>()

// Scroll after moving between pages: to the top for a new page, to the #section when the address has one, and back to the
// old spot on Back and Forward. Changing only the query (a filter) keeps the place; a #link inside a page is the browser's.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const entry = key + hash
  const current = useRef(entry)
  const shown = useRef<string | null>(null) // the page on screen, none at first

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
      // the section may be drawn a frame later than the page
      let tries = 0
      const find = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView({ behavior: 'instant' })
        else if (tries++ < 20) requestAnimationFrame(find)
      }
      find()
    } else if (!hash && before !== null) {
      // the first page opens at its top by itself, and may be scrolled already
      window.scrollTo({ top: type === 'POP' ? (seen.get(entry) ?? 0) : 0, behavior: 'instant' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a new page or section scrolls, not a new query
  }, [pathname, hash])

  return null
}
