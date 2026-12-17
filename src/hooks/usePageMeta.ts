import { useEffect } from 'react'

// Title and description for pages that share one HTML file (campaign, policy pages)
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description && meta) meta.content = description
  }, [title, description])
}
