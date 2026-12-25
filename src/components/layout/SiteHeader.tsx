import { useEffect, useState } from 'react'
import type { SiteContent } from '@/types/content'
import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import MobileMenu from '@/components/layout/MobileMenu'
import NavLinks from '@/components/layout/NavLinks'
import Link from '@/components/shared/Link'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent }

// Header over the hero with the white logo; a light bar with the coloured logo once the page scrolls.
// The nav marks the section on screen; phones get a full screen menu.
export default function SiteHeader({ site }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLocale()
  const active = useActiveSection(site.nav.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1)))
  const light = open || !scrolled // white on the hero and on the open menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the menu is open: Escape or widening to desktop closes it, and the page behind does not scroll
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
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
        light ? '[--focus:var(--color-gold)]' : 'bg-page/95 shadow-soft backdrop-blur-md',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-ivory focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
      >
        {t.skipToContent}
      </a>

      {open && <MobileMenu site={site} onClose={() => setOpen(false)} />}

      <div className="relative wrap flex h-(--nav-h) items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="#top" className="justify-self-start" onClick={() => setOpen(false)}>
          <Logo title={site.name} light={light} className="h-11 sm:h-12" />
        </Link>

        <NavLinks links={site.nav} active={active ? `#${active}` : undefined} light={light} />

        <div className="flex items-center gap-2 lg:justify-self-end">
          <LanguageLink
            short
            className={cn(
              'grid size-11 place-items-center rounded-full text-sm font-semibold ring-[1.5px] transition-colors duration-300 ring-inset',
              light ? 'text-ivory ring-ivory/40 hover:bg-ivory hover:text-crimson' : 'text-blue ring-line hover:bg-blue hover:text-ivory',
            )}
          />

          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.closeMenu : t.menu}
            onClick={() => setOpen(!open)}
            className={cn('group relative size-11 rounded-full lg:hidden', light ? 'bg-ivory text-crimson' : 'bg-crimson text-ivory')}
          >
            <span className="absolute inset-x-3 top-[17px] h-0.5 rounded-full bg-current transition-transform duration-250 group-aria-expanded:translate-y-1 group-aria-expanded:rotate-45" />
            <span className="absolute inset-x-3 top-[25px] h-0.5 rounded-full bg-current transition-transform duration-250 group-aria-expanded:-translate-y-1 group-aria-expanded:-rotate-45" />
          </button>
        </div>
      </div>
    </header>
  )
}
