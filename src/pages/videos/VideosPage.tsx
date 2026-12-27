import type { SiteContent, VideosPage as PageContent } from '@/types/content'
import VideoPlayer from '@/components/campaign/VideoPlayer'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import CtaCard from '@/components/shared/CtaCard'
import { useJsonLd } from '@/hooks/useJsonLd'
import { useStaticMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

type Props = { site: SiteContent; page: PageContent }

// Field videos: the first one large, the rest in a grid; each loads from YouTube only when played
export default function VideosPage({ site, page }: Props) {
  useStaticMeta('videos')
  const { t } = useLocale()
  const paths = usePaths()
  const [first, ...rest] = page.videos

  useJsonLd(
    page.videos.map((v) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.title,
      description: v.title,
      thumbnailUrl: new URL(v.poster, location.origin).href,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    })),
  )

  return (
    <>
      <SiteHeader site={site} current="/videos" />
      <main id="main">
        <PageHero crumbs={[{ label: t.videos }]} lead={page.lead} title={page.title} accent={page.accent} text={page.text} />

        <section aria-label={t.videos} className="pb-(--section-y)">
          <div className="relative wrap -mt-8">
            <div className="panel p-2.5 lg:grid lg:grid-cols-[1.7fr_1fr] lg:items-center">
              <VideoPlayer id={first.id} title={first.title} poster={first.poster} />
              <h2 className="px-2.5 pt-3.5 pb-2 text-lg/[1.5] font-bold text-ink lg:px-10 lg:text-[28px]/[1.45]">{first.title}</h2>
            </div>
            <ul className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {rest.map((v) => (
                <li key={v.id} className="panel p-2.5">
                  <VideoPlayer id={v.id} title={v.title} poster={v.poster} />
                  <h2 className="px-2.5 pt-3 pb-2 text-[17px]/[1.55] font-bold text-ink">{v.title}</h2>
                </li>
              ))}
            </ul>

            <CtaCard cta={page.cta}>
              <Button href={paths.campaigns} variant="bright" small>
                {t.browseCampaigns}
              </Button>
            </CtaCard>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/videos" />
    </>
  )
}
