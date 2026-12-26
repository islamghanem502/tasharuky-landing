import { ArrowLeft } from '@phosphor-icons/react'
import type { Field, SectorsPage as PageContent, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import CtaCard from '@/components/shared/CtaCard'
import FieldIcon from '@/components/shared/FieldIcon'
import Link from '@/components/shared/Link'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent; page: PageContent }

// The fields we work in, each one leading to its campaigns
export default function SectorsPage({ site, page }: Props) {
  useStaticMeta('sectors')
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <>
      <SiteHeader site={site} current="/sectors" />
      <main id="main">
        <PageHero crumbs={[{ label: t.sectors }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.sectors} className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {page.sectors.map((s) => (
                <li key={s.id}>
                  <SectorCard sector={s} />
                </li>
              ))}
            </ul>

            <CtaCard cta={page.cta}>
              <Button href={paths.campaigns} variant="bright" small>
                {t.allCampaigns}
              </Button>
              <Button href={paths.contact} variant="ghost" small>
                {t.contactUs}
              </Button>
            </CtaCard>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/sectors" />
    </>
  )
}

function SectorCard({ sector }: { sector: Field }) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <article className="group/card relative flex h-full gap-4 panel p-4 sm:flex-col sm:p-5">
      <span className="grid size-13 shrink-0 place-items-center sm:size-14 o-corners-full bg-crimson/[.07] text-crimson">
        <FieldIcon id={sector.id} className="size-7" />
      </span>
      <div className="flex flex-1 flex-col items-start">
        <h2 className="text-lg font-bold text-ink">{sector.title}</h2>
        <p className="mt-0.5 mb-2 text-[15px]/[1.75] text-pretty sm:mb-4">{sector.text}</p>
        <Link
          href={paths.campaignsIn(sector.id)}
          className="mt-auto inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-crimson after:absolute after:inset-0 after:o-corners-26 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-(--focus,var(--color-blue))"
        >
          {t.viewCampaigns}
          <span className="sr-only">: {sector.title}</span>
          <ArrowLeft
            aria-hidden="true"
            weight="bold"
            className="size-4 transition-transform duration-300 group-hover/card:-translate-x-1 ltr:-scale-x-100 ltr:group-hover/card:translate-x-1"
          />
        </Link>
      </div>
    </article>
  )
}
