import { useLocale } from '@/i18n/locale'

// Badge on an ended campaign's photo
export default function EndedMark() {
  const { t } = useLocale()
  return <span className="absolute start-3 top-3 rounded-full bg-coal px-3.5 py-1 text-sm font-semibold text-ivory">{t.endedShort}</span>
}
