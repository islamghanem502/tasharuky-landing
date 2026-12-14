import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { SiteContent } from '@/types/content'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import LanguageLink from '@/components/layout/LanguageLink'
import Button from '@/components/shared/Button'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent }

const link =
  'relative z-[1] block rounded-[10px] px-3.5 py-2 text-[15px] font-medium text-ink/75 transition-colors duration-200 hover:text-forest aria-[current]:font-semibold aria-[current]:text-forest xl:px-4'

// Sticky navbar. Phones get a drop-down menu.
export default function SiteHeader({ site }: Props) {
  const [open, setOpen] = useState(false)
  const { t } = useLocale()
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

  // move the pill under the link; re-measure on resize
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
          'wrap pointer-events-auto flex h-(--nav-h) items-center justify-between rounded-2xl bg-white ps-3.5 pe-2 ring-1 ring-forest/[.07] transition-shadow duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:rounded-[18px] lg:ps-5 lg:pe-2.5',
          scrolled || open ? 'shadow-lift' : 'shadow-soft',
        )}
      >
        <a href="#top" className="justify-self-start py-1" onClick={close}>
          <img src="/images/brand/mark.webp" alt={site.name} width={470} height={402} className="h-9 w-auto lg:h-12" />
        </a>

        <nav aria-label={t.menu} className="hidden lg:block">
          {/* pill returns to the active link */}
          <ul ref={linksRef} className="relative flex" onPointerLeave={() => setHovered(null)}>
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 rounded-[10px] bg-forest/[.07] transition-[translate,width,opacity] duration-400 ease-soft"
              style={{
                translate: `${pill?.x ?? 0}px 0`,
                width: pill?.w ?? 0,
                opacity: pill ? 1 : 0,
              }}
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
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label={t.chatWhatsapp}
            className="hidden size-11 place-items-center rounded-xl text-forest ring-1 ring-line transition-colors hover:bg-forest-soft hover:ring-forest/20 lg:grid"
          >
            <WhatsappIcon className="size-[22px] text-whatsapp" />
          </a>
          <LanguageLink
            short
            className="grid h-10 min-w-10 place-items-center rounded-xl px-2.5 text-[14px] font-semibold text-forest ring-1 ring-line transition-colors hover:bg-forest-soft hover:ring-forest/20 lg:h-11 lg:min-w-11"
          />
          <Button href={site.donateHref} variant="forest" small>
            {t.contribute}
          </Button>
          <button
            type="button"
            className="group relative size-10 rounded-xl bg-white ring-1 ring-line lg:hidden"
            aria-expanded={open}
            aria-label={t.menu}
            onClick={() => setOpen(!open)}
          >
            <span className="absolute inset-x-[11px] top-[15px] h-0.5 rounded-sm bg-ink transition-transform duration-250 group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45" />
            <span className="absolute inset-x-[11px] top-[22px] h-0.5 rounded-sm bg-ink transition-transform duration-250 group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label={t.menu}
          className="wrap pointer-events-auto mt-2 origin-top rounded-[18px] bg-white p-2 shadow-lift ring-1 ring-forest/[.07] motion-safe:animate-drop lg:hidden"
        >
          <div className="grid gap-0.5">
            {site.nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                aria-current={l.href === `#${active}` ? 'location' : undefined}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-ink active:bg-forest/[.07] aria-[current]:bg-forest/[.07] aria-[current]:font-semibold aria-[current]:text-forest"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-between rounded-xl bg-forest-soft px-3.5 py-3 text-[15px] font-semibold text-forest"
          >
            {t.chatWhatsapp}
            <WhatsappIcon className="size-[22px] text-whatsapp" />
          </a>
        </nav>
      )}
    </header>
  )
}
