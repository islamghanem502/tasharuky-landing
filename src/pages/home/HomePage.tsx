import SiteHeader from '@/components/layout/SiteHeader'
import { useLocale } from '@/i18n/locale'
import Hero from '@/pages/home/sections/Hero'
import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent }

export default function HomePage({ site, content }: Props) {
  const { t } = useLocale()

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:m-3 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">
        {t.skipToContent}
      </a>
      <SiteHeader site={site} />
      <main id="main">
        <Hero content={content.hero} />
      </main>
    </>
  )
}
