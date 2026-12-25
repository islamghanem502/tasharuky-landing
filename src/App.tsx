import { Navigate, Route, Routes } from 'react-router'
import { content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import type { Locale } from '@/i18n/strings'
import HomePage from '@/pages/home/HomePage'

type Props = { locale: Locale }

// Routes. Pages get data as props. The router around it comes from main.tsx in the browser, and prerender.tsx at build time.
export default function App({ locale }: Props) {
  const { site, home } = content[locale]

  return (
    <LocaleContext value={locale}>
      <Routes>
        <Route path="/" element={<HomePage site={site} content={home} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LocaleContext>
  )
}
