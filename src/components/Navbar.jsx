import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { nav } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { gsap, useGSAP } from '../lib/gsap'
import Button from './Button'

// 'top' is the hero: no link is marked there
const sections = ['top', ...nav.map((item) => item.section)]

const link = 'relative z-[1] rounded-xl px-[18px] py-[9px] text-[15px] font-semibold text-[#475467] transition-colors duration-200 hover:text-teal-dark aria-[current]:text-teal-dark'

// A floating bar that stays at the top while the page scrolls (sticky).
// It sits in the page flow under the tatreez band; the negative margin lets the hero start under it.
// The links are router links: "الحملات" opens the campaigns page, the others go to a section of the
// home page from anywhere. The link you are on is marked: on the home page by the section on screen,
// elsewhere by the page.
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const { pathname } = useLocation()
  const inView = useActiveSection(sections)
  const active = pathname === '/' ? nav.find((item) => item.section === inView)?.to : nav.find((item) => item.to === pathname)?.to
  const linksRef = useRef(null)
  const pillRef = useRef(null)
  const menuRef = useRef(null)
  const shown = useRef(false)

  // a stronger shadow once the page has moved
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The pill glides under the hovered link, otherwise under the section on screen.
  // When it was hidden it appears in place instead of sliding in from the side.
  const target = hovered || active
  useGSAP(() => {
    const place = (animate) => {
      const a = target && linksRef.current.querySelector(`[data-to="${target}"]`)
      if (!a) {
        gsap.to(pillRef.current, { opacity: 0, duration: 0.25 })
        shown.current = false
        return
      }
      const to = { x: a.offsetLeft, width: a.offsetWidth }
      if (shown.current && animate) {
        gsap.to(pillRef.current, { ...to, opacity: 1, duration: 0.45, ease: 'expo.out' })
      } else {
        gsap.set(pillRef.current, to)
        gsap.to(pillRef.current, { opacity: 1, duration: 0.2 })
      }
      shown.current = true
    }
    place(true)
    const watch = new ResizeObserver(() => place(false)) // fonts and screen size change the widths
    watch.observe(linksRef.current)
    return () => watch.disconnect()
  }, [target])

  // the phone menu drops down under the bar
  useGSAP(() => {
    if (open) gsap.from(menuRef.current, { y: -8, scale: 0.98, opacity: 0, duration: 0.3, transformOrigin: 'top' })
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="pointer-events-none sticky top-(--nav-top) z-50 mt-(--nav-top) -mb-[calc(var(--nav-top)+var(--nav-h))] h-(--nav-h)">
      <div
        className={`wrap pointer-events-auto flex h-(--nav-h) items-center justify-between rounded-2xl border border-line/80 ps-4 pe-2 backdrop-blur-[18px] backdrop-saturate-[1.6] transition-[box-shadow,background-color] duration-300 desk:grid desk:grid-cols-[1fr_auto_1fr] desk:rounded-[20px] desk:ps-[22px] desk:pe-2.5 ${
          scrolled || open ? 'bg-white/92 shadow-lift' : 'bg-white/85 shadow-soft'
        }`}
      >
        <Link to="/#top" className="justify-self-start" aria-label="تشاركي" onClick={close}>
          <img src="/brand/logo.png" alt="تشاركي" width="137" height="36" className="h-[30px] w-auto desk:h-[34px]" />
        </Link>

        <nav ref={linksRef} className="relative hidden gap-1 desk:flex" aria-label="القائمة" onMouseLeave={() => setHovered(null)}>
          <span ref={pillRef} className="absolute inset-y-0 left-0 rounded-xl bg-teal-soft opacity-0" aria-hidden="true" />
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-to={item.to}
              className={link}
              aria-current={item.to === active ? 'page' : undefined}
              onMouseEnter={() => setHovered(item.to)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <Button to="/login" small>
            سجّل
          </Button>
          <button
            type="button"
            className="group relative size-[42px] rounded-xl border border-line bg-surface desk:hidden"
            aria-expanded={open}
            aria-label="القائمة"
            onClick={() => setOpen(!open)}
          >
            <span className="absolute inset-x-3 top-4 h-0.5 rounded-sm bg-ink transition-transform duration-250 group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45" />
            <span className="absolute inset-x-3 top-[23px] h-0.5 rounded-sm bg-ink transition-transform duration-250 group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45" />
          </button>
        </div>
      </div>

      {open && (
        <nav ref={menuRef} className="wrap pointer-events-auto mt-2 grid gap-0.5 rounded-[18px] border border-line/80 bg-surface p-2 shadow-lift" aria-label="القائمة">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={close}
              aria-current={item.to === active ? 'page' : undefined}
              className="rounded-xl px-3.5 py-[13px] text-base font-semibold active:bg-teal-soft active:text-teal-dark aria-[current]:bg-teal-soft aria-[current]:text-teal-dark"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
