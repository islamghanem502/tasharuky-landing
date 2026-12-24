import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

// Our own pages, in the page's language
export function usePaths() {
  const { locale } = useLocale()
  const base = locales[locale].base
  return {
    home: base,
    // A nav link: a home section ('#values') or a page path ('/projects')
    link: (href: string) => (href.startsWith('#') ? href : base + href.slice(1)),
  }
}
