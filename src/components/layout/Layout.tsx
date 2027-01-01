import type { ReactNode } from 'react'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import type { SiteContent } from '@/types/content'

type Props = {
  site: SiteContent
  light?: boolean // the page starts with a green section
  children: ReactNode
}

// Header, page and footer
export default function Layout({ site, light, children }: Props) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader site={site} light={light} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter site={site} />
    </div>
  )
}
