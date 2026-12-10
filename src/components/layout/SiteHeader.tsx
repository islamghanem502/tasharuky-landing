import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { SiteContent } from '@/types/content'
import DonateButton from '@/components/shared/DonateButton'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent }

const link =
  'relative z-[1] rounded-xl px-4 py-2 text-[15px] font-semibold text-ink/70 transition-colors duration-200 hover:text-forest aria-[current]:text-forest'

// Floating sticky navbar. A soft green pill slides under the hovered or active link; phones get a drop-down.
export default function SiteHeader({ site }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = useActiveSection(site.nav.map((l) => l.href.slice(1)))
  const linksRef = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null)

  // stronger shadow after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // place the pill under the target link; re-measure when fonts or the screen change widths
  const target = hovered ?? (active ? `#${active}` : null)
  useLayoutEffect(() => {
    const list = linksRef.current
    if (!list) return
    const place = () => {
      const a = target ? list.querySelector<HTMLElement>(`[href="${target}"]`) : null
      setPill(a ? { x: a.offsetLeft, w: a.offsetWidth } : null)
    }
    place()
    const watch = new ResizeObserver(place)
    watch.observe(list)
    return () => watch.disconnect()
  }, [target])

  const close = () => setOpen(false)

  return (
    <header className="pointer-events-none sticky top-(--nav-top) z-50 mt-(--nav-top) -mb-[calc(var(--nav-top)+var(--nav-h))] h-(--nav-h)">
      <div
        className={cn(
          'wrap pointer-events-auto flex h-(--nav-h) items-center justify-between rounded-2xl border border-white ps-4 pe-2 backdrop-blur-[18px] backdrop-saturate-[1.4] transition-[box-shadow,background-color] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:rounded-[20px] lg:ps-5 lg:pe-2.5',
          scrolled || open ? 'bg-white shadow-lift' : 'bg-white/[.97] shadow-soft',
        )}
      >
        <a href="#top" className="justify-self-start" onClick={close}>
          <img src="/images/brand/mark.webp" alt={site.name} width={461} height={378} className="h-10 w-auto lg:h-11" />
        </a>

        <nav aria-label="القائمة" className="hidden lg:block">
          {/* pointer leaving the row returns the pill to the active link */}
          <ul ref={linksRef} className="relative flex gap-1" onPointerLeave={() => setHovered(null)}>
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 rounded-xl bg-forest/[.07] transition-[translate,width,opacity] duration-400 ease-soft"
              style={{ translate: `${pill?.x ?? 0}px 0`, width: pill?.w ?? 0, opacity: pill ? 1 : 0 }}
            />
            {site.nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={link}
                  aria-current={l.href === `#${active}` ? 'location' : undefined}
                  onPointerEnter={() => setHovered(l.href)}
                  onFocus={() => setHovered(l.href)}
                  onBlur={() => setHovered(null)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <DonateButton href={site.donateHref} tone="forest" size="sm">
            تبرّع
          </DonateButton>
          <button
            type="button"
            className="group relative size-[42px] rounded-xl border border-line bg-white lg:hidden"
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
        <nav
          aria-label="القائمة"
          className="wrap pointer-events-auto mt-2 grid origin-top gap-0.5 rounded-[18px] border border-line bg-white p-2 shadow-lift motion-safe:animate-drop lg:hidden"
        >
          {site.nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              aria-current={l.href === `#${active}` ? 'location' : undefined}
              className="rounded-xl px-3.5 py-3 text-base font-semibold text-ink active:bg-forest/[.07] aria-[current]:bg-forest/[.07] aria-[current]:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
