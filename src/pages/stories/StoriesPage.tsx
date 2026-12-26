import type { Campaign, SiteContent, StoriesPage as PageContent } from '@/types/content'
import StoryCard from '@/components/campaign/StoryCard'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import CtaCard from '@/components/shared/CtaCard'
import Figures from '@/components/shared/Figures'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { money, number } from '@/lib/format'

type Props = { site: SiteContent; page: PageContent; list: Campaign[] }

// Success stories: the completed campaigns, the first one large, then a call to join the next
export default function StoriesPage({ site, page, list }: Props) {
  useStaticMeta('stories')
  const { t } = useLocale()
  const paths = usePaths()
  const [first, ...rest] = list

  const figures = [
    { value: number(list.length), label: t.completedCampaigns },
    { value: money(list.reduce((sum, c) => sum + c.raised, 0)), label: t.raisedTotal },
    { value: number(list.reduce((sum, c) => sum + c.donors, 0)), label: t.contributorsLabel },
  ]

  return (
    <>
      <SiteHeader site={site} current="/stories" />
      <main id="main">
        <PageHero
          crumbs={[{ label: t.stories }]}
          lead={page.lead}
          title={page.title}
          accent={page.accent}
          text={page.text}
          aside={<Figures list={figures} />}
        />

        <section aria-label={t.stories} className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            <StoryCard c={first} heading="h2" featured />
            <ul className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {rest.map((c) => (
                <li key={c.id}>
                  <StoryCard c={c} heading="h2" />
                </li>
              ))}
            </ul>

            <CtaCard cta={page.cta}>
              <Button href={paths.campaigns} variant="bright" small>
                {t.joinNext}
              </Button>
            </CtaCard>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/stories" />
    </>
  )
}
