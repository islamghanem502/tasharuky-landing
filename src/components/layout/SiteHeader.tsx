import { useEffect, useState } from 'react'
import type { SiteContent } from '@/types/content'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import LanguageLink from '@/components/layout/LanguageLink'
import Button from '@/components/shared/Button'
import { useActiveSection } from '@/hooks/useActiveSection'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

// current: the nav link this page stands for, off the home page
type Props = { site: SiteContent; current?: string }

// each link lights in place; the current section stays lit
const link =
  'block rounded-full px-4 py-1.5 text-[15px] font-medium text-white/75 transition-colors duration-200 hover:bg-white/[.07] hover:text-white aria-[current]:bg-white/10 aria-[current]:font-semibold aria-[current]:text-white xl:px-5'
const ring = 'ring-1 ring-white/20 transition-colors duration-200 hover:bg-white/10 hover:ring-white/40'

// Header over the hero: clear at the top, dark green once the page scrolls; always dark green on other pages.
// Phones get a drop-down menu.
export default function SiteHeader({ site, current }: Props) {
  const [open, setOpen] = useState(false)
  const { t } = useLocale()
  const paths = usePaths()
  const [scrolled, setScrolled] = useState(false)
  const spy = useActiveSection(current ? [] : site.nav.map((l) => l.href.slice(1)))
  const active = current ?? `#${spy}`
  const to = (href: string) => paths.section(href, current)
  const mark = (href: string) => (href === active ? (current ? 'page' : 'location') : undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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

  const close = () => setOpen(false)
  const solid = scrolled || open || !!current

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 [&_:focus-visible]:outline-white',
        solid ? 'bg-forest/95 shadow-[0_12px_32px_-20px_rgb(1_34_25/0.9)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div
        className={cn(
          'wrap flex h-(--nav-h) items-center justify-between gap-3 border-b transition-colors duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr]',
          solid ? 'border-transparent' : 'border-white/10',
        )}
      >
        <a href={current ? paths.home : '#top'} className="justify-self-start py-1" onClick={close}>
          <img src="/images/brand/mark-white-sm.webp" alt={site.name} width={150} height={128} className="h-10 w-auto sm:h-11" />
        </a>

        <nav aria-label={t.menu} className="hidden lg:block">
          <ul className="flex gap-1">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a href={to(l.href)} className={link} aria-current={mark(l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end sm:gap-2.5">
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label={t.chatWhatsapp}
            className={cn('hidden size-10 place-items-center rounded-full lg:grid', ring)}
          >
            <WhatsappIcon className="size-[22px] text-whatsapp" />
          </a>
          <LanguageLink short className={cn('grid h-10 min-w-10 place-items-center rounded-full px-3 text-[14px] font-semibold text-white', ring)} />
          <Button href={to(site.donateHref)} small className="lg:h-10 lg:text-[14px]">
            {t.contribute}
          </Button>
          <button
            type="button"
            className={cn('group relative size-10 rounded-full lg:hidden', ring)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.closeMenu : t.menu}
            onClick={() => setOpen(!open)}
          >
            <span className="absolute inset-x-[12px] top-[15px] h-0.5 rounded-sm bg-white transition-transform duration-250 group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45" />
            <span className="absolute inset-x-[12px] top-[22px] h-0.5 rounded-sm bg-white transition-transform duration-250 group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="site-menu" aria-label={t.menu} className="wrap origin-top pt-1 pb-5 motion-safe:animate-drop lg:hidden">
          <ul className="divide-y divide-white/10">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a
                  href={to(l.href)}
                  onClick={close}
                  aria-current={mark(l.href)}
                  className="flex items-center justify-between py-3.5 text-[17px] font-medium text-white/85 aria-[current]:font-semibold aria-[current]:text-white"
                >
                  {l.label}
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-green-light opacity-0 [[aria-current]>&]:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3.5 text-[15px] font-semibold text-white"
          >
            {t.chatWhatsapp}
            <WhatsappIcon className="size-[22px] text-whatsapp" />
          </a>
        </nav>
      )}
    </header>
  )
}
