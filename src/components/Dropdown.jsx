import { useEffect, useId, useRef, useState } from 'react'
import { gsap, reduced, useGSAP } from '../lib/gsap'

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

// A choice from a short list, in place of the browser's own select: a button that shows the label and
// the current choice, and a small menu that unfolds under it.
// Keyboard: Enter, Space or the arrows open it; the arrows, Home and End move; Enter or Space chooses;
// Escape or Tab closes. A click anywhere else closes it too.
export default function Dropdown({ label, value, options, onChange, className = '' }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const menu = useRef(null)
  const button = useRef(null)
  const id = useId()
  const current = options.find((o) => o.id === value) ?? options[0]

  const close = (refocus) => {
    setOpen(false)
    if (refocus) button.current.focus()
  }
  const pick = (o) => {
    close(true)
    if (o.id !== value) onChange(o.id)
  }

  // a click outside closes it
  useEffect(() => {
    if (!open) return
    const away = (e) => {
      if (!root.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  // opening: the menu unfolds from the button and the current choice takes the focus
  useGSAP(
    () => {
      if (!open) return
      menu.current.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true })
      if (reduced()) return
      gsap.fromTo(menu.current, { opacity: 0, y: -6, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out' })
      gsap.fromTo(menu.current.children, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.26, stagger: 0.03, delay: 0.04, ease: 'power2.out' })
    },
    { dependencies: [open], scope: root },
  )

  const onButtonKey = (e) => {
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      setOpen(true)
    }
  }

  const onMenuKey = (e) => {
    const items = [...menu.current.querySelectorAll('[role="option"]')]
    const at = items.indexOf(document.activeElement)
    const go = (i) => items[(i + items.length) % items.length].focus()
    if (e.key === 'ArrowDown') go(at + 1)
    else if (e.key === 'ArrowUp') go(at - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(items.length - 1)
    else if (e.key === 'Escape') close(true)
    else if (e.key === 'Tab') return close(false)
    else if (e.key === 'Enter' || e.key === ' ') pick(options[at])
    else return
    e.preventDefault()
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
        className={`group/dd flex h-12 w-full items-center gap-2 rounded-xl border bg-surface ps-4 pe-3.5 text-sm transition-[border-color,box-shadow] duration-200 outline-none hover:border-teal/50 focus-visible:border-teal focus-visible:shadow-[0_0_0_4px_rgb(47_149_151/0.14)] ${open ? 'border-teal shadow-[0_0_0_4px_rgb(47_149_151/0.14)]' : 'border-line'}`}
      >
        <span className="text-muted">{label}:</span>
        <span className="font-bold text-ink">{current.label}</span>
        <svg
          className={`ms-auto text-muted transition-transform duration-300 ease-swing ${open ? 'rotate-180 text-teal-dark' : ''}`}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          ref={menu}
          id={id}
          role="listbox"
          aria-label={label}
          onKeyDown={onMenuKey}
          className="absolute end-0 top-[calc(100%+8px)] z-30 w-full min-w-[220px] origin-top rounded-2xl border border-line bg-surface p-1.5 shadow-[0_22px_44px_-18px_rgb(15_23_42/0.28)]"
        >
          {options.map((o) => {
            const on = o.id === current.id
            return (
              <li
                key={o.id}
                role="option"
                aria-selected={on}
                tabIndex={-1}
                onClick={() => pick(o)}
                onPointerEnter={(e) => e.currentTarget.focus({ preventScroll: true })} // one highlight, whether mouse or keys
                className={`flex h-11 cursor-pointer items-center justify-between gap-6 rounded-xl px-3.5 text-sm transition-colors duration-150 outline-none focus:bg-teal-soft/70 ${on ? 'font-bold text-teal-dark' : 'font-semibold text-ink'}`}
              >
                {o.label}
                <span className={`text-teal-dark transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`}>
                  <Check />
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
