import { useParams } from 'react-router'
import type { NewsPost, SiteContent } from '@/types/content'
import ShareButton from '@/components/campaign/ShareButton'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import NewsCard from '@/components/shared/NewsCard'
import PostDate from '@/components/shared/PostDate'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import NotFoundPage from '@/pages/not-found/NotFoundPage'

type Props = { site: SiteContent; list: NewsPost[] }

// One post
export default function NewsPostPage({ site, list }: Props) {
  const { id } = useParams()
  const post = list.find((p) => String(p.id) === id)
  return post ? <PostView site={site} post={post} list={list} /> : <NotFoundPage site={site} />
}

function PostView({ site, post, list }: { site: SiteContent; post: NewsPost; list: NewsPost[] }) {
  const { t } = useLocale()
  const paths = usePaths()
  const others = list.filter((p) => p.id !== post.id).slice(0, 3)
  usePageMeta(`${post.title} | ${site.name}`, post.excerpt)

  return (
    <>
      <SiteHeader site={site} current="/news" />
      <main id="main">
        <PageHero crumbs={[{ label: t.news, href: paths.news }, { label: post.title }]} title={post.title}>
          <div className="mt-3">
            <PostDate date={post.date} />
          </div>
        </PageHero>

        <article className="pb-(--section-y)">
          <div className="relative wrap -mt-8 max-w-[820px]">
            <figure className="overflow-hidden o-corners-36 bg-ivory">
              <img src={post.image.src} alt={post.image.alt} width={1200} height={800} fetchPriority="high" className="aspect-3/2 w-full object-cover" />
            </figure>
            <div className="mt-6 grid gap-4 text-[17px]/[1.95] text-pretty en:leading-[1.75]">
              {post.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <Button href={paths.campaigns} small>
                {t.browseCampaigns}
              </Button>
              <ShareButton title={post.title} label={t.shareNews} />
            </div>
          </div>
        </article>

        <section aria-labelledby="more-title" className="bg-ivory section-y">
          <div className="wrap">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="more-title" className="text-2xl/[1.4] font-bold text-ink md:text-[28px]/[1.4]">
                {t.relatedNews}
              </h2>
              <Button href={paths.news} variant="quiet" small>
                {t.allNews}
              </Button>
            </div>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {others.map((p) => (
                <li key={p.id}>
                  <NewsCard post={p} />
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
