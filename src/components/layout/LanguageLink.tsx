import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

type Props = { className?: string }

// Link to the page in the other language
export default function LanguageLink({ className }: Props) {
  const { locale } = useLocale()
  const to = locale === 'ar' ? 'en' : 'ar'
  const { base, name, short } = locales[to]

  return (
    <a href={base} hrefLang={to} lang={to} className={className}>
      {short}
      {/* full name for screen readers, after the visible label */}
      <span className="sr-only"> {name}</span>
    </a>
  )
}
