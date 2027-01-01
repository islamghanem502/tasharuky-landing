import { useRef } from 'react'
import { Minus, Plus } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

const MAX = 99

type Props = {
  title: string // of the gift, for screen readers
  count: number
  onChange: (count: number) => void
  className?: string
}

const round =
  'relative grid size-9 shrink-0 max-[359px]:size-8 cursor-pointer place-items-center rounded-full transition-[background-color,color,scale] duration-300 active:scale-95'

// Adds a gift, then counts it. The first press works on the whole card around it (`relative`).
export default function CountButton({ title, count, onChange, className }: Props) {
  const { t } = useLocale()
  const plus = useRef<HTMLButtonElement>(null)

  const less = () => {
    onChange(count - 1)
    if (count === 1) plus.current?.focus({ preventScroll: true }) // this button goes away
  }

  return (
    <div
      className={cn(
        'flex h-12 items-center justify-between rounded-full p-1.5 transition-colors duration-300',
        count ? 'bg-white ring-2 ring-green ring-inset' : 'bg-green text-white group-hover/card:bg-ink',
        className,
      )}
    >
      {count > 0 && (
        <>
          <button type="button" aria-label={t.less(title)} onClick={less} className={cn(round, 'bg-ink/8 text-ink hover:bg-ink hover:text-white')}>
            <Minus weight="bold" className="size-4" />
          </button>
          <output aria-label={t.count(title)} className="min-w-6 text-center sm:min-w-9 text-lg font-bold text-ink tabular-nums">
            {count}
          </output>
        </>
      )}
      <button
        ref={plus}
        type="button"
        disabled={count >= MAX}
        aria-label={count ? t.more(title) : t.addThis(title)}
        onClick={() => onChange(count + 1)}
        className={cn(
          count
            ? cn(round, 'bg-green text-white hover:bg-ink disabled:opacity-40')
            : 'group/add flex flex-1 cursor-pointer items-center justify-between gap-3 ps-3.5 text-base font-semibold whitespace-nowrap after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-ink sm:ps-4',
        )}
      >
        {count ? (
          <Plus weight="bold" className="size-4" />
        ) : (
          <>
            {t.add}
            <span className="grid size-9 place-items-center rounded-full bg-yellow max-[359px]:size-8 text-ink">
              <Plus weight="bold" className="size-4" />
            </span>
          </>
        )}
      </button>
    </div>
  )
}
