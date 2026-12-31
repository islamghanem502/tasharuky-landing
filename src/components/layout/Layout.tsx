import type { ReactNode } from 'react'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import type { Action, SiteContent } from '@/types/content'

type Props = {
  site: SiteContent
  give?: Action // main button of the header, when the page has its own
  children: ReactNode
}

// Header, page and footer
export default function Layout({ site, give, children }: Props) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader site={give ? { ...site, give } : site} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter site={site} />
    </div>
  )
}
