import type { NewsPage as PageContent, NewsPost, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import NewsCard from '@/components/shared/NewsCard'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent; page: PageContent; list: NewsPost[] }

// News: the newest post large, the rest in a grid
export default function NewsPage({ site, page, list }: Props) {
  useStaticMeta('news')
  const { t } = useLocale()
  const [first, ...rest] = list

  return (
    <>
      <SiteHeader site={site} current="/news" />
      <main id="main">
        <PageHero crumbs={[{ label: t.news }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.news} className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            <NewsCard post={first} heading="h2" featured />
            <ul className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {rest.map((p) => (
                <li key={p.id}>
                  <NewsCard post={p} heading="h2" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/news" />
    </>
  )
}
