import { CalendarBlank } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { longDate } from '@/lib/format'

// The date of a post
export default function PostDate({ date }: { date: string }) {
  const { locale } = useLocale()
  return (
    <p className="flex items-center gap-1.5 text-sm font-semibold">
      <CalendarBlank aria-hidden="true" className="size-[18px] text-crimson" />
      <time dateTime={date}>{longDate(date, locale)}</time>
    </p>
  )
}
