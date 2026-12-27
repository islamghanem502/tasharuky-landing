import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import type { NavItem } from '@/types/content'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  nav: NavItem[]
  to: (href: string) => string // nav href -> address
  mark: (href: string) => 'page' | 'location' | undefined // aria-current of a link
  inItem: (item: NavItem) => boolean // the page or section on screen is inside this item
  light: boolean // over a dark ground
}

// where the pill sits; glide: move there, or appear in place
type Pill = { x: number; w: number; on: boolean; glide: boolean }

const row = 'relative block rounded-full px-2 py-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-300 xl:px-5'

// Desktop nav. The outlined pill of the brand pattern slides under the hovered or active link; groups open a drop-down.
export default function NavLinks({ nav, to, mark, inItem, light }: Props) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [pill, setPill] = useState<Pill>({ x: 0, w: 0, on: false, glide: false })
  const listRef = useRef<HTMLUListElement>(null)
  const { t } = useLocale()
  const target = hovered ?? nav.find(inItem)?.label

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

  // A drop-down is open while it is hovered or holds the focus: letting go of the focus closes it
  const release = () => (document.activeElement as HTMLElement | null)?.blur()
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && release()

  const colour = (item: NavItem) => (item.label === target ? (light ? 'text-crimson' : 'text-ivory') : light ? 'text-ivory' : 'text-ink')

  return (
    <nav aria-label={t.menu} className="hidden lg:block">
      <ul
        ref={listRef}
        className={cn('relative flex rounded-full p-1 ring-[1.5px] transition-shadow duration-300 ring-inset', light ? 'ring-ivory/30' : 'ring-line')}
      >
        <li
          aria-hidden="true"
          className={cn('absolute inset-y-1 left-0 rounded-full', light ? 'bg-ivory' : 'bg-crimson')}
          style={{
            width: pill.w,
            transform: `translateX(${pill.x}px)`,
            opacity: pill.on ? 1 : 0,
            transition: pill.glide ? 'transform 500ms var(--ease-soft), width 500ms var(--ease-soft), opacity 200ms' : 'opacity 200ms',
          }}
        />
        {nav.map((item) => (
          <li key={item.label} className="group/menu relative">
            {item.children ? (
              <>
                <button
                  type="button"
                  data-key={item.label}
                  aria-haspopup="true"
                  aria-current={inItem(item) ? 'true' : undefined}
                  onMouseEnter={() => setHovered(item.label)}
                  onKeyDown={onKey}
                  className={cn(row, 'flex cursor-pointer items-center gap-1.5', colour(item))}
                >
                  {item.label}
                  <CaretDown
                    aria-hidden="true"
                    weight="bold"
                    className="size-3 transition-transform duration-200 group-focus-within/menu:rotate-180 group-hover/menu:rotate-180"
                  />
                </button>
                {/* pt-3 keeps the pointer inside the group on its way down */}
                <div className="invisible absolute start-0 top-full z-10 min-w-56 translate-y-1 pt-3 opacity-0 transition-[opacity,translate,visibility] duration-200 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
                  <ul className="grid gap-0.5 panel p-2 [--focus:var(--color-ink)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={to(c.href)}
                          onClick={release}
                          onKeyDown={onKey}
                          aria-current={mark(c.href)}
                          className="block rounded-full px-4 py-2 text-[15px] font-medium whitespace-nowrap text-ink transition-colors hover:bg-ivory hover:text-crimson aria-[current]:font-semibold aria-[current]:text-crimson"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <Link
                href={to(item.href!)}
                data-key={item.label}
                aria-current={mark(item.href!)}
                onMouseEnter={() => setHovered(item.label)}
                className={cn(row, colour(item))}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
