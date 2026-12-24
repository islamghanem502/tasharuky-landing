import { lazy, Suspense } from 'react'
import { NavLink, useParams } from 'react-router'
import type { HomeContent, SiteContent } from '@/types/content'
import SiteHeader from '@/components/layout/SiteHeader'
import Hero, { type HeroArt } from '@/pages/home/sections/Hero'

type Props = { site: SiteContent; content: HomeContent }

const ideas: Record<string, HeroArt> = {
  1: lazy(() => import('@/pages/home/sections/art/LinePortrait')),
  2: lazy(() => import('@/pages/home/sections/art/RippleArch')),
  3: lazy(() => import('@/pages/home/sections/art/PillWindows')),
}

// For review only: the hero ideas side by side, /ideas/1 to /ideas/3. Goes away once one is chosen.
export default function IdeasPage({ site, content }: Props) {
  const { id = '1' } = useParams()

  return (
    <>
      <SiteHeader site={site} />
      <main id="main">
        <Suspense>
          <Hero key={id} hero={content.hero} slogan={site.slogan} art={ideas[id] ?? ideas[1]} />
        </Suspense>
      </main>
      <nav aria-label="Ideas" className="fixed start-4 bottom-4 z-50 flex gap-1 rounded-full bg-ink p-1.5 text-sm font-semibold text-ivory shadow-soft">
        {Object.keys(ideas).map((n) => (
          <NavLink key={n} to={`/ideas/${n}`} className="grid size-9 place-items-center rounded-full aria-[current=page]:bg-gold aria-[current=page]:text-ink">
            {n}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
