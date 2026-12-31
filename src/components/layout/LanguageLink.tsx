import { useLocation } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'
import { pathIn } from '@/lib/site'
import { cn } from '@/lib/utils'

type Props = { className?: string }

// Link to the same page in the other language
export default function LanguageLink({ className }: Props) {
  const { locale } = useLocale()
  const { pathname, search } = useLocation()
  const to = locale === 'ar' ? 'en' : 'ar'
  const { name, short } = locales[to]

  // system font on English pages: one letter should not load the Arabic font
  return (
    <a href={pathIn(to, pathname) + search} hrefLang={to} lang={to} className={cn(className, to === 'ar' && 'font-[system-ui]')}>
      {short}
      {/* full name for screen readers, after the visible label */}
      <span className="sr-only"> {name}</span>
    </a>
  )
}
