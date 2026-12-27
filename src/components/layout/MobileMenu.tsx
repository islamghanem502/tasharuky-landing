import { CaretDown } from '@phosphor-icons/react'
import type { NavItem, SiteContent } from '@/types/content'
import LargePrint from '@/components/brand/LargePrint'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  site: SiteContent
  to: (href: string) => string // nav href -> address
  mark: (href: string) => 'page' | 'location' | undefined // aria-current of a link
  inItem: (item: NavItem) => boolean // holds the current page or section
  onClose: () => void
}

const row = 'block rounded-full px-4 py-2.5 text-base/[1.6] font-semibold text-ink active:bg-ivory aria-[current]:bg-crimson aria-[current]:text-ivory'

// Phone menu: a card under the header. Groups open one at a time.
// Escape, the scroll lock and the dimmed page are in SiteHeader.
export default function MobileMenu({ site, to, mark, inItem, onClose }: Props) {
  const { t } = useLocale()
  const items = site.nav.flatMap((item): NavItem[] => (item.flat && item.children ? item.children : [item]))

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="absolute inset-x-(--gutter) top-full mt-2 flex max-h-[calc(100dvh-var(--nav-h)-24px)] origin-top flex-col overflow-hidden panel motion-safe:animate-drop lg:hidden"
    >
      <LargePrint className="pointer-events-none absolute bottom-0 left-0 w-[62%] max-w-xs fill-crimson/[.05] ltr:right-0 ltr:left-auto ltr:-scale-x-100" />
      <ul className="relative grid min-h-0 gap-0.5 overflow-y-auto overscroll-contain p-2.5 no-bar">
        {items.map((item) => (
          <li key={item.label}>
            {item.children ? (
              <details name="site-menu" open={inItem(item)} className="group/fold">
                <summary className={cn(row, 'flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden')}>
                  {item.label}
                  <CaretDown aria-hidden="true" weight="bold" className="size-4 text-crimson transition-transform group-open/fold:rotate-180" />
                </summary>
                <ul className="ms-4 mb-1 grid gap-0.5 border-s-[1.5px] border-gold/60 ps-1.5">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={to(c.href)} onClick={onClose} aria-current={mark(c.href)} className={cn(row, 'text-[15px]/[1.6] font-medium')}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link href={to(item.href!)} onClick={onClose} aria-current={mark(item.href!)} className={row}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
      <div className="relative mx-2.5 shrink-0 border-t border-line py-2.5">
        <Button href={to(site.give.href)} onClick={onClose} className="w-full justify-between">
          {site.give.label}
        </Button>
      </div>
    </nav>
  )
}
