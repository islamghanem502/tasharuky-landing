import { ArrowLeft } from '@phosphor-icons/react'
import type { Sector, SectorsPage as PageContent, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'
import { cardShadow } from '@/lib/campaign'
import Link from '@/components/shared/Link'

type Props = { site: SiteContent; page: PageContent }

// The fields we work in. A sector with a campaign filter links to its campaigns.
export default function SectorsPage({ site, page }: Props) {
  useStaticMeta('sectors')
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <>
      <SiteHeader site={site} current="/sectors" />
      <main id="main">
        <PageHero crumbs={[{ label: t.sectors }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.sectors} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap">
            <ul className="relative -mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {page.sectors.map((s, i) => (
                <li key={s.id}>
                  <SectorCard sector={s} n={i + 1} />
                </li>
              ))}
            </ul>

            <div className={`mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[28px] panel-deep p-7 text-white sm:p-9 ${cardShadow}`}>
              <div className="max-w-xl">
                <h2 className="text-2xl font-extrabold">{page.cta.title}</h2>
                <p className="mt-2 text-white/75">{page.cta.text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href={paths.campaigns} variant="gold">
                  {t.allCampaigns}
                </Button>
                <Button href={paths.contact} variant="ghost">
                  {t.contactUs}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/sectors" />
    </>
  )
}

function SectorCard({ sector, n }: { sector: Sector; n: number }) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <article className="flex h-full flex-col rounded-[22px] bg-white p-6 shadow-card ring-1 ring-forest/[.04]">
      <div className="flex items-start justify-between">
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-green-pale text-green-ink">
          <BrandIcon name={sector.icon} size={30} />
        </span>
        <span aria-hidden="true" className="text-3xl font-extrabold text-forest/10 tabular-nums">
          {String(n).padStart(2, '0')}
        </span>
      </div>
      <h2 className="mt-5 text-xl font-bold text-ink">{sector.title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{sector.text}</p>
      {sector.field && (
        <Link
          href={paths.campaignsIn(sector.field)}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-bold text-green-ink underline-offset-[6px] hover:underline"
        >
          {t.viewCampaigns}
          <ArrowLeft aria-hidden="true" weight="bold" className="size-4 ltr:rotate-180" />
        </Link>
      )}
    </article>
  )
}
