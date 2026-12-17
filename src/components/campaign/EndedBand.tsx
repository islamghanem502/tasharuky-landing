import { Heart } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'

// Band across the bottom of an ended campaign's photo: it ended, and thanks to those who gave
export default function EndedBand() {
  const { t } = useLocale()
  return (
    <span className="absolute inset-x-0 bottom-0 z-[2] flex items-center justify-center gap-2 bg-gold-ink/95 px-3 py-2 text-[13px] font-bold text-white backdrop-blur-sm">
      <Heart aria-hidden="true" weight="fill" className="size-4 shrink-0" />
      <span>
        {t.endedShort} · {t.endedThanks}
      </span>
    </span>
  )
}
