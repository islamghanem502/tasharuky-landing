import { useEffect, useState } from 'react'
import type { NavItem, NavLink, SiteContent } from '@/types/content'
import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import MobileMenu from '@/components/layout/MobileMenu'
import NavLinks from '@/components/layout/NavLinks'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useActiveSection } from '@/hooks/useActiveSection'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  site: SiteContent
  current?: string // the nav link this page stands for, off the home page
  dark?: boolean // the ground at the top of the page is dark: white logo and links until the page scrolls
  give?: boolean // false on the pages that have their own button to give
}

const linksOf = (item: NavItem): NavLink[] => item.children ?? (item.href ? [{ label: item.label, href: item.href }] : [])

// Header over the top of the page; a light bar once the page scrolls. The nav marks the current page, or the section on screen
// at home; phones get a menu that drops from the bar. The button to give is always there on computers; on phones it takes the
// language's place once the top of the page is behind.
export default function SiteHeader({ site, current, dark, give = true }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [past, setPast] = useState(false) // most of the hero is behind
  const { t } = useLocale()
  const paths = usePaths()
  const sections = site.nav.flatMap(linksOf).filter((l) => l.href.startsWith('#'))
  const spy = useActiveSection(current ? [] : sections.map((l) => l.href.slice(1)))
  const active = current ?? (spy ? `#${spy}` : undefined)
  const to = (href: string) => paths.link(href, current)
  const mark = (href: string) => (href === active ? (current ? 'page' : 'location') : undefined)
  const inItem = (item: NavItem) => linksOf(item).some((l) => l.href === active)
  const swap = give && past && !open // on phones the button to give is in the bar
  const bar = scrolled || open
  const light = !!dark && !bar // white on a dark top

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      setPast(window.scrollY > window.innerHeight * 0.6)
    }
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
    <>
      {/* dims the page behind the phone menu, and a tap on it closes the menu */}
      {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-45 bg-ink/50 motion-safe:animate-fade lg:hidden" />}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
          light && '[--focus:var(--color-gold)]',
          bar && (open ? 'bg-page' : 'bg-page/95 shadow-soft backdrop-blur-md'),
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-ivory focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          {t.skipToContent}
        </a>

        {open && <MobileMenu site={site} to={to} mark={mark} inItem={inItem} onClose={() => setOpen(false)} />}

        <div className="relative wrap flex h-(--nav-h) items-center justify-between gap-2 lg:grid lg:gap-3 xl:gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link href={current ? paths.home : '#top'} className="justify-self-start" onClick={() => setOpen(false)}>
            <Logo title={site.name} light={light} className={cn('h-11 sm:h-12', swap && 'tight:h-9')} />
          </Link>

          <NavLinks nav={site.nav} to={to} mark={mark} inItem={inItem} light={light} />

          <div className="flex items-center gap-2 lg:justify-self-end">
            <LanguageLink
              short
              className={cn(
                'grid size-11 place-items-center rounded-full text-sm font-semibold ring-[1.5px] transition-colors duration-300 ring-inset',
                light ? 'text-ivory ring-ivory/40 hover:bg-ivory hover:text-crimson' : 'text-ink ring-line hover:bg-crimson hover:text-ivory',
                swap && 'max-lg:hidden',
              )}
            />

            {give && (
              <Button
                href={to(site.give.href)}
                arrowClassName="hidden"
                className={cn(
                  'h-11 px-3 text-sm tight:px-3 tight:text-sm md:px-5 md:text-[15px]',
                  light && 'bg-ivory text-crimson hover:bg-gold hover:text-ink',
                  !swap && 'max-lg:hidden',
                )}
              >
                <span className="lg:hidden">{site.give.short}</span>
                <span className="max-lg:hidden">{site.give.label}</span>
              </Button>
            )}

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
    </>
  )
}
