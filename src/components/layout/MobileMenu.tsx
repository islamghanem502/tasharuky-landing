import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import type { SiteContent } from '@/types/content'

type Props = {
  site: SiteContent
  active?: string // href of the section in view
  onClose: () => void
}

// Phone menu: a card under the header. Escape, the scroll lock and the dimmed page are in SiteHeader.
export default function MobileMenu({ site, active, onClose }: Props) {
  const { t } = useLocale()

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="absolute inset-x-(--gutter) top-full mt-2 flex max-h-[calc(100dvh-var(--nav-h)-24px)] origin-top flex-col overflow-hidden rounded-3xl bg-white shadow-soft motion-safe:animate-drop lg:hidden"
    >
      <ul className="grid min-h-0 gap-0.5 overflow-y-auto overscroll-contain p-2.5">
        {site.nav.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onClose}
              aria-current={href === active ? 'location' : undefined}
              className="block rounded-full px-4 pt-3 pb-2 text-lg font-bold text-ink active:bg-mist aria-[current]:bg-wall aria-[current]:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mx-2.5 shrink-0 border-t border-line py-2.5">
        <Button href={site.give.href} onClick={onClose} className="w-full">
          {site.give.label}
        </Button>
      </div>
    </nav>
  )
}
