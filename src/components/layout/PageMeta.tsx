import { useLocation } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { origin, pathIn } from '@/lib/site'

type Props = { title: string; text: string }

// Title, description and share card of a page. React puts these tags in the head.
export default function PageMeta({ title, text }: Props) {
  const { locale } = useLocale()
  const { pathname } = useLocation()
  const url = origin + pathIn(locale, pathname)

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={text} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="ar" href={origin + pathIn('ar', pathname)} />
      <link rel="alternate" hrefLang="en" href={origin + pathIn('en', pathname)} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={text} />
      <meta property="og:image" content={`${origin}/images/brand/og-${locale}.jpg`} />
    </>
  )
}
