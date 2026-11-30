import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { donateHref, nav } from '../data/site'
import Button from './Button'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // A shadow once the page has moved
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`${styles.navbar} ${scrolled || open ? styles.raised : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logo} aria-label="تشاركي">
          <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" />
        </a>

        <nav className={styles.links} aria-label="القائمة">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/login" className={styles.login}>
            تسجيل الدخول
          </Link>
          <Button href={donateHref} small onClick={close}>
            تبرع الآن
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
          <Link to="/login">تسجيل الدخول</Link>
        </nav>
      )}
    </header>
  )
}
