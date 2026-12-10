import type { SiteContent } from '@/types/content'
import DonateButton from '@/components/shared/DonateButton'

type Props = { site: SiteContent }

// Top bar on the dark hero: light logo, section links, donate.
export default function SiteHeader({ site }: Props) {
  return (
    <header className="bg-forest text-cream">
      <nav aria-label="الرئيسية" className="wrap flex h-20 items-center justify-between gap-6 lg:h-24">
        <a href="/" className="shrink-0">
          <img src="/images/brand/mark-light.webp" alt={site.name} width={461} height={378} className="h-12 w-auto lg:h-14" />
        </a>

        <ul className="hidden items-center gap-8 text-[15px] text-cream/80 lg:flex">
          {site.nav.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-cream">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <DonateButton href={site.donateHref} size="sm">
          تبرّع
        </DonateButton>
      </nav>
    </header>
  )
}
