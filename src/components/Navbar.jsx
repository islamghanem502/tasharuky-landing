import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { nav } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import Button from './Button'
import styles from './Navbar.module.css'

// 'top' is the hero: no link is marked there
const sections = ['top', ...nav.map((item) => item.href.slice(1))]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const active = `#${useActiveSection(sections)}`
  const linksRef = useRef(null)
  const pillRef = useRef(null)

  // Stronger shadow once the page has moved
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The pill sits under the hovered link, otherwise under the section on screen.
  // When it was hidden it appears in place instead of sliding in from the side.
  const target = hovered || active
  useLayoutEffect(() => {
    const links = linksRef.current
    const pill = pillRef.current
    const place = () => {
      const link = links.querySelector(`[href="${target}"]`)
      if (!link) {
        pill.style.opacity = '0'
        return
      }
      pill.style.transition = pill.style.opacity === '1' ? '' : 'opacity 200ms'
      pill.style.width = `${link.offsetWidth}px`
      pill.style.transform = `translateX(${link.offsetLeft}px)`
      pill.style.opacity = '1'
    }
    place()
    const watch = new ResizeObserver(place) // fonts and screen size change the widths
    watch.observe(links)
    return () => watch.disconnect()
  }, [target])

  const close = () => setOpen(false)

  return (
    <header className={styles.navbar} data-scrolled={scrolled || open || undefined}>
      <div className={styles.bar}>
        <a href="#top" className={styles.logo} aria-label="تشاركي" onClick={close}>
          <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" />
        </a>

        <nav ref={linksRef} className={styles.links} aria-label="القائمة" onMouseLeave={() => setHovered(null)}>
          <span ref={pillRef} className={styles.pill} aria-hidden="true" />
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === active || undefined}
              onMouseEnter={() => setHovered(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button to="/login" small>
            سجّل
          </Button>
          <button type="button" className={styles.toggle} aria-expanded={open} aria-label="القائمة" onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav className={styles.menu} aria-label="القائمة">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={close} aria-current={item.href === active || undefined}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
