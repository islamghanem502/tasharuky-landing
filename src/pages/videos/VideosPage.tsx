import type { SiteContent, VideosPage as PageContent } from '@/types/content'
import VideoPlayer from '@/components/campaign/VideoPlayer'
import PageHero from '@/components/layout/PageHero'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import Button from '@/components/shared/Button'
import { useJsonLd } from '@/hooks/useJsonLd'
import { usePageMeta } from '@/hooks/usePageMeta'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cardShadow } from '@/lib/campaign'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; page: PageContent }

// Field videos: the first one large, the rest in a grid; each loads from YouTube only when played
export default function VideosPage({ site, page }: Props) {
  const { t } = useLocale()
  const paths = usePaths()
  const [first, ...rest] = page.videos
  usePageMeta(`${page.lead} — ${site.name}`, page.text)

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
        <PageHero
          crumbs={[{ label: t.videos }]}
          lead={page.lead}
          title={page.title}
          accent={page.accent}
          text={page.text}
          aside={
            <p className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-soft ring-1 ring-forest/5">{t.videoCount(page.videos.length)}</p>
          }
        />

        <section aria-label={t.videos} className="pb-[calc(var(--section-y)+var(--sheet-r))]">
          <div className="wrap relative -mt-10">
            {first && (
              <div className={cn('rounded-[28px] bg-white p-2 sm:p-3', cardShadow)}>
                <VideoPlayer id={first.id} title={first.title} poster={first.poster} />
                <h2 className="px-3 py-4 text-xl font-extrabold text-ink sm:px-4 sm:text-2xl">{first.title}</h2>
              </div>
            )}
            {rest.length > 0 && (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {rest.map((v) => (
                  <li key={v.id} className="rounded-[22px] bg-white p-2 shadow-card ring-1 ring-forest/[.04]">
                    <VideoPlayer id={v.id} title={v.title} poster={v.poster} />
                    <h2 className="line-clamp-2 px-2.5 pt-3 pb-2 text-base leading-snug font-bold text-charcoal">{v.title}</h2>
                  </li>
                ))}
              </ul>
            )}

            <div
              className={cn(
                'mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-linear-to-b from-forest to-forest-deep p-7 text-white sm:p-9',
                cardShadow,
              )}
            >
              <div className="max-w-xl">
                <h2 className="text-2xl font-extrabold">{page.cta.title}</h2>
                <p className="mt-2 text-white/85">{page.cta.text}</p>
              </div>
              <Button href={paths.campaigns} variant="gold">
                {t.campaigns}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="/videos" />
    </>
  )
}
