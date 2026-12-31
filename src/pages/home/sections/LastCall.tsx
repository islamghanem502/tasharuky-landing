import Button from '@/components/shared/Button'
import { useDaysUntil } from '@/hooks/useDaysUntil'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import ChalkEid from '@/pages/home/sections/parts/ChalkEid'
import type { LastCallContent } from '@/types/content'

type Props = { content: LastCallContent }

// The last call: a girl draws her Eid on a broken wall, and the giver makes it real
export default function LastCall({ content }: Props) {
  const { title, text, give, eid, photo } = content
  const { t } = useLocale()
  const days = useDaysUntil(eid)
  const { ref, seen } = useInView<HTMLElement>(0.5)

  return (
    <section aria-labelledby="last-call-title" className="group/call section-y overflow-hidden">
      <div className="wrap grid items-center gap-x-[clamp(1.5rem,5vw,5rem)] gap-y-9 side:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="last-call-title" className="text-[clamp(1.875rem,3.6vw,2.875rem)] leading-[1.4] font-bold whitespace-pre-line text-green en:leading-[1.15]">
            {title}
          </h2>
          <p className="mt-3 max-w-[30rem] text-[17px]/[1.9] text-pretty text-ink/80 en:leading-[1.7]">{text}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href={give.href}>{give.label}</Button>
            <p className="min-h-7 text-base/7 font-semibold text-ink">{days && t.daysToEid(days)}</p>
          </div>
        </div>

        <figure ref={ref} className="relative">
          <img
            src={photo.src}
            srcSet={`${photo.small} 800w, ${photo.src} ${photo.width}w`}
            sizes="(min-width: 40rem) 54vw, 92vw"
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            className="h-auto w-full [filter:drop-shadow(3px_4px_0_rgb(84_66_30/0.14))_drop-shadow(16px_18px_16px_rgb(84_66_30/0.32))]"
          />
          <ChalkEid on={seen} />
        </figure>
      </div>
    </section>
  )
}
