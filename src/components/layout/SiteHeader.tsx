import { useEffect, useState } from 'react'
import type { SiteContent } from '@/types/content'
import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import MobileMenu from '@/components/layout/MobileMenu'
import NavLinks from '@/components/layout/NavLinks'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; light?: boolean } // light: it starts over a green section

// Site header: clear at the top of the page, a green bar after scrolling
export default function SiteHeader({ site, light: start = false }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [past, setPast] = useState(false) // scrolled past most of the hero
  const { t } = useLocale()
  // phones: the giving button replaces the language link, until StickyGive shows its own
  const swap = past && !open
  const bar = scrolled || open
  const light = bar || start

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      setPast(window.scrollY > window.innerHeight * 0.6)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // open menu: Escape or a wider screen closes it, and the page behind does not scroll
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onWide = () => desktop.matches && setOpen(false)
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onWide)
    return () => {
      root.style.overflow = before
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      {/* dimmed page behind the phone menu; a tap closes it */}
      {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-45 bg-ink/50 motion-safe:animate-fade lg:hidden" />}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
          bar && 'bg-wall shadow-bar',
          light && '[--focus:var(--color-yellow)]',
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          {t.skipToContent}
        </a>

        {open && <MobileMenu site={site} onClose={() => setOpen(false)} />}

        <div className="relative wrap flex h-(--nav-h) items-center justify-between gap-2 lg:grid lg:gap-3 xl:gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="flex min-h-11 items-center justify-self-start" onClick={() => setOpen(false)}>
            <Logo title={site.name} light={light} className="h-8 max-[359px]:h-7 sm:h-9" />
          </Link>

          <NavLinks nav={site.nav} light={light} />

          <div className="flex items-center gap-2 lg:justify-self-end">
            <LanguageLink
              className={cn(
                'grid size-11 place-items-center rounded-full text-sm font-semibold ring-[1.5px] transition-colors duration-300 ring-inset',
                light ? 'text-white ring-white/45 hover:bg-white hover:text-green' : 'text-ink ring-line hover:bg-green hover:text-white',
                swap && 'max-lg:hidden max-lg:in-[body:has([data-bar])]:grid',
              )}
            />

            <Button
              href={site.give.href}
              light={light}
              arrowClassName="hidden"
              className={cn(
                'h-11 px-3 text-sm tight:px-2.5 tight:text-[13px] md:px-5 md:text-[15px]',
                swap ? 'max-lg:in-[body:has([data-bar])]:hidden' : 'max-lg:hidden',
              )}
            >
              {site.give.label}
            </Button>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.closeMenu : t.menu}
              onClick={() => setOpen(!open)}
              className={cn(
                'group relative size-11 rounded-full transition-colors duration-300 lg:hidden',
                light ? 'bg-white text-green' : 'bg-green text-white',
              )}
            >
              <span className="absolute inset-x-3 top-[17px] h-0.5 rounded-full bg-current transition-transform duration-250 group-aria-expanded:translate-y-1 group-aria-expanded:rotate-45" />
              <span className="absolute inset-x-3 top-[25px] h-0.5 rounded-full bg-current transition-transform duration-250 group-aria-expanded:-translate-y-1 group-aria-expanded:-rotate-45" />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
