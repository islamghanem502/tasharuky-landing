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
  inItem: (item: NavItem) => boolean // the page or section on screen is inside this item
  onClose: () => void
}

const row = 'block py-2.5 text-[22px]/[1.6] font-bold text-ivory active:text-gold aria-[current]:text-gold'

// Full screen phone menu, under the header's bar: the main pages first as plain links, then groups that fold open, then the
// button to give. Escape and the scroll lock live in SiteHeader.
export default function MobileMenu({ site, to, mark, inItem, onClose }: Props) {
  const { t } = useLocale()
  const lead = site.nav.filter((item) => item.lead).flatMap((item) => item.children ?? [])
  const rest = site.nav.filter((item) => !item.lead)

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="absolute inset-x-0 top-0 h-dvh overflow-y-auto overscroll-contain bg-crimson pt-[calc(var(--nav-h)+12px)] pb-8 motion-safe:animate-drop lg:hidden"
    >
      <LargePrint className="pointer-events-none fixed bottom-0 left-0 w-[86%] max-w-md fill-crimson-deep/45 ltr:right-0 ltr:left-auto ltr:-scale-x-100" />
      <ul className="relative wrap">
        {lead.map((l) => (
          <li key={l.href}>
            <Link href={to(l.href)} onClick={onClose} aria-current={mark(l.href)} className={row}>
              {l.label}
            </Link>
          </li>
        ))}
        {rest.map((item, i) => (
          <li key={item.label} className={cn(i === 0 && 'mt-3 border-t border-ivory/20 pt-3')}>
            {item.children ? (
              <details open={inItem(item)} className="group/fold">
                <summary className={cn(row, 'flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden')}>
                  {item.label}
                  <CaretDown aria-hidden="true" weight="bold" className="size-5 text-gold transition-transform group-open/fold:rotate-180" />
                </summary>
                <ul className="mb-2 border-s-[1.5px] border-gold/60 ps-4">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={to(c.href)}
                        onClick={onClose}
                        aria-current={mark(c.href)}
                        className="block py-2.5 text-[17px]/[1.5] font-medium text-ivory active:text-gold aria-[current]:text-gold"
                      >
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
        <li className="mt-5">
          <Button href={to(site.give.href)} variant="bright" onClick={onClose}>
            {site.give.label}
          </Button>
        </li>
      </ul>
    </nav>
  )
}
