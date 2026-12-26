import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { NavLink } from '@/types/content'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

// active: href of the link that stands for the section on screen
type Props = { links: NavLink[]; active?: string; light: boolean }

// where the pill sits; glide: move there, or appear in place
type Pill = { x: number; w: number; on: boolean; glide: boolean }

// Desktop nav. The outlined pill of the brand pattern slides under the hovered or active link.
export default function NavLinks({ links, active, light }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [pill, setPill] = useState<Pill>({ x: 0, w: 0, on: false, glide: false })
  const listRef = useRef<HTMLUListElement>(null)
  const { t } = useLocale()
  const paths = usePaths()
  const target = hovered ?? active

  // back to the active link when the pointer leaves the links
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
    // widths change with fonts and screen size; skip the first call, which comes right away
    let first = true
    const watch = new ResizeObserver(() => (first ? (first = false) : place(false)))
    watch.observe(list)
    return () => watch.disconnect()
  }, [target])

  return (
    <nav aria-label={t.menu} className="hidden lg:block">
      <ul
        ref={listRef}
        className={cn('relative flex rounded-full p-1 ring-[1.5px] transition-shadow duration-300 ring-inset', light ? 'ring-ivory/30' : 'ring-line')}
      >
        <li
          aria-hidden="true"
          className={cn('absolute inset-y-1 left-0 rounded-full', light ? 'bg-ivory' : 'bg-blue')}
          style={{
            width: pill.w,
            transform: `translateX(${pill.x}px)`,
            opacity: pill.on ? 1 : 0,
            transition: pill.glide ? 'transform 500ms var(--ease-soft), width 500ms var(--ease-soft), opacity 200ms' : 'opacity 200ms',
          }}
        />
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={paths.link(l.href)}
              data-key={l.href}
              aria-current={l.href === active ? 'location' : undefined}
              onMouseEnter={() => setHovered(l.href)}
              className={cn(
                'relative block rounded-full px-2.5 whitespace-nowrap xl:px-6 py-2 text-[15px] font-medium transition-colors duration-300',
                l.href === target ? (light ? 'text-crimson' : 'text-ivory') : light ? 'text-ivory' : 'text-blue',
              )}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
