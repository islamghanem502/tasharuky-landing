import { useRef, useState } from 'react'
import { nav } from '../data/site'
import Button from './Button'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pillRef = useRef(null)

  // The pill slides to the link under the mouse.
  // When it was hidden it appears in place instead of sliding in from the side.
  const showPill = (e) => {
    const link = e.currentTarget
    const pill = pillRef.current
    pill.style.transition = pill.style.opacity === '1' ? '' : 'opacity 200ms'
    pill.style.width = `${link.offsetWidth}px`
    pill.style.transform = `translateX(${link.offsetLeft}px)`
    pill.style.opacity = '1'
  }
  const hidePill = () => {
    pillRef.current.style.opacity = '0'
  }

  const close = () => setOpen(false)

  return (
    <header className={styles.navbar}>
      <div className={styles.bar}>
        <a href="#top" className={styles.logo} aria-label="تشاركي" onClick={close}>
          <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" />
        </a>

        <nav className={styles.links} aria-label="القائمة" onMouseLeave={hidePill}>
          <span ref={pillRef} className={styles.pill} aria-hidden="true" />
          {nav.map((item) => (
            <a key={item.href} href={item.href} onMouseEnter={showPill}>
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
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
