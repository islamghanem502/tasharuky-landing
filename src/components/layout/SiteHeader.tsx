import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import type { NavItem, NavLink, SiteContent } from '@/types/content'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import LanguageLink from '@/components/layout/LanguageLink'
import Button from '@/components/shared/Button'
import { useActiveSection } from '@/hooks/useActiveSection'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'
import Link from '@/components/shared/Link'

// current: the nav link this page stands for, off the home page
type Props = { site: SiteContent; current?: string }

const link =
  'relative z-[1] block rounded-xl px-4 py-[9px] text-[15px] font-semibold text-muted transition-colors duration-200 hover:text-ink aria-[current]:text-ink xl:px-[18px]'
const square = 'border border-line bg-white transition-colors duration-200 hover:border-green/40 hover:bg-green-pale'

// where the pill sits under a link; glide: move there, or appear in place
type Pill = { x: number; w: number; on: boolean; glide: boolean }

// A group is keyed by its label, a link by its href
const keyOf = (item: NavItem) => item.href ?? item.label
const linksOf = (item: NavItem): NavLink[] => item.children ?? (item.href ? [{ label: item.label, href: item.href }] : [])

// Floating navbar. The active link follows the section on screen (home) or the current page.
// A pill slides under the hovered or active link; groups open a drop-down; phones get a menu.
export default function SiteHeader({ site, current }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const { t } = useLocale()
  const paths = usePaths()
  const hashes = site.nav.flatMap(linksOf).filter((l) => l.href.startsWith('#'))
  const spy = useActiveSection(current ? [] : hashes.map((l) => l.href.slice(1)))
  const active = current ?? (spy ? `#${spy}` : undefined)
  const to = (href: string) => paths.link(href, current)
  const mark = (href: string) => (href === active ? (current ? 'page' : 'location') : undefined)
  const inItem = (item: NavItem) => linksOf(item).some((l) => l.href === active)
  const markItem = (item: NavItem) => (inItem(item) ? (current ? 'page' : 'location') : undefined)
  const activeItem = site.nav.find(inItem)
  const navRef = useRef<HTMLElement>(null)
  const [pill, setPill] = useState<Pill>({ x: 0, w: 0, on: false, glide: false })

  // stronger shadow after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the menu
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // back to the active link when the pointer leaves the links
  useEffect(() => {
    const nav = navRef.current
    const leave = () => setHovered(null)
    nav?.addEventListener('mouseleave', leave)
    return () => nav?.removeEventListener('mouseleave', leave)
  }, [])

  // move the pill under the hovered or active link
  const target = hovered ?? (activeItem && keyOf(activeItem))
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const place = (glide: boolean) => {
      const el = [...nav.querySelectorAll<HTMLElement>('[data-key]')].find((e) => e.dataset.key === target)
      const box = nav.getBoundingClientRect()
      const at = el?.getBoundingClientRect()
      setPill((p) => (at ? { x: at.left - box.left, w: at.width, on: true, glide: glide && p.on } : { ...p, on: false, glide: false }))
    }
    place(true)
    // widths change with fonts and screen size; skip the first call, which comes right away
    let first = true
    const watch = new ResizeObserver(() => (first ? (first = false) : place(false)))
    watch.observe(nav)
    return () => watch.disconnect()
  }, [target])

  const close = () => setOpen(false)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-(--nav-top) z-50">
      {/* first stop for keyboard users: jumps past the menu */}
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-ink focus:shadow-lift"
      >
        {t.skipToContent}
      </a>
      <div
        className={cn(
          'wrap pointer-events-auto flex h-(--nav-h) items-center justify-between gap-3 rounded-2xl border border-line/80 ps-3 pe-2 backdrop-blur-[18px] backdrop-saturate-[1.6] transition-[box-shadow,background-color] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:rounded-[20px] lg:ps-[18px] lg:pe-2.5',
          scrolled || open ? 'bg-white/92 shadow-lift' : 'bg-white/85 shadow-soft',
        )}
      >
        <Link href={current ? paths.home : '#top'} className="justify-self-start" onClick={close}>
          <img src="/images/brand/mark-green-sm.webp" alt={site.name} width={150} height={128} className="h-9 w-auto lg:h-10" />
        </Link>

        <nav ref={navRef} aria-label={t.menu} className="relative hidden lg:block">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-xl bg-green-pale"
            style={{
              width: pill.w,
              transform: `translateX(${pill.x}px)`,
              opacity: pill.on ? 1 : 0,
              transition: pill.glide
                ? 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1), width 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms'
                : 'opacity 200ms',
            }}
          />
          <ul className="flex gap-1">
            {site.nav.map((item) => (
              <li key={keyOf(item)} className="group/menu relative">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      data-key={keyOf(item)}
                      aria-haspopup="true"
                      onMouseEnter={() => setHovered(keyOf(item))}
                      aria-current={markItem(item)}
                      className={cn(link, 'flex items-center gap-1.5')}
                    >
                      {item.label}
                      <CaretDown
                        aria-hidden="true"
                        weight="bold"
                        className="size-3 transition-transform duration-200 group-focus-within/menu:rotate-180 group-hover/menu:rotate-180"
                      />
                    </button>
                    {/* pt-2 keeps the pointer inside the group on its way down */}
                    <div className="invisible absolute start-0 top-full z-10 min-w-60 translate-y-1 pt-2 opacity-0 transition-[opacity,translate,visibility] duration-200 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
                      <ul className="grid gap-0.5 rounded-2xl border border-line/80 bg-white p-1.5 shadow-lift">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={to(c.href)}
                              aria-current={mark(c.href)}
                              className="block rounded-xl px-3.5 py-2.5 text-[14.5px] font-semibold text-muted transition-colors hover:bg-green-pale hover:text-ink aria-[current]:bg-green-pale aria-[current]:text-ink"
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
                    data-key={keyOf(item)}
                    onMouseEnter={() => setHovered(keyOf(item))}
                    className={link}
                    aria-current={mark(item.href!)}
                  >
                    {item.label}
                  </Link>
                )}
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
            className={cn('hidden size-[42px] place-items-center rounded-xl lg:grid', square)}
          >
            <WhatsappIcon className="size-[22px] text-whatsapp" />
          </a>
          <LanguageLink short className={cn('grid h-[42px] min-w-[42px] place-items-center rounded-xl px-3 text-[14px] font-bold text-ink', square)} />
          <Button href={to(site.donateHref)} small>
            {t.contribute}
          </Button>
          <button
            type="button"
            className={cn('group relative size-[42px] rounded-xl lg:hidden', square)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.closeMenu : t.menu}
            onClick={() => setOpen(!open)}
          >
            <span className="absolute inset-x-3 top-4 h-0.5 rounded-sm bg-forest transition-transform duration-250 group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45" />
            <span className="absolute inset-x-3 top-[23px] h-0.5 rounded-sm bg-forest transition-transform duration-250 group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="site-menu"
          aria-label={t.menu}
          className="wrap pointer-events-auto mt-2 grid max-h-[calc(100dvh-var(--nav-top)-var(--nav-h)-24px)] origin-top gap-0.5 overflow-y-auto rounded-[18px] border border-line/80 bg-white p-2 shadow-lift motion-safe:animate-drop lg:hidden"
        >
          {site.nav.map((item) =>
            item.children ? (
              <details key={keyOf(item)} open={inItem(item)} className="group/group">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3.5 py-[13px] text-base font-semibold text-ink active:bg-green-pale [&::-webkit-details-marker]:hidden">
                  {item.label}
                  <CaretDown aria-hidden="true" weight="bold" className="size-4 transition-transform group-open/group:rotate-180" />
                </summary>
                <div className="grid gap-0.5 ps-3 pb-1">
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={to(c.href)}
                      onClick={close}
                      aria-current={mark(c.href)}
                      className="rounded-xl px-3.5 py-3 text-[15px] font-medium text-muted active:bg-green-pale aria-[current]:bg-green-pale aria-[current]:text-ink"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={keyOf(item)}
                href={to(item.href!)}
                onClick={close}
                aria-current={mark(item.href!)}
                className="rounded-xl px-3.5 py-[13px] text-base font-semibold text-ink active:bg-green-pale active:text-ink aria-[current]:bg-green-pale aria-[current]:text-ink"
              >
                {item.label}
              </Link>
            ),
          )}
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={close}
            className="mt-1 flex items-center justify-between rounded-xl border border-line px-3.5 py-3 text-[15px] font-semibold text-ink"
          >
            {t.chatWhatsapp}
            <WhatsappIcon className="size-[22px] text-whatsapp" />
          </a>
        </nav>
      )}
    </header>
  )
}
