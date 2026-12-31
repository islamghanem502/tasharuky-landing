import { CaretDown } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  site: SiteContent
  onClose: () => void
}

const row = 'block w-full cursor-pointer rounded-full px-4 py-2.5 text-base/[1.6] font-semibold text-start text-ink active:bg-mist'

// Phone menu: a card under the header. Groups open one at a time.
// Escape, the scroll lock and the dimmed page are in SiteHeader.
export default function MobileMenu({ site, onClose }: Props) {
  const { t } = useLocale()

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="absolute inset-x-(--gutter) top-full mt-2 flex max-h-[calc(100dvh-var(--nav-h)-24px)] origin-top flex-col overflow-hidden panel motion-safe:animate-drop lg:hidden"
    >
      <ul className="relative grid min-h-0 gap-0.5 overflow-y-auto overscroll-contain p-2.5 no-bar">
        {site.nav.map((item) => (
          <li key={item.label}>
            {item.children ? (
              <details name="site-menu" className="group/fold">
                <summary className={cn(row, 'flex list-none items-center justify-between [&::-webkit-details-marker]:hidden')}>
                  {item.label}
                  <CaretDown aria-hidden="true" weight="bold" className="size-4 text-night transition-transform group-open/fold:rotate-180" />
                </summary>
                <ul className="ms-4 mb-1 grid gap-0.5 border-s-[1.5px] border-gold/60 ps-1.5">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      <Link href={c.href} onClick={onClose} className={cn(row, 'text-[15px]/[1.6] font-medium')}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link href={item.href} onClick={onClose} className={row}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
      <div className="relative mx-2.5 shrink-0 border-t border-line py-2.5">
        <Button href={site.give.href} onClick={onClose} className="w-full justify-between">
          {site.give.label}
        </Button>
      </div>
    </nav>
  )
}
