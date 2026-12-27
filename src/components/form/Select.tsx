import { useEffect, useRef, useState } from 'react'
import { CaretDown, Check } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

type Props<T extends string> = {
  label: string // for screen readers
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}

// Scrolls just enough to show the whole list
const reveal = (el: HTMLElement | null) => el?.scrollIntoView({ block: 'nearest' })

// Drop-down for a few options, in place of the browser's own list
export default function Select<T extends string>({ label, value, options, onChange }: Props<T>) {
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  // Escape, a tap outside or tabbing out closes the list
  useEffect(() => {
    if (!open) return
    const off = new AbortController()
    const leave = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', leave, { signal: off.signal })
    document.addEventListener('focusin', leave, { signal: off.signal })
    document.addEventListener('keydown', onKey, { signal: off.signal })
    return () => off.abort()
  }, [open])

  return (
    <div ref={box} className="relative shrink-0">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-page ps-4 pe-3.5 text-[15px] font-semibold text-ink ring-1 ring-ink/20 transition-shadow ring-inset hover:ring-ink/40 aria-expanded:ring-ink/40"
      >
        <span className="sr-only">{label}:</span>
        {options.find((o) => o.value === value)?.label}
        <CaretDown aria-hidden="true" weight="bold" className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {open && (
        <ul ref={reveal} aria-label={label} className="absolute end-0 top-full z-20 mt-2 grid min-w-56 scroll-mb-4 animate-drop gap-0.5 panel p-2">
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                aria-pressed={o.value === value}
                onClick={() => {
                  onChange(o.value)
                  setOpen(false)
                  button.current?.focus()
                }}
                className="group/option flex h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-full px-4 text-[15px] font-medium whitespace-nowrap text-ink transition-colors hover:bg-ivory aria-pressed:bg-ivory aria-pressed:font-semibold aria-pressed:text-crimson"
              >
                {o.label}
                <Check aria-hidden="true" weight="bold" className="size-4 not-group-aria-pressed/option:hidden" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
