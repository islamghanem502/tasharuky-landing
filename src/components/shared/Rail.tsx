import { useId, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { ArrowLeft, ArrowRight, CaretDown } from '@phosphor-icons/react'
import { useRail } from '@/hooks/useRail'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { head: ReactNode; allLabel: string; children: ReactNode[] }

// Cards in a row that scrolls sideways and runs off the edges of the page, so the next card always shows. By swipe or
// wheel, by the arrows beside the heading, or by the marks under it: a dot for each stop, a pill for the current one.
// The button under it (`allLabel`) lays all the cards out in a grid, and folds them back.
export default function Rail({ head, allLabel, children }: Props) {
  const { t } = useLocale()
  const { ref, page, pages, goTo } = useRail<HTMLUListElement>()
  const id = useId()
  const [all, setAll] = useState(false)

  // folding shortens the page above the button: bring the row back into view
  const toggle = () => {
    flushSync(() => setAll(!all))
    if (all) ref.current?.scrollIntoView({ block: 'center' })
  }

  return (
    <>
      <div className="wrap flex items-end justify-between gap-8">
        {head}
        {!all && pages > 1 && (
          <div className="flex gap-3 max-md:hidden">
            <Arrow label={t.previous} controls={id} disabled={page === 0} onClick={() => goTo(page - 1)}>
              <ArrowRight weight="bold" className="size-5 ltr:-scale-x-100" />
            </Arrow>
            <Arrow label={t.next} controls={id} disabled={page === pages - 1} onClick={() => goTo(page + 1)}>
              <ArrowLeft weight="bold" className="size-5 ltr:-scale-x-100" />
            </Arrow>
          </div>
        )}
      </div>

      {/* relative: keeps the labels for screen readers inside the row, or they widen the page */}
      <ul
        ref={ref}
        id={id}
        className={cn(
          'relative mt-6 gap-4 py-2 sm:gap-5',
          all ? 'wrap grid sm:grid-cols-2 lg:grid-cols-3' : 'no-bar bleed flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain',
        )}
      >
        {children.map((card, i) => (
          <li key={i} className={cn(!all && 'w-[82%] max-w-[300px] shrink-0 snap-start sm:w-80 sm:max-w-none lg:w-84')}>
            {card}
          </li>
        ))}
      </ul>

      {(all || pages > 1) && (
        <div className="wrap mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <button
            type="button"
            aria-expanded={all}
            aria-controls={id}
            onClick={toggle}
            className={cn(
              'inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-[15px] font-semibold whitespace-nowrap text-ink ring-[1.5px] ring-ink/20 transition-colors duration-300 ring-inset hover:bg-ink hover:text-ivory',
              all && 'mx-auto',
            )}
          >
            {all ? t.fewer : allLabel}
            <CaretDown aria-hidden="true" weight="bold" className={cn('size-4 transition-transform duration-300', all && 'rotate-180')} />
          </button>
          {!all && (
            <div className="flex">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${i + 1} / ${pages}`}
                  aria-current={i === page ? 'true' : undefined}
                  aria-controls={id}
                  onClick={() => goTo(i)}
                  className="group grid h-8 cursor-pointer place-items-center px-1.5"
                >
                  <span
                    className={cn(
                      'block h-3 rounded-full transition-[width,background-color] duration-300 ease-soft',
                      i === page ? 'w-9 bg-crimson' : 'w-3 bg-ink/15 group-hover:bg-ink/35',
                    )}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}

type ArrowProps = { label: string; controls: string; disabled: boolean; onClick: () => void; children: ReactNode }

function Arrow({ label, controls, disabled, onClick, children }: ArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 cursor-pointer place-items-center rounded-full bg-blue text-ivory transition-[background-color,color,scale] duration-300 hover:bg-crimson active:scale-95 disabled:cursor-default disabled:bg-blue/10 disabled:text-blue/40"
    >
      {children}
    </button>
  )
}
