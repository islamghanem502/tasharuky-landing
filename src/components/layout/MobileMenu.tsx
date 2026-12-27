import { CaretDown } from '@phosphor-icons/react'
import type { NavItem, SiteContent } from '@/types/content'
import LargePrint from '@/components/brand/LargePrint'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import WhatsAppLogo from '@/components/shared/WhatsAppLogo'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  site: SiteContent
  to: (href: string) => string // nav href -> address
  mark: (href: string) => 'page' | 'location' | undefined // aria-current of a link
  inItem: (item: NavItem) => boolean // the page or section on screen is inside this item
  onClose: () => void
}

const row = 'block rounded-full px-4 py-2.5 text-base/[1.6] font-semibold text-ink active:bg-ivory aria-[current]:bg-crimson aria-[current]:text-ivory'

// Phone menu: a card that drops from the header's bar, over the dimmed page. The main pages come first as plain links, then
// groups that fold open one at a time. The button to give and WhatsApp stay in sight under them. The dimmed page, Escape and the scroll lock live in SiteHeader.
export default function MobileMenu({ site, to, mark, inItem, onClose }: Props) {
  const { t } = useLocale()
  const lead = site.nav.filter((item) => item.lead).flatMap((item) => item.children ?? [])
  const rest = site.nav.filter((item) => !item.lead)
  const { whatsapp } = site.contact

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="absolute inset-x-(--gutter) top-full mt-2 flex max-h-[calc(100dvh-var(--nav-h)-24px)] origin-top flex-col overflow-hidden panel motion-safe:animate-drop lg:hidden"
    >
      <LargePrint className="pointer-events-none absolute bottom-0 left-0 w-[62%] max-w-xs fill-crimson/[.05] ltr:right-0 ltr:left-auto ltr:-scale-x-100" />
      <ul className="relative grid min-h-0 gap-0.5 overflow-y-auto overscroll-contain p-2.5 no-bar">
        {lead.map((l) => (
          <li key={l.href}>
            <Link href={to(l.href)} onClick={onClose} aria-current={mark(l.href)} className={row}>
              {l.label}
            </Link>
          </li>
        ))}
        {rest.map((item, i) => (
          <li key={item.label} className={cn(i === 0 && 'mt-1.5 border-t border-line pt-1.5')}>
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
      <div className="relative mx-2.5 grid shrink-0 gap-2 border-t border-line py-2.5 [@media(max-height:480px)]:grid-cols-2">
        <Button href={to(site.give.href)} onClick={onClose} className="w-full justify-between">
          {site.give.label}
        </Button>
        <Link
          href={to(whatsapp.href)}
          onClick={onClose}
          className="flex min-h-12 items-center justify-between rounded-full bg-white ps-5 pe-3.5 text-[15px] font-semibold text-ink ring-[1.5px] ring-line ring-inset active:bg-ivory"
        >
          {whatsapp.label}
          <WhatsAppLogo className="size-7" />
        </Link>
      </div>
    </nav>
  )
}
