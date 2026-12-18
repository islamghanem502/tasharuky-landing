import { CaretDown } from '@phosphor-icons/react'
import type { NavItem, SiteContent } from '@/types/content'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'

type Props = {
  site: SiteContent
  to: (href: string) => string // nav href -> router path
  mark: (href: string) => 'page' | 'location' | undefined // aria-current for a link
  inItem: (item: NavItem) => boolean // the page or section is inside this group
  onClose: () => void
}

const row = 'rounded-xl px-3.5 py-[13px] text-base font-semibold text-ink active:bg-green-pale aria-[current]:bg-green-pale'

// Phone menu, shown under the navbar. Lead groups come first as plain links, then the other groups
// fold open, then a support button and WhatsApp. The backdrop and scroll lock live in SiteHeader.
export default function MobileMenu({ site, to, mark, inItem, onClose }: Props) {
  const { t } = useLocale()
  const lead = site.nav.filter((item) => item.lead && item.children).flatMap((item) => item.children!)
  const rest = site.nav.filter((item) => !(item.lead && item.children))
  const key = (item: NavItem) => item.href ?? item.label

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="wrap pointer-events-auto mt-2 grid max-h-[calc(100dvh-var(--nav-top)-var(--nav-h)-24px)] origin-top gap-0.5 overflow-y-auto thin-scrollbar overscroll-contain rounded-[18px] border border-line/80 bg-white p-2 shadow-lift motion-safe:animate-drop lg:hidden"
    >
      {lead.map((l) => (
        <Link key={l.href} href={to(l.href)} onClick={onClose} aria-current={mark(l.href)} className={row}>
          {l.label}
        </Link>
      ))}
      <hr className="mx-3.5 my-1 border-line" />

      {rest.map((item) =>
        item.children ? (
          <details key={key(item)} open={inItem(item)} className="group/group">
            <summary className={`${row} flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden`}>
              {item.label}
              <CaretDown aria-hidden="true" weight="bold" className="size-4 transition-transform group-open/group:rotate-180" />
            </summary>
            <div className="grid gap-0.5 ps-3 pb-1">
              {item.children.map((c) => (
                <Link
                  key={c.href}
                  href={to(c.href)}
                  onClick={onClose}
                  aria-current={mark(c.href)}
                  className="rounded-xl px-3.5 py-3 text-[15px] font-medium text-muted active:bg-green-pale aria-[current]:bg-green-pale aria-[current]:text-ink"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </details>
        ) : (
          <Link key={key(item)} href={to(item.href!)} onClick={onClose} aria-current={mark(item.href!)} className={row}>
            {item.label}
          </Link>
        ),
      )}

      <div className="mt-1 grid gap-2 border-t border-line pt-3">
        <Button href={to(site.donateHref)} className="w-full justify-between">
          {t.contributeNow}
        </Button>
        <a
          href={site.contact.whatsapp}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
          className="flex items-center justify-between rounded-xl border border-line px-3.5 py-3 text-[15px] font-semibold text-ink"
        >
          {t.chatWhatsapp}
          <WhatsappIcon className="size-[22px] text-whatsapp" />
        </a>
      </div>
    </nav>
  )
}
