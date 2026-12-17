import type { NewsPage as PageContent, NewsPost, SiteContent } from '@/types/content'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import NewsCard from '@/components/shared/NewsCard'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent; page: PageContent; list: NewsPost[] }

// News: the newest story large, the rest in a grid
export default function NewsPage({ site, page, list }: Props) {
  const { t } = useLocale()
  const [first, ...rest] = list
  usePageMeta(`${page.lead} — ${site.name}`, page.text)

  return (
    <>
      <SiteHeader site={site} current="/news" />
      <main id="main">
        <PageHero
          crumbs={[{ label: t.news }]}
          lead={page.lead}
          title={page.title}
          accent={page.accent}
          text={page.text}
          aside={<p className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-soft ring-1 ring-forest/5">{t.newsCount(list.length)}</p>}
        />

        <section aria-label={t.news} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10">
            {first && <NewsCard post={first} heading="h2" featured />}
            {rest.length > 0 && (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {rest.map((p) => (
                  <li key={p.id}>
                    <NewsCard post={p} heading="h2" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/news" />
    </>
  )
}
