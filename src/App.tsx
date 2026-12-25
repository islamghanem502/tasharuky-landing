import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import { locales, type Locale } from '@/i18n/strings'
import HomePage from '@/pages/home/HomePage'
import CardIdeas from '@/pages/ideas/CardIdeas'

type Props = { locale: Locale }

// Routes. Pages get data as props.
export default function App({ locale }: Props) {
  const { site, home } = content[locale]

  return (
    <LocaleContext value={locale}>
      <BrowserRouter basename={locales[locale].base}>
        <Routes>
          <Route path="/" element={<HomePage site={site} content={home} />} />
          <Route path="/ideas/cards" element={<CardIdeas list={home.campaigns.list} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LocaleContext>
  )
}
