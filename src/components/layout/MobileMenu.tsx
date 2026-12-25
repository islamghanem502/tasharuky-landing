import type { SiteContent } from '@/types/content'
import LargePrint from '@/components/brand/LargePrint'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent; onClose: () => void }

// Full screen phone menu, under the header's bar. Escape and the scroll lock live in SiteHeader.
export default function MobileMenu({ site, onClose }: Props) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <nav
      id="site-menu"
      aria-label={t.menu}
      className="absolute inset-x-0 top-0 h-dvh overflow-y-auto bg-blue pt-[calc(var(--nav-h)+24px)] motion-safe:animate-drop lg:hidden"
    >
      <LargePrint className="pointer-events-none fixed bottom-0 left-0 w-[86%] max-w-md fill-blue-deep ltr:right-0 ltr:left-auto ltr:-scale-x-100" />
      <ul className="relative wrap grid gap-2">
        {site.nav.map((l) => (
          <li key={l.href}>
            <Link href={paths.link(l.href)} onClick={onClose} className="block py-3 text-3xl font-bold text-ivory active:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
        <li className="mt-4">
          <Button href={paths.link(site.give.href)} onClick={onClose}>
            {site.give.label}
          </Button>
        </li>
      </ul>
    </nav>
  )
}
