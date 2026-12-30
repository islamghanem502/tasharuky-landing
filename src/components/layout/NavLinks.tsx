import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'
import type { Action } from '@/types/content'

type Props = {
  nav: Action[]
  active?: string // href of the section in view
  light: boolean // over the dark hero
}

// Position of the pill. glide: slide there, or just appear.
type Pill = { x: number; w: number; on: boolean; glide: boolean }

// Desktop nav: a pill slides under the hovered or active link
export default function NavLinks({ nav, active, light }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [pill, setPill] = useState<Pill>({ x: 0, w: 0, on: false, glide: false })
  const listRef = useRef<HTMLUListElement>(null)
  const { t } = useLocale()
  const target = hovered ?? active

  // back to the active link when the pointer leaves
  useEffect(() => {
    const list = listRef.current
    const leave = () => setHovered(null)
    list?.addEventListener('mouseleave', leave)
    return () => list?.removeEventListener('mouseleave', leave)
  }, [])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const place = (glide: boolean) => {
      const el = [...list.querySelectorAll<HTMLElement>('[data-key]')].find((e) => e.dataset.key === target)
      setPill((p) => (el ? { x: el.parentElement!.offsetLeft, w: el.offsetWidth, on: true, glide: glide && p.on } : { ...p, on: false, glide: false }))
    }
    place(true)
    // widths change with fonts and screen size; the first call comes right away, skip it
    let first = true
    const watch = new ResizeObserver(() => (first ? (first = false) : place(false)))
    watch.observe(list)
    return () => watch.disconnect()
  }, [target])

  const colour = (href: string) => (href === target ? (light ? 'text-ink' : 'text-white') : light ? 'text-white' : 'text-ink')

  return (
    <nav aria-label={t.menu} className="hidden lg:block">
      <ul
        ref={listRef}
        className={cn('relative flex rounded-full p-1 ring-[1.5px] transition-shadow duration-300 ring-inset', light ? 'bg-ink/35 ring-white/25' : 'ring-line')}
      >
        <li
          aria-hidden="true"
          className={cn('absolute inset-y-1 left-0 rounded-full', light ? 'bg-white' : 'bg-teal')}
          style={{
            width: pill.w,
            transform: `translateX(${pill.x}px)`,
            opacity: pill.on ? 1 : 0,
            transition: pill.glide ? 'transform 500ms var(--ease-soft), width 500ms var(--ease-soft), opacity 200ms' : 'opacity 200ms',
          }}
        />
        {nav.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              data-key={href}
              aria-current={href === active ? 'location' : undefined}
              onMouseEnter={() => setHovered(href)}
              className={cn(
                'relative block rounded-full px-3 pt-2.5 pb-1.5 text-[15px] font-bold whitespace-nowrap transition-colors duration-300 xl:px-5',
                colour(href),
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
