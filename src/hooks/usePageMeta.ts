import { useEffect } from 'react'
import { pageMeta, type PageKey } from '@/data/meta'
import { useLocale } from '@/i18n/locale'

// Updates the title, description and canonical URL when moving between pages
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description && meta) meta.content = description
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(location.pathname, canonical.href).href
  }, [title, description])
}

// Same, from src/data/meta.ts
export function useStaticMeta(key: PageKey) {
  const { locale } = useLocale()
  const { title, description } = pageMeta[key][locale]
  usePageMeta(title, description)
}
