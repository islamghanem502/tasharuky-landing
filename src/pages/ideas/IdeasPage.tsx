import { lazy, Suspense } from 'react'
import { Navigate, NavLink, useParams } from 'react-router'
import type { HomeContent, SiteContent } from '@/types/content'
import SiteHeader from '@/components/layout/SiteHeader'
import Hero, { type HeroArt } from '@/pages/home/sections/Hero'

type Props = { site: SiteContent; content: HomeContent }

const ideas: Record<string, HeroArt> = {
  print: lazy(() => import('@/pages/home/sections/art/PrintSlides')),
  touch: lazy(() => import('@/pages/home/sections/art/TouchPrint')),
  stamp: lazy(() => import('@/pages/home/sections/art/StampPrint')),
}

// For review only: the print of the guide, the whole print, and the print stamped on the corner, at /ideas/print, /ideas/touch
// and /ideas/stamp. Goes away once one is chosen.
export default function IdeasPage({ site, content }: Props) {
  const { id = '' } = useParams()
  if (!ideas[id]) return <Navigate to="/ideas/print" replace />

  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Suspense>
          <Hero key={id} hero={content.hero} slogan={site.slogan} art={ideas[id]} />
        </Suspense>
      </main>
      <nav aria-label="Ideas" className="fixed start-4 bottom-4 z-50 flex gap-1 rounded-full bg-ink p-1.5 text-sm font-semibold text-ivory shadow-soft">
        {Object.keys(ideas).map((n, i) => (
          <NavLink key={n} to={`/ideas/${n}`} className="grid size-9 place-items-center rounded-full aria-[current=page]:bg-gold aria-[current=page]:text-ink">
            {i + 1}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
