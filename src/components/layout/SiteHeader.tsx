import { useEffect, useState } from 'react'
import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import MobileMenu from '@/components/layout/MobileMenu'
import NavLinks from '@/components/layout/NavLinks'
import Button from '@/components/shared/Button'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'
import type { SiteContent } from '@/types/content'

type Props = { site: SiteContent }

// Site header: clear over the dark hero, a white bar after scrolling
export default function SiteHeader({ site }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLocale()
  const spy = useActiveSection(site.nav.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1)))
  const active = spy ? `#${spy}` : undefined
  const light = !scrolled && !open // white on the dark hero

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
      {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-45 bg-ink/60 motion-safe:animate-fade lg:hidden" />}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
          light ? '[--focus:var(--color-gold)]' : 'bg-white shadow-soft',
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-ink"
        >
          {t.skipToContent}
        </a>

        {open && <MobileMenu site={site} active={active} onClose={() => setOpen(false)} />}

        <div className="flex h-(--nav-h) items-center justify-between gap-2 px-(--gutter) lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <a href="#top" className="justify-self-start" onClick={() => setOpen(false)}>
            <Logo title={site.name} light={light} className="h-10 lg:h-12" />
          </a>

          <NavLinks nav={site.nav} active={active} light={light} />

          <div className="flex items-center gap-2 lg:justify-self-end">
            <LanguageLink
              className={cn(
                'grid size-11 place-items-center rounded-full pt-0.5 text-sm font-bold ring-[1.5px] transition-colors duration-300 ring-inset',
                light ? 'text-white ring-white/40 hover:bg-white hover:text-ink' : 'text-ink ring-line hover:bg-teal hover:text-white',
              )}
            />
            <Button href={site.give.href} variant={light ? 'white' : 'gold'} small className="max-lg:hidden">
              {site.give.label}
            </Button>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.closeMenu : t.menu}
              onClick={() => setOpen(!open)}
              className={cn('group relative size-11 rounded-full lg:hidden', light ? 'bg-white text-ink' : 'bg-teal text-white')}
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
