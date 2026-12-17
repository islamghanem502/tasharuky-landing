import type { Campaign, SiteContent, StoriesPage as PageContent } from '@/types/content'
import StoryCard from '@/components/campaign/StoryCard'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cardShadow, usd } from '@/lib/campaign'
import { number } from '@/lib/format'
import { cn } from '@/lib/utils'

// Columns of a card in a 6-column grid: threes in a row of 3, and a last short row shares the width
const span = (i: number, total: number) => {
  const alone = total % 3 // cards in the last row when it is not full
  const inLast = alone > 0 && i >= total - alone
  return inLast ? (alone === 1 ? 'lg:col-span-6' : 'lg:col-span-3') : 'lg:col-span-2'
}

type Props = { site: SiteContent; page: PageContent; list: Campaign[] }

// Success stories: the completed campaigns, the newest and biggest one large, then a call to join the next
export default function StoriesPage({ site, page, list }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const [first, ...rest] = list
  usePageMeta(`${page.lead} — ${site.name}`, page.text)

  const figures = [
    { value: number(list.length), label: t.completedCampaigns },
    { value: usd(list.reduce((sum, c) => sum + c.raised, 0)), label: t.raisedTotal },
    { value: number(list.reduce((sum, c) => sum + (c.donors ?? 0), 0)), label: t.contributorsLabel },
  ]

  return (
    <>
      <SiteHeader site={site} current="/stories" />
      <main id="main">
        <PageHero
          tone="gold"
          crumbs={[{ label: t.stories }]}
          lead={page.lead}
          title={page.title}
          accent={page.accent}
          text={page.text}
          aside={
            <dl className="grid grid-cols-3 rounded-[22px] bg-white py-4 shadow-soft ring-1 ring-forest/5 sm:py-5">
              {figures.map((f, i) => (
                <div key={f.label} className={cn('flex flex-col-reverse px-3 text-center sm:px-7', i > 0 && 'border-s border-line')}>
                  <dt className="mt-1 text-xs text-muted sm:text-[13px]">{f.label}</dt>
                  <dd className="text-lg font-bold text-ink tabular-nums sm:text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          }
        />

        <section aria-label={t.stories} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10">
            {first && <StoryCard c={first} heading="h2" featured />}

            {rest.length > 0 && (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
                {rest.map((c, i) => (
                  <li key={c.id} className={span(i, rest.length)}>
                    <StoryCard c={c} heading="h2" />
                  </li>
                ))}
              </ul>
            )}

            <div
              className={cn(
                'mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-linear-to-b from-gold-ink to-[#7a470a] p-7 text-white sm:p-9',
                cardShadow,
              )}
            >
              <div className="max-w-xl">
                <h2 className="text-2xl font-extrabold">{page.cta.title}</h2>
                <p className="mt-2 text-white/85">{page.cta.text}</p>
              </div>
              <Button href={paths.campaigns} variant="outline">
                {t.joinNext}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/stories" />
    </>
  )
}
