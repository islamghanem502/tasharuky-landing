import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { content } from '@/data'
import { LocaleContext } from '@/i18n/locale'
import { locales, type Locale } from '@/i18n/strings'
import CampaignsPage from '@/pages/campaigns/CampaignsPage'
import HomePage from '@/pages/home/HomePage'

type Props = { locale: Locale }

// Routes. Pages get data as props.
export default function App({ locale }: Props) {
  const { site, home, campaigns, campaignsPage } = content[locale]

  return (
    <LocaleContext value={locale}>
      <BrowserRouter basename={locales[locale].base}>
        <Routes>
          <Route path="/" element={<HomePage site={site} content={home} campaigns={campaigns} />} />
          <Route path="/campaigns" element={<CampaignsPage site={site} page={campaignsPage} list={campaigns} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LocaleContext>
  )
}
