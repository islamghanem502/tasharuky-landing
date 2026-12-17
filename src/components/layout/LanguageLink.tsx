import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { locales, type Locale } from '@/i18n/strings'

type Props = { short?: boolean; icon?: ReactNode; className?: string }

// Link to the same page in the other language
export default function LanguageLink({ short, icon, className }: Props) {
  const { locale } = useLocale()
  const { pathname, search } = useLocation() // without the language base
  const to: Locale = locale === 'ar' ? 'en' : 'ar'
  const { name, short: abbr, base } = locales[to]

  return (
    <a href={base + pathname.slice(1) + search} hrefLang={to} lang={to} className={className}>
      {icon}
      {short ? (
        <>
          {abbr}
          {/* full name for screen readers, after the visible label */}
          <span className="sr-only"> {name}</span>
        </>
      ) : (
        name
      )}
    </a>
  )
}
