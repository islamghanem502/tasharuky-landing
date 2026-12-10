import type { HomeContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: HomeContent }

// Landing page. Sections are added here one by one.
export default function HomePage({ site, content }: Props) {
  return (
    <main className="wrap grid min-h-dvh place-content-center justify-items-center gap-4 text-center">
      {/* temporary until the hero lands */}
      <img src="/images/brand/logo.webp" alt={site.name} width={160} height={160} className="size-40" />
      <h1 className="text-3xl font-bold text-forest">{site.name}</h1>
      <p className="text-muted">إغاثة وتنمية في {content.about.area}. الموقع قيد البناء.</p>
    </main>
  )
}
