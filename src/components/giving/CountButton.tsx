import { useRef } from 'react'
import { Minus, Plus } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

const MAX = 99

type Props = {
  title: string // of the gift, for screen readers
  count: number
  onChange: (count: number) => void
  small?: boolean // starts as a round plus, without the word
  className?: string
}

const round =
  'relative grid size-9 shrink-0 max-[359px]:size-8 cursor-pointer place-items-center rounded-full transition-[background-color,color,scale] duration-300 active:scale-95'

// Covers the whole card, so the first press works anywhere on it
const first =
  'cursor-pointer after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-ink sm:in-[article]:after:rounded-[30px]'

// Adds a gift, then counts it. The first press works on the whole card around it (`relative`).
export default function CountButton({ title, count, onChange, small, className }: Props) {
  const { t } = useLocale()
  const plus = useRef<HTMLButtonElement>(null)

  const less = () => {
    onChange(count - 1)
    if (count === 1) plus.current?.focus({ preventScroll: true }) // this button goes away
  }

  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-full transition-colors duration-300',
        small ? 'h-11 p-1' : 'h-12 p-1.5',
        count ? 'bg-white ring-2 ring-green ring-inset' : !small && 'bg-green text-white group-hover/card:bg-ink',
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
          count ? cn(round, 'bg-green text-white hover:bg-ink disabled:opacity-40') : first,
          !count && !small && 'flex flex-1 items-center justify-between gap-3 ps-3.5 text-base font-semibold whitespace-nowrap sm:ps-4',
        )}
      >
        {count ? (
          <Plus weight="bold" className="size-4" />
        ) : (
          <>
            {!small && t.add}
            <span
              className={cn(
                'grid size-9 place-items-center rounded-full bg-yellow text-ink max-[359px]:size-8',
                small && 'transition-colors duration-300 group-hover/card:bg-green group-hover/card:text-white',
              )}
            >
              <Plus weight="bold" className="size-4" />
            </span>
          </>
        )}
      </button>
    </div>
  )
}
