import { content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import type { Locale } from '@/i18n/strings'
import HomePage from '@/pages/home/HomePage'

type Props = { locale: Locale }

// The page gets its data as props. To use the API, pass its data here in the shapes of types/content.ts.
export default function App({ locale }: Props) {
  const { site, home } = content[locale]

  return (
    <LocaleContext value={locale}>
      <HomePage site={site} content={home} />
    </LocaleContext>
  )
}
