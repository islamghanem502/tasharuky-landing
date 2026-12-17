import { CalendarBlank } from '@phosphor-icons/react'
import { Navigate, useParams } from 'react-router'
import type { NewsPost, SiteContent } from '@/types/content'
import ShareButton from '@/components/campaign/ShareButton'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import NewsCard from '@/components/shared/NewsCard'
import { useJsonLd } from '@/hooks/useJsonLd'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { longDate } from '@/lib/format'
import Link from '@/components/shared/Link'

type Props = { site: SiteContent; list: NewsPost[] }

// One story. An unknown id leads back to the news.
export default function NewsPostPage({ site, list }: Props) {
  const { id } = useParams()
  const post = list.find((p) => String(p.id) === id)
  return post ? <PostView site={site} post={post} list={list} /> : <Navigate to="/news" replace />
}

function PostView({ site, post, list }: { site: SiteContent; post: NewsPost; list: NewsPost[] }) {
  const { t, locale } = useLocale()
  const paths = usePaths()
  const others = list.filter((p) => p.id !== post.id).slice(0, 3)
  usePageMeta(`${post.title} — ${site.name}`, post.excerpt)

  // search engines show it as a news result
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: locale,
    image: new URL(post.image.src, location.origin).href,
    mainEntityOfPage: location.href,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${location.origin}/images/brand/apple-touch-icon.png` } },
  })

  return (
    <>
      <SiteHeader site={site} current="/news" />
      <main id="main">
        <PageHero crumbs={[{ label: t.news, href: paths.news }, { label: post.title }]} lead={t.news} title={post.title}>
          <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-muted">
            <CalendarBlank aria-hidden="true" weight="duotone" className="size-5 text-green-ink" />
            <time dateTime={post.date}>{longDate(post.date, locale)}</time>
          </p>
        </PageHero>

        <article className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10 max-w-4xl">
            <figure className="overflow-hidden rounded-[24px] bg-smoke shadow-lift">
              <img src={post.image.src} alt={post.image.alt} className="size-full object-cover" fetchPriority="high" />
            </figure>
            <div className="mt-8 grid gap-5 text-[17px] leading-[2] text-charcoal">
              {post.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <ShareButton title={post.title} label={t.shareNews} />
              <Button href={paths.campaigns}>{t.contributeNow}</Button>
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section aria-labelledby="more-title" className="sheet section-y bg-stone">
            <div className="wrap">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="more-title" className="section-title">
                  {t.relatedNews}
                </h2>
                <Link href={paths.news} className="text-[15px] font-semibold text-green-ink underline underline-offset-4">
                  {t.allNews}
                </Link>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {others.map((p) => (
                  <li key={p.id}>
                    <NewsCard post={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <SiteFooter site={site} current="/news" />
    </>
  )
}
