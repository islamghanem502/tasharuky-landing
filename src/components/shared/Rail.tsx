import { useId, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { useRail } from '@/hooks/useRail'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { title: ReactNode; text?: ReactNode; children: ReactNode[] }

const arrow =
  'grid size-11 cursor-pointer place-items-center rounded-full bg-green text-white transition-[background-color,color,scale] duration-300 hover:bg-ink active:scale-95 disabled:cursor-default disabled:bg-ink/10 disabled:text-ink/35 sm:size-12'

// Row of cards to swipe or to move with the two arrows beside its title and text
export default function Rail({ title, text, children }: Props) {
  const { t } = useLocale()
  const { ref, start, end, go } = useRail<HTMLUListElement>()
  const id = useId()

  return (
    <>
      {/* on phones the title has a line of its own, and the arrows are beside the text */}
      <div className="wrap grid grid-cols-[1fr_auto] items-end gap-x-4">
        <div className={text ? 'max-sm:col-span-2' : undefined}>{title}</div>
        {text && <div className="row-start-2">{text}</div>}
        {!(start && end) && (
          <div className={cn('col-start-2 flex gap-2 sm:gap-3', text ? 'row-start-2 sm:row-span-2 sm:row-start-1' : 'row-start-1')}>
            <button type="button" aria-label={t.previous} aria-controls={id} disabled={start} onClick={() => go(-1)} className={arrow}>
              <ArrowRight weight="bold" className="size-5 ltr:-scale-x-100" />
            </button>
            <button type="button" aria-label={t.next} aria-controls={id} disabled={end} onClick={() => go(1)} className={arrow}>
              <ArrowLeft weight="bold" className="size-5 ltr:-scale-x-100" />
            </button>
          </div>
        )}
      </div>

      {/* relative: keeps the sr-only labels from widening the page */}
      <ul ref={ref} id={id} className="no-bar bleed relative mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pt-1 pb-10 lg:gap-7">
        {children.map((card, i) => (
          <li key={i} className="w-[84%] max-w-[320px] shrink-0 snap-start sm:w-[340px] sm:max-w-none lg:w-[350px]">
            {card}
          </li>
        ))}
      </ul>
    </>
  )
}
