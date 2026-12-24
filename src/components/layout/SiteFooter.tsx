import { ArrowUp, Globe } from '@phosphor-icons/react'
import type { SiteContent } from '@/types/content'
import LargePrint from '@/components/brand/LargePrint'
import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent }

const link = 'text-ivory/80 transition-colors hover:text-ivory'
const year = new Date().getFullYear()

// Footer, like the closing page of the guide: the slogan on blue with a tonal print in the corner
export default function SiteFooter({ site }: Props) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <footer className="relative isolate overflow-hidden bg-blue text-ivory [--focus:var(--color-gold)]">
      <LargePrint className="absolute right-0 bottom-0 -z-10 w-[78%] max-w-[520px] -scale-x-100 fill-blue-deep ltr:right-auto ltr:left-0 ltr:scale-x-100" />

      <p className="wrap pt-24 pb-20 text-center text-[clamp(1.75rem,5vw,4rem)] leading-[1.6] font-bold text-balance md:pt-36 md:pb-32 en:leading-tight">
        <span className="text-gold">{site.slogan.lead}</span> {site.slogan.rest}
      </p>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-8 border-t border-ivory/20 py-10">
        <Logo title={site.name} light className="h-14" />
        <nav aria-label={t.siteLinks}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={paths.link(l.href)} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pb-8 text-sm">
        <p className="text-ivory/80">
          © <span dir="ltr">{year}</span> {t.rights(site.name)}
        </p>
        <div className="flex items-center gap-6">
          <LanguageLink icon={<Globe aria-hidden="true" className="size-4" />} className={`inline-flex items-center gap-1.5 ${link}`} />
          <a href="#top" className={`inline-flex items-center gap-1.5 ${link}`}>
            {t.backToTop}
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
