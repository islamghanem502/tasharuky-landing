import type { SiteContent } from '@/types/content'
import { fingerprint } from '@/components/brand/paths'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useNoIndex } from '@/hooks/useNoIndex'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

// Any address the site does not have, and a campaign, story, post or policy that is gone. The zero of 404 is the
// logo's symbol: a print in the shape of an O. The server answers it with a real 404 (404.html).
export default function NotFoundPage({ site }: { site: SiteContent }) {
  const { t } = useLocale()
  const paths = usePaths()
  usePageMeta(`${t.notFoundTitle} | ${site.name}`)
  useNoIndex()

  return (
    <>
      <SiteHeader site={site} />
      <main id="main" className="bg-ivory">
        <div className="wrap flex min-h-[78svh] flex-col items-center justify-center pt-[calc(var(--nav-h)+24px)] pb-14 text-center">
          <p
            aria-hidden="true"
            dir="ltr"
            className="flex items-center gap-3 text-[clamp(6.5rem,20vw,12rem)] leading-none font-bold text-ink select-none sm:gap-5"
          >
            4
            <svg viewBox="0 0 100 102" className="h-[.82em] w-auto fill-crimson">
              {fingerprint.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
            4
          </p>
          <h1 className="mt-5 text-[clamp(1.625rem,3.4vw,2.5rem)] leading-[1.4] font-bold text-ink">{t.notFoundTitle}</h1>
          <p className="mt-2 max-w-[30em] text-base/[1.8] text-pretty">{t.notFoundText}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href={paths.campaigns}>{t.browseCampaigns}</Button>
            <Button href={paths.home} variant="quiet">
              {t.home}
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter site={site} />
    </>
  )
}
