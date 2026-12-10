import { useEffect, useState } from 'react'

// Id of the section crossing the upper third of the screen, or null.
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(',')

  useEffect(() => {
    const els = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!els.length) return

    // the active one clears when it leaves the band, so the top of the page shows no link as current
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id
          setActive((cur) => (e.isIntersecting ? id : cur === id ? null : cur))
        }
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    els.forEach((el) => watch.observe(el))
    return () => watch.disconnect()
  }, [key])

  return active
}
