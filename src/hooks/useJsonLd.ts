import { useEffect } from 'react'

// Adds structured data (schema.org) to the head while the page is open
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
