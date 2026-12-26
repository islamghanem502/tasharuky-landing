import { useEffect } from 'react'

// Structured data (schema.org) for pages that share one HTML file. Added to the head while the page is open.
export function useJsonLd(data: object | null) {
  const json = data ? JSON.stringify(data) : ''
  useEffect(() => {
    if (!json) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = json
    document.head.append(script)
    return () => script.remove()
  }, [json])
}
