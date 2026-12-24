import { lazy, Suspense } from 'react'
import { Navigate, NavLink, useParams } from 'react-router'
import type { HomeContent, SiteContent } from '@/types/content'
import SiteHeader from '@/components/layout/SiteHeader'
import { useLocale } from '@/i18n/locale'
import Hero, { type HeroArt } from '@/pages/home/sections/Hero'

type Props = { site: SiteContent; content: HomeContent }

// Every hero of this branch, at /ideas/<id>
const ideas: Record<string, { name: { ar: string; en: string }; art: HeroArt }> = {
  pills: { name: { ar: 'الكبسولات', en: 'Pills' }, art: lazy(() => import('@/pages/home/sections/art/PillWindows')) },
  print: { name: { ar: 'بصمة الدليل', en: "Guide's print" }, art: lazy(() => import('@/pages/home/sections/art/PrintSlides')) },
  touch: { name: { ar: 'المعتمدة', en: 'Chosen' }, art: lazy(() => import('@/pages/home/sections/art/TouchPrint')) },
  stamp: { name: { ar: 'الركن', en: 'Corner' }, art: lazy(() => import('@/pages/home/sections/art/StampPrint')) },
}

// The heroes one by one, with a switch between them
export default function IdeasPage({ site, content }: Props) {
  const { locale } = useLocale()
  const { id = '' } = useParams()
  const idea = ideas[id]
  if (!idea) return <Navigate to="/ideas/pills" replace />

  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Suspense>
          <Hero key={id} hero={content.hero} slogan={site.slogan} art={idea.art} />
        </Suspense>
      </main>
      <nav
        aria-label="Ideas"
        className="fixed start-3 bottom-3 z-50 flex gap-0.5 rounded-full bg-ink p-1 text-xs font-semibold whitespace-nowrap text-ivory shadow-soft sm:text-sm"
      >
        {Object.entries(ideas).map(([key, { name }]) => (
          <NavLink
            key={key}
            to={`/ideas/${key}`}
            className="grid h-9 place-items-center rounded-full px-3 aria-[current=page]:bg-gold aria-[current=page]:text-ink"
          >
            {name[locale]}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
